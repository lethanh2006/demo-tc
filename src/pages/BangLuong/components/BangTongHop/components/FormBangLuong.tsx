import { inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Divider, Form, Input, InputNumber, Row, Typography } from 'antd';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';

const FormBangLuong = (props: { idDonVi?: string; dataThang?: any; dataNam?: any; [key: string]: any }) => {
	const intl = useIntl();
	const { visibleForm, setVisibleForm, record, edit, isView, putModel, getModel, formSubmiting } =
		useModel('tochucnhansu.bangluong');
	const [loading, setLoading] = useState<boolean>(false);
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
			putModel(record?._id ?? '', { ...record, ...value }, getData).then(() => {
				setLoading(false);
			});
		} catch (e) {
			console.log(e);
		} finally {
		}
	}, 200);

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
			<Card title={intl.formatMessage({ id: 'thongtinchi.bangluong.genericTitle' })}>
				{!isHasSoTienCong && (
					<Typography.Text italic={true} style={{ color: 'red' }}>
						{intl.formatMessage({ id: 'thongtinchi.bangluong.thongbaothemdienbienluong' })}
					</Typography.Text>
				)}
				<Form onFinish={onFinish} id={'FormBangLuong'} layout={'vertical'} form={form}>
					<Row gutter={[12, 0]}>
						<Col span={12} sm={24} lg={12}>
							<Form.Item name={'maCanBo'} label={intl.formatMessage({ id: 'thongtinchi.bangluong.macanbo' })}>
								<Input placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.macanbo' })} disabled />
							</Form.Item>
						</Col>
						<Col span={12} sm={24} lg={12}>
							<Form.Item name={'hoTen'} label={intl.formatMessage({ id: 'thongtinchi.bangluong.hoten' })}>
								<Input placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.hoten' })} disabled />
							</Form.Item>
						</Col>
						<Col span={12} sm={24} lg={12}>
							<Form.Item name={'tenDonVi'} label={intl.formatMessage({ id: 'thongtinchi.bangluong.donvi' })}>
								<Input placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.donvi' })} disabled />
							</Form.Item>
						</Col>
					</Row>
					<Divider orientation={'left'}>{intl.formatMessage({ id: 'thongtinchi.bangluong.taikhoannganhang' })}</Divider>
					<Row gutter={[12, 0]}>
						<Col span={12} sm={24} lg={12}>
							<Form.Item
								name={'soTaiKhoan'}
								label={intl.formatMessage({ id: 'thongtinchi.bangluong.sotaikhoannguoihuong' })}
							>
								<Input
									disabled
									placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.sotaikhoannguoihuong' })}
								/>
							</Form.Item>
						</Col>
						<Col span={12} sm={24} lg={12}>
							<Form.Item name={'tenNganHang'} label={intl.formatMessage({ id: 'thongtinchi.bangluong.tennganhang' })}>
								<Input disabled placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.tennganhang' })} />
							</Form.Item>
						</Col>
						<Col span={12} sm={24} lg={12}>
							<Form.Item name={'tongSo'} label={intl.formatMessage({ id: 'thongtinchi.bangluong.tongso_formula' })}>
								<InputNumber
									disabled
									style={{ width: '100%' }}
									formatter={inputFormat}
									parser={inputParse}
									placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.tongtien' })}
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
							<Form.Item
								name={'thucLinh'}
								label={intl.formatMessage({ id: 'thongtinchi.bangluong.luongvaphucco_formula' })}
							>
								<InputNumber
									disabled
									style={{ width: '100%' }}
									formatter={inputFormat}
									parser={inputParse}
									placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.luongvaphucco_formula' })}
								/>
							</Form.Item>
						</Col>
						<Col span={12} sm={24} lg={12}>
							<Form.Item
								name={'soTienCongLaoDongTheoHopDong'}
								label={intl.formatMessage({ id: 'thongtinchi.bangluong.tienconglaodongtheohopdong_formula' })}
							>
								<InputNumber
									disabled={isView}
									style={{ width: '100%' }}
									formatter={inputFormat}
									parser={inputParse}
									placeholder={intl.formatMessage({
										id: 'thongtinchi.bangluong.tienconglaodongtheohopdong_formula',
									})}
								/>
							</Form.Item>
						</Col>
						<Col span={12} sm={24} lg={12}>
							<Form.Item
								name={'tienThuong'}
								label={intl.formatMessage({ id: 'thongtinchi.bangluong.tienthuong_formula_5' })}
							>
								<InputNumber
									disabled={isView}
									style={{ width: '100%' }}
									formatter={inputFormat}
									parser={inputParse}
									placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.tienthuong_formula' })}
								/>
							</Form.Item>
						</Col>
						<Col span={12} sm={24} lg={12}>
							<Form.Item
								name={'tienOT'}
								label={intl.formatMessage({ id: 'thongtinchi.bangluong.tienthuonglamthemgio_formula_6' })}
							>
								<InputNumber
									disabled
									style={{ width: '100%' }}
									formatter={inputFormat}
									parser={inputParse}
									placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.tienthuonglamthemgio_formula' })}
								/>
							</Form.Item>
						</Col>
						<Col span={12} sm={24} lg={12}>
							<Form.Item
								name={'tienPhuCapKhac'}
								label={intl.formatMessage({ id: 'thongtinchi.bangluong.tienphucapvatrocapkhac_formula_7' })}
							>
								<InputNumber
									disabled={isView}
									style={{ width: '100%' }}
									formatter={inputFormat}
									parser={inputParse}
									placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.tienphucapvatrocapkhac_formula' })}
								/>
							</Form.Item>
						</Col>
						<Col span={12} sm={24} lg={12}>
							<Form.Item
								name={'tienKhoan'}
								label={intl.formatMessage({ id: 'thongtinchi.bangluong.tienkhoan_formula_8' })}
							>
								<InputNumber
									disabled={isView}
									style={{ width: '100%' }}
									formatter={inputFormat}
									parser={inputParse}
									placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.tienkhoan_formula' })}
								/>
							</Form.Item>
						</Col>
						<Col span={12} sm={24} lg={12}>
							<Form.Item
								name={'tienHocBong'}
								label={intl.formatMessage({ id: 'thongtinchi.bangluong.tienhocbong_formula_9' })}
							>
								<InputNumber
									disabled={isView}
									style={{ width: '100%' }}
									formatter={inputFormat}
									parser={inputParse}
									placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.tienhocbong_formula' })}
								/>
							</Form.Item>
						</Col>
						<Col span={12} sm={24} lg={12}>
							<Form.Item
								name={'truyLinh'}
								label={intl.formatMessage({ id: 'thongtinchi.bangluong.tientruylinh_formula_10' })}
							>
								<InputNumber
									disabled={isView}
									style={{ width: '100%' }}
									// formatter={inputFormat}
									// parser={inputParse}
									placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.tientruylinh_formula' })}
								/>
							</Form.Item>
						</Col>
						<Col span={12} sm={24} lg={24}>
							<Form.Item name={'ghiChu'} label={intl.formatMessage({ id: 'thongtinchi.bangluong.ghichu' })}>
								<Input.TextArea
									disabled={isView}
									placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.nhapghichu' })}
								/>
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
							{!edit
								? intl.formatMessage({ id: 'global.button.themmoi' })
								: intl.formatMessage({ id: 'global.button.luulai' })}
						</Button>
					)}
					<Button
						onClick={() => {
							setVisibleForm(false);
							resetFieldsForm(form);
						}}
					>
						{intl.formatMessage({ id: 'global.button.dong' })}
					</Button>
				</div>
			</Card>
		</>
	);
};
export default FormBangLuong;
