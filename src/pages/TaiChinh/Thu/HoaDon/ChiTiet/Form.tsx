import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import rules from '@/utils/rules';
import { inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import { Button, Form, Input, InputNumber } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';
import SelectKhoanThu from '../../KhoanThu/components/SelectKhoanThu';
import SelectMucThu from '../../MucThu/components/Select';
import SelectNguonThu from '../../TaiChinhNguonThu/components/SelectnguonThu';

const FormHoaDonChiTiet = (props: { onOk: (val: HoaDon.IBillItem) => void }) => {
	const { onOk } = props;
	const [form] = Form.useForm();
	const { danhSach: danhSachNguonThu, record: recNguonThu, setRecord: setNguonThu } = useModel('thu.nguonthu');
	const { danhSach: danhSachKhoanThu, record: recordKhoanThu, setRecord: setKhoanThu } = useModel('thu.khoanthu');
	const { danhSach: danhSachMucThu, record: recordMucThu, setRecord: setMucThu } = useModel('thu.mucthu');
	const { visibleForm, setVisibleForm } = useModel('thu.hoadonchitiet');
	const priceId = Form.useWatch('priceId', form);

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
	}, [visibleForm]);

	const onChangeNguonThu = (val: string) => {
		setNguonThu(danhSachNguonThu?.find((i) => i.ma === val));
		form.setFieldsValue({ productId: undefined, priceId: undefined, unitAmount: undefined });
	};

	const onChangeKhoanThu = (val: string) => {
		setKhoanThu(danhSachKhoanThu?.find((i) => i._id === val));
		form.setFieldsValue({ priceId: undefined, unitAmount: undefined });
	};

	const onChangeMucThu = (val: string) => {
		const mt = danhSachMucThu?.find((i) => i._id === val);
		setMucThu(mt);
		form.setFieldsValue({ unitAmount: mt?.unitAmount });
	};

	const onFinish = (val: HoaDon.IBillItem) => {
		if (onOk)
			onOk({
				...val,
				nguonThu: recNguonThu,
				product: recordKhoanThu,
				price: recordMucThu,
				unitAmount: val.unitAmount ?? 0,
				layTuMucThu: !!priceId,
			});
	};

	return (
		<Form form={form} layout='vertical' onFinish={onFinish}>
			<Form.Item name='maNguonThu' label='Nguồn thu' rules={[...rules.required]}>
				<SelectNguonThu selectMa onChange={onChangeNguonThu} />
			</Form.Item>

			<Form.Item name='productId' label='Khoản thu' rules={[...rules.required]}>
				<SelectKhoanThu onChange={onChangeKhoanThu} filters={{ nguonThus: [recNguonThu?.ma ?? ''] }} />
			</Form.Item>

			<Form.Item name='productName' label='Nội dung' rules={[...rules.required, ...rules.text, ...rules.length(500)]}>
				<Input placeholder='Nhập nội dung' />
			</Form.Item>

			{danhSachMucThu?.length ? (
				<Form.Item name='priceId' label='Mức thu' rules={[...rules.required]}>
					<SelectMucThu onChange={onChangeMucThu} filters={{ khoanThus: [recordKhoanThu?.ma ?? ''] }} />
				</Form.Item>
			) : null}

			<Form.Item name='unitAmount' label='Số tiền phải thu' rules={[...rules.required]}>
				<InputNumber
					placeholder='Số tiền phải thu'
					min={0}
					// addonAfter={selectAfter}
					style={{ width: '100%' }}
					formatter={inputFormat}
					parser={inputParse}
					disabled={!!recordMucThu}
				/>
			</Form.Item>

			<Form.Item name='quantity' label='Số lượng' rules={[...rules.required]}>
				<InputNumber placeholder='Số lượng' min={1} style={{ width: '100%' }} />
			</Form.Item>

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
