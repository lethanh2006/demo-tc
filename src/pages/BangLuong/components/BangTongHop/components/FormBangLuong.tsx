import { Button, Card, Col, Divider, Form, Input, InputNumber, Row, Typography } from 'antd';
import {useEffect, useState} from 'react';
import { inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import { useModel } from 'umi';
import _ from 'lodash';

const FormBangLuong = (props: { idDonVi?: string; dataThang?: any; dataNam?: any; [key: string]: any }) => {
	const { visibleForm, setVisibleForm, record, edit, isView, putModel, getModel, formSubmiting, setFormSubmiting } =
		useModel('tochucnhansu.bangluong');
  const [loading,setLoading]=useState<boolean>(false)
	const [form] = Form.useForm();
	const isHasSoTienCong = !!record?.soTienCongLaoDongTheoHopDong;
	const luongSauOt = Form.useWatch('luongSauOt', form);
	const thucLinh = Form.useWatch('thucLinh', form);
	const soTienCongLaoDongTheoHopDong = Form.useWatch('soTienCongLaoDongTheoHopDong', form);
	const tienThuong = Form.useWatch('tienThuong', form);
	const tienOT = Form.useWatch('tienOT', form);
	const tienPhuCapKhac = Form.useWatch('tienPhuCapKhac', form);
	const tienKhoan = Form.useWatch('tienKhoan', form);
	const tienHocBong = Form.useWatch('tienHocBong', form);
	const truyLinh = Form.useWatch('truyLinh', form);

	const getData = () => {
		// @ts-ignore
		getModel({ idDonVi: props?.idDonVi, thang: props?.dataThang, nam: props?.dataNam });
		// getModel();
	};

	const onFinish = _.debounce(async (value: any) => {
		try {
			if (loading) return;
			setLoading(true);
			 putModel(record?._id ?? '', { ...record, ...value }, getData).then(()=>{
         setLoading(false)
       });
		} catch (e) {
			console.log(e);
		} finally {
		}
	},200);

	useEffect(() => {
		if (edit) {
			form.setFieldsValue({
				tongSo:
					// (luongSauOt ?? 0) +
					(thucLinh ?? 0) +
					(soTienCongLaoDongTheoHopDong ?? 0) +
					(tienOT ?? 0) +
					(tienThuong ?? 0) +
					(tienPhuCapKhac ?? 0) +
					(tienKhoan ?? 0) +
					(tienHocBong ?? 0) +
					(truyLinh ?? 0),
			});
		}
	}, [
		luongSauOt,
		thucLinh,
		soTienCongLaoDongTheoHopDong,
		tienThuong,
		tienOT,
		tienPhuCapKhac,
		tienKhoan,
		tienHocBong,
		truyLinh,
		edit,
	]);

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record) form.setFieldsValue({ ...record });
	}, [record, visibleForm]);

	return (
		<>
			<Card title={'Bảng lương'}>
				{!isHasSoTienCong && (
					<Typography.Text italic={true} style={{ color: 'red' }}>
						(Vui lòng thêm diễn biến lương của nhân sự để hệ thống tính toán tiền lương tháng)
					</Typography.Text>
				)}
				<Form onFinish={onFinish} id={'FormBangLuong'} layout={'vertical'} form={form}>
					<Row gutter={[12, 0]}>
						<Col span={12} sm={24} lg={12}>
							<Form.Item name={'maCanBo'} label={'Mã cán bộ'}>
								<Input placeholder={'Mã cán bộ'} disabled />
							</Form.Item>
						</Col>
						<Col span={12} sm={24} lg={12}>
							<Form.Item name={'hoTen'} label={'Họ và tên'}>
								<Input placeholder={'Họ và tên'} disabled />
							</Form.Item>
						</Col>
						<Col span={12} sm={24} lg={12}>
							<Form.Item name={'tenDonVi'} label={'Đơn vị'}>
								<Input placeholder={'Đơn vị'} disabled />
							</Form.Item>
						</Col>
					</Row>
					<Divider orientation={'left'}>Tài khoản ngân hàng</Divider>
					<Row gutter={[12, 0]}>
						<Col span={12} sm={24} lg={12}>
							<Form.Item name={'soTaiKhoan'} label={'Số tài khoản người hưởng'}>
								<Input disabled placeholder={'Số tài khoản người hưởng'} />
							</Form.Item>
						</Col>
						<Col span={12} sm={24} lg={12}>
							<Form.Item name={'tenNganHang'} label={'Tên ngân hàng'}>
								<Input disabled placeholder={'Tên ngân hàng'} />
							</Form.Item>
						</Col>
						<Col span={12} sm={24} lg={12}>
							<Form.Item name={'tongSo'} label={'Tổng số (1=3+4+5+6+7+8+9+10)'}>
								<InputNumber
									disabled
									style={{ width: '100%' }}
									formatter={inputFormat}
									parser={inputParse}
									placeholder={'Tổng tiền'}
								/>
							</Form.Item>
						</Col>
						{/*<Col span={12} sm={24} lg={12}>*/}
						{/*	<Form.Item name={'luongSauOt'} label={'Lương và phụ cấp theo lương (2=3+6)'}>*/}
						{/*		<InputNumber*/}
						{/*			disabled*/}
						{/*			style={{ width: '100%' }}*/}
						{/*			formatter={inputFormat}*/}
						{/*			parser={inputParse}*/}
						{/*			placeholder={'Lương và phụ cấp theo lương'}*/}
						{/*		/>*/}
						{/*	</Form.Item>*/}
						{/*</Col>*/}
						<Col span={12} sm={24} lg={12}>
							<Form.Item name={'thucLinh'} label={'Lương và phụ cấp theo lương (3)'}>
								<InputNumber
									disabled
									style={{ width: '100%' }}
									formatter={inputFormat}
									parser={inputParse}
									placeholder={'Lương và phụ cấp theo lương'}
								/>
							</Form.Item>
						</Col>
						<Col span={12} sm={24} lg={12}>
							<Form.Item name={'soTienCongLaoDongTheoHopDong'} label={'Tiền công lao động theo hợp đồng (4)'}>
								<InputNumber
									disabled={isView}
									style={{ width: '100%' }}
									formatter={inputFormat}
									parser={inputParse}
									placeholder={'Tiền công lao động theo hợp đồng'}
								/>
							</Form.Item>
						</Col>
						<Col span={12} sm={24} lg={12}>
							<Form.Item name={'tienThuong'} label={'Tiền thưởng (5)'}>
								<InputNumber
									disabled={isView}
									style={{ width: '100%' }}
									formatter={inputFormat}
									parser={inputParse}
									placeholder={'Tiền thưởng'}
								/>
							</Form.Item>
						</Col>
						<Col span={12} sm={24} lg={12}>
							<Form.Item name={'tienOT'} label={'Tiền thưởng/Làm thêm giờ (6)'}>
								<InputNumber
									disabled
									style={{ width: '100%' }}
									formatter={inputFormat}
									parser={inputParse}
									placeholder={'Tiền thưởng/Làm thêm giờ'}
								/>
							</Form.Item>
						</Col>
						<Col span={12} sm={24} lg={12}>
							<Form.Item name={'tienPhuCapKhac'} label={'Tiền phụ cấp và trợ cấp khác (7)'}>
								<InputNumber
									disabled={isView}
									style={{ width: '100%' }}
									formatter={inputFormat}
									parser={inputParse}
									placeholder={'Tiền phụ cấp và trợ cấp khác'}
								/>
							</Form.Item>
						</Col>
						<Col span={12} sm={24} lg={12}>
							<Form.Item name={'tienKhoan'} label={'Tiền khoán (8)'}>
								<InputNumber
									disabled={isView}
									style={{ width: '100%' }}
									formatter={inputFormat}
									parser={inputParse}
									placeholder={'Tiền khoán'}
								/>
							</Form.Item>
						</Col>
						<Col span={12} sm={24} lg={12}>
							<Form.Item name={'tienHocBong'} label={'Tiền học bổng (9)'}>
								<InputNumber
									disabled={isView}
									style={{ width: '100%' }}
									formatter={inputFormat}
									parser={inputParse}
									placeholder={'Tiền học bổng'}
								/>
							</Form.Item>
						</Col>
						<Col span={12} sm={24} lg={12}>
							<Form.Item name={'truyLinh'} label={'Tiền truy lĩnh (10)'}>
								<InputNumber
									disabled={isView}
									style={{ width: '100%' }}
									// formatter={inputFormat}
									// parser={inputParse}
									placeholder={'Tiền truy lĩnh'}
								/>
							</Form.Item>
						</Col>
						<Col span={12} sm={24} lg={24}>
							<Form.Item name={'ghiChu'} label={'Ghi chú'}>
								<Input.TextArea disabled={isView} placeholder={'Nhập ghi chú'} />
							</Form.Item>
						</Col>
					</Row>
				</Form>
				<div style={{ textAlign: 'center', marginTop: 24 }}>
					{!isView && (
						<Button
							disabled={formSubmiting}
							form='FormBangLuong'
							style={{ marginRight: 8 }}
							htmlType='submit'
							type='primary'
						>
							{!edit ? 'Thêm mới ' : 'Lưu lại'}
						</Button>
					)}
					<Button
						onClick={() => {
							setVisibleForm(false);
							resetFieldsForm(form);
						}}
					>
						Đóng
					</Button>
				</div>
			</Card>
		</>
	);
};
export default FormBangLuong;
