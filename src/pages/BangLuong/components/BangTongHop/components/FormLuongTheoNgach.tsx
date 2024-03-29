import { Button, Card, Col, Divider, Form, Input, InputNumber, Row } from 'antd';
import { useEffect } from 'react';
import { inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import { useModel } from 'umi';
import { InfoCircleOutlined } from '@ant-design/icons';

const FormBangLuong = (props: { idDonVi?: string,[key: string]: any }) => {
	const { visibleForm, setVisibleForm, record, edit, isView } = useModel('tochucnhansu.bangluong');
	const luongCoBan = 1490000;
	const [form] = Form.useForm();

	const luongNganh = Form.useWatch('luongNgach', form);
	const pcChucVu = Form.useWatch('pcChucVu', form);
	const pcTrachNhiem = Form.useWatch('pcTrachNhiem', form);
	const pcThamNien = Form.useWatch('pcThamNien', form);
	const pcDangUy = Form.useWatch('pcDangUy', form);
	const pcUuDai = Form.useWatch('pcUuDai', form);
	const pcDocHai = Form.useWatch('pcDocHai', form);

	const tienLuongNgach = Form.useWatch('tienLuongNgach', form);
	const tienPcChucVu = Form.useWatch('tienPcChucVu', form);
	const tienPcTrachNhiem = Form.useWatch('tienPcTrachNhiem', form);
	const tienPcThamNien = Form.useWatch('tienPcThamNien', form);
	const tienPcDangUy = Form.useWatch('tienPcDangUy', form);
	const tienPcUuDai = Form.useWatch('tienPcUuDai', form);
	const tienPcDocHai = Form.useWatch('tienPcDocHai', form);

	const onFinish = async (value: any) => {
		try {
		} catch (e) {
			console.log(e);
		}
	};

	useEffect(() => {
		if (luongNganh) form.setFieldsValue({ tienLuongNgach: luongNganh * luongCoBan });
		if (pcChucVu) form.setFieldsValue({ tienPcChucVu: pcChucVu * luongCoBan });
		if (pcTrachNhiem) form.setFieldsValue({ tienPcTrachNhiem: pcTrachNhiem * luongCoBan });
		if (pcThamNien) form.setFieldsValue({ tienPcThamNien: pcThamNien * luongCoBan });
		if (pcDangUy) form.setFieldsValue({ tienPcDangUy: pcDangUy * luongCoBan });
		if (pcUuDai) form.setFieldsValue({ tienPcUuDai: pcUuDai * luongCoBan });
		if (pcDocHai) form.setFieldsValue({ tienPcDocHai: pcDocHai * luongCoBan });
	}, [luongNganh, pcChucVu, pcThamNien, pcTrachNhiem, pcDangUy, pcUuDai, pcDocHai]);
	useEffect(() => {
		form.setFieldsValue({
			tongThuNhap:
				(tienLuongNgach ?? 0) +
				(tienPcChucVu ?? 0) +
				(tienPcTrachNhiem ?? 0) +
				(tienPcThamNien ?? 0) +
				(tienPcDangUy ?? 0) +
				(tienPcUuDai ?? 0) +
				(tienPcDocHai ?? 0),
		});
		form.setFieldsValue({
			tongKhauTruBH: (tienLuongNgach + tienPcChucVu + tienPcThamNien) * 0.05,
		});
	}, [tienLuongNgach, tienPcDocHai, tienPcUuDai, tienPcTrachNhiem, tienPcChucVu, tienPcDangUy, tienPcThamNien]);

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record) resetFieldsForm(form, { ...record });
	}, [record, visibleForm]);

	return (
		<Card title={'Lương theo ngạch bậc, phụ cấp'}>
			<Form onFinish={onFinish} id={'FormLuongTheoNgach'} layout={'vertical'} form={form}>
				<Row gutter={[12, 0]}>
					<Col span={12} sm={24} lg={12}>
						<Form.Item name={'maCanBo'} label={'Mã cán bộ'}>
							<Input disabled placeholder={'Mã cán bộ'} />
						</Form.Item>
					</Col>
					<Col span={12} sm={24} lg={12}>
						<Form.Item name={'hoTen'} label={'Họ và tên'}>
							<Input disabled placeholder={'Họ và tên'} />
						</Form.Item>
					</Col>
					<Col span={12} sm={24} lg={12}>
						<Form.Item name={'tenDonVi'} label={'Đơn vị'}>
							<Input disabled placeholder={'Đơn vị'} />
						</Form.Item>
					</Col>
					{record?.chiTietLuong?.map((val,index) => {
						if (val?.dacBiet&&index!==0) {
							return (
								<>
									{/*<Divider orientation={'left'}>{val?.tenPhuCapLuong}</Divider>*/}
									<Col span={12}>
										<Form.Item
											label={val?.tenPhuCapLuong}
											tooltip={{
												title: <div>{val?.congThuc}</div>,
												icon: <InfoCircleOutlined />,
											}}
										>
											<InputNumber
												disabled
												parser={inputParse}
												formatter={inputFormat}
												style={{ width: '100%' }}
												placeholder={'Số tiền'}
												value={val?.tongTien}
											/>
										</Form.Item>
									</Col>
								</>
							);
						} else {
							return (
								<>
									<Divider orientation={'left'}>{val?.tenPhuCapLuong}</Divider>
									{val?.tyLe ? (
										<Col span={12}>
											<Form.Item label={'Tỷ lệ'}>
												<Input disabled placeholder={'Tỷ lệ'} value={val?.tyLe} />
											</Form.Item>
										</Col>
									) : (
										<Col span={12}>
											<Form.Item label={'Hệ số'}>
												<Input disabled placeholder={'Hệ số'} value={val?.heSo} />
											</Form.Item>
										</Col>
									)}

									<Col span={12}>
										<Form.Item
											label={'Số tiền'}
											tooltip={{
												title: <div>{val?.congThuc}</div>,
												icon: <InfoCircleOutlined />,
											}}
										>
											<InputNumber
												disabled
												parser={inputParse}
												formatter={inputFormat}
												style={{ width: '100%' }}
												placeholder={'Số tiền'}
												value={val?.tongTien}
											/>
										</Form.Item>
									</Col>
								</>
							);
						}
					})}
				</Row>
				{/*<Row gutter={[12, 0]}>*/}
				{/*	<Col span={12} sm={24} lg={12}>*/}
				{/*		<Form.Item name={'tongThuNhap'} label={'Tổng thu nhập'}>*/}
				{/*			<InputNumber*/}
				{/*        disabled*/}
				{/*				style={{ width: '100%' }}*/}
				{/*				parser={inputParse}*/}
				{/*				formatter={inputFormat}*/}
				{/*				placeholder={'Tổng thu nhập'}*/}
				{/*			/>*/}
				{/*		</Form.Item>*/}
				{/*	</Col>*/}
				{/*	<Col span={12} sm={24} lg={12}>*/}
				{/*		<Form.Item name={'tienKhauTru'} label={'Tổng khấu trừ'}>*/}
				{/*			<InputNumber*/}
				{/*        disabled*/}
				{/*				style={{ width: '100%' }}*/}
				{/*				parser={inputParse}*/}
				{/*				formatter={inputFormat}*/}
				{/*				placeholder={'Tổng khấu trừ'}*/}
				{/*			/>*/}
				{/*		</Form.Item>*/}
				{/*	</Col>*/}
				{/*	<Col span={12} sm={24} lg={12}>*/}
				{/*		<Form.Item name={'thucLinh'} label={'Thực lĩnh'}>*/}
				{/*			<InputNumber*/}
				{/*        disabled*/}
				{/*				style={{ width: '100%' }}*/}
				{/*				parser={inputParse}*/}
				{/*				formatter={inputFormat}*/}
				{/*				placeholder={'Thưc lĩnh'}*/}
				{/*			/>*/}
				{/*		</Form.Item>*/}
				{/*	</Col>*/}
				{/*</Row>*/}
			</Form>
			<div style={{ textAlign: 'center', marginTop: 24 }}>
				{!isView && (
					<Button form='FormLuongTheoNgach' style={{ marginRight: 8 }} htmlType='submit' type='primary'>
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
	);
};
export default FormBangLuong;
