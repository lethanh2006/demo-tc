import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import rules from '@/utils/rules';
import { inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import { Button, Col, Form, Input, InputNumber, Row } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';
import SelectKhoanThu from '../../KhoanThu/components/Select';
import SelectMucThu from '../../MucThu/components/Select';
import SelectNguonThu from '../../NguonThu/components/Select';

const FormHoaDonChiTiet = (props: { onOk: (val: HoaDon.IBillItem) => void }) => {
	const intl = useIntl();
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
					<Form.Item
						name='maNguonThu'
						label={intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.nguonthu' })}
						rules={[...rules.required]}
					>
						<SelectNguonThu selectMa onChange={onChangeNguonThu} />
					</Form.Item>
				</Col>
				<Col span={24}>
					<Form.Item
						name='maKhoanThu'
						label={intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.loaikhoanthu' })}
						rules={[...rules.required]}
					>
						<SelectKhoanThu onChange={onChangeKhoanThu} filters={{ nguonThus: [recNguonThu?.ma ?? ''] }} selectMa />
					</Form.Item>
				</Col>
				<Col span={24}>
					<Form.Item
						name='ten'
						label={intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.noidung' })}
						rules={[...rules.required, ...rules.text, ...rules.length(250)]}
					>
						<Input placeholder={intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.nhapnoidung' })} />
					</Form.Item>
				</Col>

				{recordKhoanThu ? (
					<Col span={24}>
						<Form.Item name='maMucThu' label={intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.mucthu' })}>
							<SelectMucThu onChange={onChangeMucThu} filters={{ khoanThus: [recordKhoanThu?.ma ?? ''] }} selectMa />
						</Form.Item>
					</Col>
				) : null}

				<Col span={24}>
					<Form.Item
						name='unitAmount'
						label={intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.dongiathu' })}
						rules={[...rules.required]}
					>
						<InputNumber
							placeholder={intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.nhapdongiathu' })}
							min={0}
							addonAfter={intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
							style={{ width: '100%' }}
							formatter={inputFormat}
							parser={inputParse}
							disabled
						/>
					</Form.Item>
				</Col>

				<Col span={12}>
					<Form.Item
						name='heSo'
						label={intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.heso' })}
						rules={[...rules.required]}
					>
						<InputNumber
							placeholder={intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.nhapheso' })}
							min={0}
							style={{ width: '100%' }}
						/>
					</Form.Item>
				</Col>
				<Col span={12}>
					<Form.Item
						name='quantity'
						label={intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.soluong' })}
						rules={[...rules.required]}
					>
						<InputNumber
							placeholder={intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.nhapsoluong' })}
							min={1}
							style={{ width: '100%' }}
						/>
					</Form.Item>
				</Col>
				<Col span={24}>
					<Form.Item
						name='ghiChu'
						label={intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.ghichu' })}
						rules={[...rules.length(50)]}
					>
						<Input placeholder={intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.nhapghichu' })} />
					</Form.Item>
				</Col>
			</Row>

			<div className='form-footer'>
				<Button htmlType='submit' type='primary'>
					{intl.formatMessage({ id: 'global.button.themmoi' })}
				</Button>
				<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
			</div>
		</Form>
	);
};

export default FormHoaDonChiTiet;
