import { Button, Card, Col, Form, Input, InputNumber, Row } from 'antd';
import { useModel } from '@@/plugin-model/useModel';
import { useEffect } from 'react';
import { inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import DanhSachLuongTangThem from '@/pages/BangLuong/QuyetToan/components/DanhSachLuongTangThem';

const FormQuyetToan = (props: { getData?: () => void }) => {
	const { record, setVisibleForm, edit, putModel, visibleForm, getModel, formSubmiting, isView } = useModel(
		'tochucnhansu.phucaptangthem.quyettoan',
	);
	const [form] = Form.useForm();

	const thongTinPhuCapTangThem = Form.useWatch('thongTinPhuCapTangThem', form);

	const soDaHuong = Form.useWatch('soDaHuong', form);
	const thuNhapKhac = Form.useWatch('thuNhapKhac', form);

	const onFinish = async (values: any) => {
		try {
			const payload = { ...values };
			if (edit) {
				putModel(record?._id ?? '', { ...payload }, () => {
					if (props?.getData) props?.getData();
					else getModel();
				});
			} else {
			}
		} catch (e) {
			console.log(e);
		}
	};

	// useEffect(() => {
	// 	if (thongTinPhuCapTangThem?.length > 0) {
	// 		const total = thongTinPhuCapTangThem?.reduce(
	// 			(accumulator: any, currentValue: any) => accumulator + currentValue?.thanhTien,
	// 			0,
	// 		);
	// 		form.setFieldsValue({
	// 			tongTien: total + thuNhapKhac,
	// 			conLai: total - soDaHuong,
	// 		});
	// 	}
	// }, [thongTinPhuCapTangThem, thuNhapKhac, soDaHuong]);

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record) form.setFieldsValue({ ...record });
	}, [record, visibleForm]);

	return (
		<Card title={isView ? 'Xem chi tiết' : 'Chỉnh sửa'}>
			<Form form={form} onFinish={onFinish} layout={'vertical'}>
				<Row gutter={[12, 0]}>
					<Col span={12}>
						<Form.Item label={'Mã cán bộ'} name={'maCanBo'}>
							<Input disabled placeholder={'Mã cán bộ'} />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={'Họ và tên'} name={'hoTen'}>
							<Input disabled placeholder={'Họ và tên'} />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={'Đơn vị'} name={'tenDonVi'}>
							<Input disabled placeholder={'Đơn vị'} />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={'Mức chi'} name={'mucChi'}>
							<InputNumber
								formatter={inputFormat}
								parser={inputParse}
								style={{ width: '100%' }}
                disabled={isView}
								placeholder={'Mức chi'}
							/>
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item label={'Lương tăng thêm'} name={'thongTinPhuCapTangThem'}>
							<DanhSachLuongTangThem formProps={form} disabled={isView} />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={'Tổng tiền'} name={'tongTien'}>
							<InputNumber
								formatter={inputFormat}
								parser={inputParse}
								style={{ width: '100%' }}
                disabled={isView}
								placeholder={'Tổng tiền'}
							/>
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={'Số đã hưởng'} name={'soDaHuong'}>
							<InputNumber
								formatter={inputFormat}
								parser={inputParse}
								style={{ width: '100%' }}
								disabled={isView}
								placeholder={'Số đã hưởng'}
							/>
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={'Thu nhập khác'} name={'thuNhapKhac'}>
							<InputNumber
								formatter={inputFormat}
								parser={inputParse}
								style={{ width: '100%' }}
								disabled={isView}
								placeholder={'Thu nhập khác'}
							/>
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={'Còn lại'} name={'conLai'}>
							<InputNumber
								formatter={inputFormat}
								parser={inputParse}
								style={{ width: '100%' }}
                disabled={isView}
								placeholder={'Còn lại'}
							/>
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item label={'Ghi chú'} name={'ghiChu'}>
							<Input.TextArea disabled={isView} rows={3} style={{ width: '100%' }} placeholder={'Ghi chú'} />
						</Form.Item>
					</Col>
				</Row>
				<div className='form-footer'>
					{!isView && (
						<Button loading={formSubmiting} htmlType='submit' type='primary'>
							{edit ? 'Lưu lại' : 'Thêm mới'}
						</Button>
					)}
					<Button onClick={() => setVisibleForm(false)}>Đóng</Button>
				</div>
			</Form>
		</Card>
	);
};
export default FormQuyetToan;
