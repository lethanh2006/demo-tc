import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import rules from '@/utils/rules';
import { inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import { Button, Col, Form, Input, InputNumber, Row } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';
import SelectKhoanThu from '../../KhoanThu/components/Select';
import SelectMucThu from '../../MucThu/components/Select';
import SelectNguonThu from '../../NguonThu/components/Select';

const FormHoaDonChiTiet = (props: { onOk: (val: HoaDon.IBillItem) => void }) => {
	const { onOk } = props;
	const [form] = Form.useForm();
	const { danhSach: danhSachNguonThu, record: recNguonThu, setRecord: setNguonThu } = useModel('thu.nguonthu');
	const { danhSach: danhSachKhoanThu, record: recordKhoanThu, setRecord: setKhoanThu } = useModel('thu.khoanthu');
	const { danhSach: danhSachMucThu, setRecord: setMucThu } = useModel('thu.mucthu');
	const { visibleForm, setVisibleForm } = useModel('thu.hoadonchitiet');

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else form.setFieldsValue({ heSo: 1, quantity: 1 });
	}, [visibleForm]);

	const onChangeNguonThu = (val: string) => {
		setNguonThu(danhSachNguonThu?.find((i) => i.ma === val));
		form.setFieldsValue({ maKhoanThu: undefined, maMucthu: undefined, unitAmount: undefined });
	};

	const onChangeKhoanThu = (val: string) => {
		const khoanThu = danhSachKhoanThu?.find((i) => i.ma === val);
		setKhoanThu(khoanThu);
		form.setFieldsValue({
			maMucthu: undefined,
			unitAmount: undefined,
			ten: khoanThu?.name,
		});
	};

	const onChangeMucThu = (val: string) => {
		const mt = danhSachMucThu?.find((i) => i.ma === val);
		setMucThu(mt);
		form.setFieldsValue({ unitAmount: mt?.unitAmount, heSo: 1 });
	};

	const onFinish = (val: HoaDon.IBillItem) => {
		if (onOk)
			onOk({
				...val,
				tenKhoanThu: recordKhoanThu?.name ?? '',
			});
	};

	return (
		<Form form={form} layout='vertical' onFinish={onFinish}>
			<Row gutter={[12, 0]}>
				<Col span={24}>
					<Form.Item name='maNguonThu' label='Nguồn thu' rules={[...rules.required]}>
						<SelectNguonThu selectMa onChange={onChangeNguonThu} />
					</Form.Item>
				</Col>
				<Col span={24}>
					<Form.Item name='maKhoanThu' label='Loại khoản thu' rules={[...rules.required]}>
						<SelectKhoanThu onChange={onChangeKhoanThu} filters={{ nguonThus: [recNguonThu?.ma ?? ''] }} selectMa />
					</Form.Item>
				</Col>
				<Col span={24}>
					<Form.Item name='ten' label='Nội dung' rules={[...rules.required, ...rules.text, ...rules.length(250)]}>
						<Input placeholder='Nhập nội dung' />
					</Form.Item>
				</Col>

				{recordKhoanThu ? (
					<Col span={24}>
						<Form.Item name='maMucThu' label='Mức thu'>
							<SelectMucThu onChange={onChangeMucThu} filters={{ khoanThus: [recordKhoanThu?.ma ?? ''] }} selectMa />
						</Form.Item>
					</Col>
				) : null}

				<Col span={24}>
					<Form.Item name='unitAmount' label='Đơn giá thu' rules={[...rules.required]}>
						<InputNumber
							placeholder='Nhập đơn giá thu'
							min={0}
							addonAfter='VND'
							style={{ width: '100%' }}
							formatter={inputFormat}
							parser={inputParse}
							disabled
						/>
					</Form.Item>
				</Col>

				<Col span={12}>
					<Form.Item name='heSo' label='Hệ số' rules={[...rules.required]}>
						<InputNumber placeholder='Nhập hệ số' min={0} style={{ width: '100%' }} />
					</Form.Item>
				</Col>
				<Col span={12}>
					<Form.Item name='quantity' label='Số lượng' rules={[...rules.required]}>
						<InputNumber placeholder='Nhập số lượng' min={1} style={{ width: '100%' }} />
					</Form.Item>
				</Col>
				<Col span={24}>
					<Form.Item name='ghiChu' label='Ghi chú' rules={[...rules.length(50)]}>
						<Input placeholder='Nhập ghi chú' />
					</Form.Item>
				</Col>
			</Row>

			<div className='form-footer'>
				<Button htmlType='submit' type='primary'>
					Thêm mới
				</Button>
				<Button onClick={() => setVisibleForm(false)}>Hủy</Button>
			</div>
		</Form>
	);
};

export default FormHoaDonChiTiet;
