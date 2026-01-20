import { ELoaiLamThemGio } from '@/services/ToChucNhanSu/BangLuong/constants';
import type { BangLuong } from '@/services/ToChucNhanSu/BangLuong/typings';
import { inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import { InfoCircleOutlined } from '@ant-design/icons';
import { Button, Card, Col, Divider, Form, Input, InputNumber, Row, Typography } from 'antd';
import _, { last } from 'lodash';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const FormLuongTheoNgach = (props: { idDonVi?: string; dataThang?: any; dataNam?: any; [key: string]: any }) => {
	const intl = useIntl();
	const { visibleForm, setVisibleForm, record, edit, isView, putModel, getModel, formSubmiting } =
		useModel('tochucnhansu.bangluong');

	const [form] = Form.useForm();

	const getData = () => {
		// @ts-ignore
		getModel({ idDonVi: props?.idDonVi, thang: props?.dataThang, nam: props?.dataNam });
		// getModel();
	};

	const isHasLuongThang = !!record?.thucLinh;

	function updateGioLam(values: any, chiTietOT: BangLuong.IChiTietOt[]) {
		const array = [...chiTietOT];
		for (const item of array) {
			// const loai = item.loai.replace(/ /g, ''); // Loại bỏ dấu cách trong loại
			const loai = item.loai; // Loại bỏ dấu cách trong loại
			const soGioKey = `soGio|${loai}`;
			const soGioKey2 = `soTien|${loai}`;
			if (soGioKey in values || soGioKey2 in values) {
				item.gioLam = +(values[soGioKey] || 0);
				item.soTien = +(values[soGioKey2] || 0);
			}
		}
		return array;
	}

	function convertToThongTinObject(chiTietOT: any[]) {
		const thongTin = {};
		for (const item of chiTietOT) {
			if (item.loai) {
				const key = `soGio|${item.loai}`; // Lấy loại từ chuỗi loai
				const key2 = `soTien|${item.loai}`; // Lấy loại từ chuỗi loai
				// @ts-ignore
				thongTin[key] = item.gioLam; // Chuyển giá trị gioLam sang chuỗi và gán vào thongTin
				// @ts-ignore
				thongTin[key2] = item.soTien; // Chuyển giá trị gioLam sang chuỗi và gán vào thongTin
			}
		}
		return thongTin;
	}

	const onFinish = _.debounce(async (value: any) => {
		try {
			const payload = {
				...record,
				chiTietOt: updateGioLam(value, record?.chiTietOt as BangLuong.IChiTietOt[]),
			};
			putModel(record?._id ?? '', { ...payload }, getData);
		} catch (e) {
			console.log(e);
		}
	}, 200);

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record) form.setFieldsValue({ ...record, ...convertToThongTinObject(record?.chiTietOt) });
	}, [record, visibleForm]);

	return (
		<Card title={intl.formatMessage({ id: 'thongtinchi.bangluong.bangthanhtoantienlamngoaigio' })}>
			{!isHasLuongThang && (
				<Typography.Text italic={true} style={{ color: 'red' }}>
					{intl.formatMessage({ id: 'thongtinchi.bangluong.vuilongduyetbangchamcong' })}
				</Typography.Text>
			)}

			<Form
				onFinish={onFinish}
				id={'FormLuongTheoNgach'}
				layout={'vertical'}
				form={form}
				onValuesChange={(val) => {
					Object.keys(val)?.forEach((item) => {
						const arrFields = item.split('|');
						if (record?.luongGioCongBase && record?.luongNgayCongBase) {
							switch (arrFields?.[1]) {
								case ELoaiLamThemGio.THUONG:
									form.setFieldsValue({
										[`soTien|${arrFields?.[1]}`]: val?.[`soGio|${arrFields?.[1]}`] * (record?.luongGioCongBase * 1.5),
									});
									break;
								case ELoaiLamThemGio.CUOI_TUAN:
									form.setFieldsValue({
										[`soTien|${arrFields?.[1]}`]: val?.[`soGio|${arrFields?.[1]}`] * (record?.luongGioCongBase * 2),
									});
									break;
								case ELoaiLamThemGio.LE:
									form.setFieldsValue({
										[`soTien|${arrFields?.[1]}`]: val?.[`soGio|${arrFields?.[1]}`] * (record?.luongGioCongBase * 3),
									});
									break;
								case ELoaiLamThemGio.DEM:
									form.setFieldsValue({
										[`soTien|${arrFields?.[1]}`]:
											val?.[`soGio|${arrFields?.[1]}`] *
											(record?.luongGioCongBase * 1.5 +
												record?.luongGioCongBase * 0.2 +
												record?.luongGioCongBase * 0.3),
									});
									break;
								case ELoaiLamThemGio.DEM_CUOI_TUAN:
									form.setFieldsValue({
										[`soTien|${arrFields?.[1]}`]:
											val?.[`soGio|${arrFields?.[1]}`] *
											(record?.luongGioCongBase * 2 + record?.luongGioCongBase * 0.2 + record?.luongGioCongBase * 0.3),
									});
									break;
								case ELoaiLamThemGio.DEM_LE:
									form.setFieldsValue({
										[`soTien|${arrFields?.[1]}`]:
											val?.[`soGio|${arrFields?.[1]}`] *
											(record?.luongGioCongBase * 3 + record?.luongGioCongBase * 0.2 + record?.luongGioCongBase * 0.3),
									});
									break;
								default:
									break;
							}
							form.setFieldsValue({
								[`soTien|${last(record?.chiTietOt)?.loai}`]:
									+(form.getFieldValue(`soTien|${ELoaiLamThemGio.THUONG}`) ?? 0) +
									+(form.getFieldValue(`soTien|${ELoaiLamThemGio.CUOI_TUAN}`) ?? 0) +
									+(form.getFieldValue(`soTien|${ELoaiLamThemGio.LE}`) ?? 0) +
									+(form.getFieldValue(`soTien|${ELoaiLamThemGio.DEM}`) ?? 0) +
									+(form.getFieldValue(`soTien|${ELoaiLamThemGio.DEM_LE}`) ?? 0) +
									+(form.getFieldValue(`soTien|${ELoaiLamThemGio.DEM_CUOI_TUAN}`) ?? 0),
							});
						}
					});
				}}
				onFieldsChange={(val) => {}}
			>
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
					<Col span={12} sm={24} lg={12}>
						<Form.Item
							name={'luongBaseThang'}
							label={intl.formatMessage({ id: 'thongtinchi.bangluong.tienluongthang' })}
						>
							<InputNumber
								disabled
								style={{ width: '100%' }}
								formatter={inputFormat}
								parser={inputParse}
								placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.tienluongthang' })}
							/>
						</Form.Item>
					</Col>
					<Col span={12} sm={24} lg={12}>
						<Form.Item
							name={'luongNgayCongBase'}
							label={intl.formatMessage({ id: 'thongtinchi.bangluong.mucluongngay' })}
						>
							<InputNumber
								disabled
								style={{ width: '100%' }}
								formatter={inputFormat}
								parser={inputParse}
								placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.mucluongngay' })}
							/>
						</Form.Item>
					</Col>
					<Col span={12} sm={24} lg={12}>
						<Form.Item
							name={'luongGioCongBase'}
							label={intl.formatMessage({ id: 'thongtinchi.bangluong.mucluonggio' })}
						>
							<InputNumber
								disabled
								style={{ width: '100%' }}
								formatter={inputFormat}
								parser={inputParse}
								placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.mucluonggio' })}
							/>
						</Form.Item>
					</Col>
				</Row>
				{record?.chiTietOt?.map((val) => {
					if (val?.dacBiet) {
						return (
							<>
								<Row gutter={[12, 0]}>
									<Col span={12} sm={24} lg={12}>
										<Form.Item
											name={`soTien|${val?.loai}`}
											label={val?.loai}
											tooltip={{
												title: <div>{val?.congThuc}</div>,
												icon: <InfoCircleOutlined />,
											}}
										>
											<InputNumber
												style={{ width: '100%' }}
												formatter={inputFormat}
												parser={inputParse}
												disabled
												placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.thanhtien' })}
											/>
										</Form.Item>
									</Col>
								</Row>
							</>
						);
					} else {
						return (
							<>
								<Divider orientation={'left'}>{val?.loai}</Divider>
								<Row gutter={[12, 0]}>
									<Col span={12} sm={24} lg={12}>
										<Form.Item
											name={`soGio|${val?.loai}`}
											label={intl.formatMessage({ id: 'thongtinchi.bangluong.sogio' })}
										>
											<InputNumber
												style={{ width: '100%' }}
												placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.sogio' })}
												disabled={isView}
											/>
										</Form.Item>
									</Col>
									<Col span={12} sm={24} lg={12}>
										<Form.Item
											name={`soTien|${val?.loai}`}
											label={intl.formatMessage({ id: 'thongtinchi.bangluong.thanhtien' })}
											tooltip={{
												title: <div>{val?.congThuc}</div>,
												icon: <InfoCircleOutlined />,
											}}
										>
											<InputNumber
												style={{ width: '100%' }}
												formatter={inputFormat}
												parser={inputParse}
												disabled
												placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.thanhtien' })}
											/>
										</Form.Item>
									</Col>
								</Row>
							</>
						);
					}
				})}
			</Form>
			<div style={{ textAlign: 'center', marginTop: 24 }}>
				{!isView && (
					<Button
						disabled={formSubmiting}
						form='FormLuongTheoNgach'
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
	);
};
export default FormLuongTheoNgach;
