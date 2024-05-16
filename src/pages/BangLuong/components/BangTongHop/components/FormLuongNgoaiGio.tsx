import { Button, Card, Col, Divider, Form, Input, InputNumber, Row, Typography } from 'antd';
import { useEffect } from 'react';
import { inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import { useModel } from 'umi';
import { ELoaiLamThemGio } from '@/services/ToChucNhanSu/BangLuong/constants';
import _, { last } from 'lodash';
import type { BangLuong } from '@/services/ToChucNhanSu/BangLuong/typings';
import { InfoCircleOutlined } from '@ant-design/icons';

const FormLuongTheoNgach = (props: { idDonVi?: string; dataThang?: any; dataNam?: any; [key: string]: any }) => {
	const { visibleForm, setVisibleForm, record, edit, isView, putModel, getModel,formSubmiting } = useModel('tochucnhansu.bangluong');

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
	},200);

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record) form.setFieldsValue({ ...record, ...convertToThongTinObject(record?.chiTietOt) });
	}, [record, visibleForm]);

	return (
		<Card title={'Bảng thanh toán tiền làm ngoài giờ'}>
			{!isHasLuongThang && (
				<Typography.Text italic={true} style={{ color: 'red' }}>
					(Vui lòng duyệt bảng chấm công để hệ thống tính toán tiền lương tháng của đơn vị)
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
					<Col span={12} sm={24} lg={12}>
						<Form.Item name={'luongBaseThang'} label={'Tiền lương tháng'}>
							<InputNumber
								disabled
								style={{ width: '100%' }}
								formatter={inputFormat}
								parser={inputParse}
								placeholder={'Tiền lương tháng'}
							/>
						</Form.Item>
					</Col>
					<Col span={12} sm={24} lg={12}>
						<Form.Item name={'luongNgayCongBase'} label={'Mức lương ngày'}>
							<InputNumber
								disabled
								style={{ width: '100%' }}
								formatter={inputFormat}
								parser={inputParse}
								placeholder={'Mức lương ngày'}
							/>
						</Form.Item>
					</Col>
					<Col span={12} sm={24} lg={12}>
						<Form.Item name={'luongGioCongBase'} label={'Mức lương giờ'}>
							<InputNumber
								disabled
								style={{ width: '100%' }}
								formatter={inputFormat}
								parser={inputParse}
								placeholder={'Mức lương giờ'}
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
												placeholder={'Thành tiền'}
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
										<Form.Item name={`soGio|${val?.loai}`} label={'Số giờ'}>
											<InputNumber style={{ width: '100%' }} placeholder={'Số giờ'} disabled={isView} />
										</Form.Item>
									</Col>
									<Col span={12} sm={24} lg={12}>
										<Form.Item
											name={`soTien|${val?.loai}`}
											label={'Thành tiền'}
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
												placeholder={'Thành tiền'}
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
					<Button disabled={formSubmiting} form='FormLuongTheoNgach' style={{ marginRight: 8 }} htmlType='submit' type='primary'>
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
export default FormLuongTheoNgach;
