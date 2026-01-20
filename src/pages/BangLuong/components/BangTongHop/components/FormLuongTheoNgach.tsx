import { BangLuong } from '@/services/ToChucNhanSu/BangLuong/typings';
import { inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import { InfoCircleOutlined } from '@ant-design/icons';
import { Button, Card, Col, Divider, Form, Input, InputNumber, Row } from 'antd';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';

const FormBangLuong = (props: { idDonVi?: string; dataThang?: any; dataNam?: any; [key: string]: any }) => {
	const intl = useIntl();
	const { visibleForm, setVisibleForm, record, edit, isView, putModel, getModel } = useModel('tochucnhansu.bangluong');
	const luongCoBan = 1490000;
	const [form] = Form.useForm();
	const [dataChiTietLuong, setDataChiTietLuong] = useState<BangLuong.IChiTietLuong[]>([]);

	const khauTru = Form.useWatch('khauTru', form);
	const tienKhauTru = Form.useWatch('tienKhauTru', form);
	const tongThuNhap = Form.useWatch('tongThuNhap', form);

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

	const getData = () => {
		// @ts-ignore
		getModel({ idDonVi: props?.idDonVi, thang: props?.dataThang, nam: props?.dataNam });
		// getModel();
	};

	// const onFinish = async (value: any) => {
	// 	try {
	//
	// 	} catch (e) {
	// 		console.log(e);
	// 	}
	// };

	const onFinish = _.debounce(async (value: any) => {
		try {
			const payload = {
				...record,
				khauTru: value?.khauTru,
				chiTietLuong: dataChiTietLuong,
			};
			putModel(record?._id ?? '', { ...payload }, getData);
		} catch (e) {
			console.log(e);
		}
	}, 200);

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

	// if (update.khauTru && update.khauTru !== Number(khauTru)) {
	//   update.chiTietLuong.forEach((a) => {
	//     update.tienKhauTru = Math.round(
	//       (update.tienKhauTru * update.khauTru) /
	//       (Number(khauTru) || 1),
	//     );
	//     update.thucLinh = Math.round(
	//       update.tongThuNhap - update.tienKhauTru,
	//     );
	//     if (a.tenPhuCapLuong === "Tổng khấu trừ") {
	//       a.tongTien = Math.round(
	//         (a.tongTien * update.khauTru) / (Number(khauTru) || 1),
	//       );
	//     }
	//     if (a.tenPhuCapLuong === "Số tiền thực nhận được thanh toán") {
	//       a.tongTien = update.thucLinh;
	//     }
	//   });
	// }

	// if (update.khauTru && update.khauTru !== Number(khauTru)) {
	//   const ngayCongBase = ObjectUtil.layDanhSachNgay(
	//     update.thang,
	//     update.nam,
	//   );
	//   const tienKhauTru = this.tinhTongTienKhauTru(update.chiTietLuong);
	//   update.tienKhauTru =
	//     (tienKhauTru *
	//       (update.soCongHuongTheoThoiGian -
	//         update.soCongDiNuocNgoai +
	//         update.soCongDiNuocNgoai * 0.4)) /
	//     ngayCongBase;
	//   update.thucLinh = Math.round(
	//     update.tongThuNhap - update.tienKhauTru,
	//   );
	//
	//   update.chiTietLuong.forEach((a) => {
	//     if (a.tenPhuCapLuong === "Tổng khấu trừ") {
	//       a.tongTien = update.tienKhauTru;
	//     }
	//     if (a.tenPhuCapLuong === "Số tiền thực nhận được thanh toán") {
	//       a.tongTien = update.thucLinh;
	//     }
	//   });
	// }

	const tinhTongTienNhanDuoc = (dataLuong: BangLuong.IChiTietLuong[]) => {
		let tong = 0;

		// Lặp qua mảng và tính tổng của thuộc tính tienNhanDuoc
		dataLuong?.forEach((item) => {
			if (item.tongTien) {
				tong += item.tongTien || 0;
			}
		});

		return tong;
	};

	const tinhTongTienKhauTru = (dataLuong: BangLuong.IChiTietLuong[]) => {
		try {
			let tong = 0;
			dataLuong?.forEach((item) => {
				if (item.tongTien && item.khauTru) {
					tong += item.tongTien || 0;
				}
			});

			return tong;
		} catch (e) {
			return 0;
			console.log(e);
		}
	};

	const calNgayCongBase = (thang: number, nam: number) => {
		const ngayTrongThang = new Date(nam, thang, 0).getDate();
		const danhSachNgay = [];

		for (let ngay = 1; ngay <= ngayTrongThang; ngay++) {
			const ngayHienTai = new Date(nam, thang - 1, ngay);
			const thu = ngayHienTai.getDay();
			if (thu !== 6 && thu !== 0) {
				danhSachNgay.push(ngayHienTai);
			}
		}

		return danhSachNgay?.length;
	};

	useEffect(() => {
		if (edit && khauTru !== undefined && record?.tienKhauTru !== undefined && record?.tongThuNhap) {
			const dataLuong = [...dataChiTietLuong];
			// const tienKhauTruCount = Math.round(
			// 	((record?.tienKhauTru ?? 0) * khauTru) / (record?.khauTru === 0 ? 1 : record?.khauTru ?? 1),
			// );

			const ngayCongBase = calNgayCongBase(+props?.dataThang, +props?.dataNam);
			const tienKhauTruCount = tinhTongTienKhauTru(dataLuong);
			const tienKhauTruCount2 = Math.round(
				(0.01 *
					(tienKhauTruCount *
						khauTru *
						(record?.soCongHuongTheoThoiGian - record?.soCongDiNuocNgoai + record?.soCongDiNuocNgoai * 0.4))) /
					ngayCongBase,
			);
			const thucLinh = (record?.tongThuNhap ?? 0) - tienKhauTruCount2;

			const tienNhanDuoc = Math.round(
				tinhTongTienNhanDuoc(dataLuong) * ((record?.soCongHuongTheoThoiGian || 0) / ngayCongBase),
			);

			dataLuong?.forEach((value) => {
				if (value?.tenPhuCapLuong === 'Tổng khấu trừ') {
					// value.tongTien = Math.round((value?.tongTien * khauTru) / (record?.khauTru ?? 1));
					value.tongTien = tienKhauTruCount2;
				}
				if (value?.tenPhuCapLuong === 'Số tiền thực nhận được thanh toán') {
					value.tongTien = thucLinh;
				}
			});
			setDataChiTietLuong(dataLuong);
			// form.setFieldsValue({
			// 	tienKhauTru: tienKhauTruCount,
			// 	thucLinh: tongThuNhap - tienKhauTruCount,
			// });
		}
	}, [khauTru]);

	useEffect(() => {
		if (record?.chiTietLuong) {
			setDataChiTietLuong(record?.chiTietLuong?.map((item) => ({ ...item, tongTien: Math.round(item?.tongTien) })));
		}
	}, [record]);

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record) resetFieldsForm(form, { ...record });
	}, [record, visibleForm]);

	return (
		<Card title={intl.formatMessage({ id: 'thongtinchi.bangluong.luongcoso' })}>
			<Form onFinish={onFinish} id={'FormLuongTheoNgach'} layout={'vertical'} form={form}>
				<Row gutter={[12, 0]}>
					<Col span={12} sm={24} lg={12}>
						<Form.Item name={'maCanBo'} label={intl.formatMessage({ id: 'thongtinchi.bangluong.macanbo' })}>
							<Input disabled placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.macanbo' })} />
						</Form.Item>
					</Col>
					<Col span={12} sm={24} lg={12}>
						<Form.Item name={'hoTen'} label={intl.formatMessage({ id: 'thongtinchi.bangluong.hoten' })}>
							<Input disabled placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.hoten' })} />
						</Form.Item>
					</Col>
					<Col span={12} sm={24} lg={12}>
						<Form.Item name={'tenDonVi'} label={intl.formatMessage({ id: 'thongtinchi.bangluong.donvi' })}>
							<Input disabled placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.donvi' })} />
						</Form.Item>
					</Col>
					{dataChiTietLuong?.map((val, index) => {
						if (val?.dacBiet && index !== 0) {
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
												placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.sotien' })}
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
											<Form.Item label={intl.formatMessage({ id: 'thongtinchi.bangluong.tyle' })}>
												<Input
													disabled
													placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.tyle' })}
													value={val?.tyLe}
												/>
											</Form.Item>
										</Col>
									) : (
										<Col span={12}>
											<Form.Item label={intl.formatMessage({ id: 'thongtinchi.bangluong.heso' })}>
												<Input
													disabled
													placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.heso' })}
													value={val?.heSo}
												/>
											</Form.Item>
										</Col>
									)}

									<Col span={12}>
										<Form.Item
											label={intl.formatMessage({ id: 'thongtinchi.bangluong.thanhtien' })}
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
												placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.thanhtien' })}
												value={val?.tongTien}
											/>
										</Form.Item>
									</Col>
								</>
							);
						}
					})}
					{/*<Col span={12}>*/}
					{/*	<Form.Item label={'Tổng tiền'} name={'tongThuNhap'}>*/}
					{/*		<InputNumber*/}
					{/*			disabled*/}
					{/*			parser={inputParse}*/}
					{/*			formatter={inputFormat}*/}
					{/*			style={{ width: '100%' }}*/}
					{/*			placeholder={'Tổng tiền'}*/}
					{/*		/>*/}
					{/*	</Form.Item>*/}
					{/*</Col>*/}
					<Divider orientation={'left'}>{intl.formatMessage({ id: 'thongtinchi.bangluong.khautru' })}</Divider>
					<Col span={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.bangluong.khautru_phantram' })} name={'khauTru'}>
							<InputNumber
								disabled={isView}
								// parser={inputParse}
								// formatter={inputFormat}
								min={0}
								max={100}
								style={{ width: '100%' }}
								placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.khautru' })}
							/>
						</Form.Item>
					</Col>
					{/*<Col span={12}>*/}
					{/*	<Form.Item label={'Tổng khấu trừ'} name={'tienKhauTru'}>*/}
					{/*		<InputNumber*/}
					{/*			disabled*/}
					{/*			parser={inputParse}*/}
					{/*			formatter={inputFormat}*/}
					{/*			style={{ width: '100%' }}*/}
					{/*			placeholder={'Tổng khấu trừ'}*/}
					{/*		/>*/}
					{/*	</Form.Item>*/}
					{/*</Col>*/}

					{/*<Col span={12}>*/}
					{/*	<Form.Item label={'Số tiền thực nhận được thanh toán'} name={'tongSo'}>*/}
					{/*		<InputNumber*/}
					{/*			disabled*/}
					{/*			parser={inputParse}*/}
					{/*			formatter={inputFormat}*/}
					{/*			style={{ width: '100%' }}*/}
					{/*			placeholder={'Số tiền thực nhận được thanh toán'}*/}
					{/*		/>*/}
					{/*	</Form.Item>*/}
					{/*</Col>*/}
				</Row>
			</Form>
			<div style={{ textAlign: 'center', marginTop: 24 }}>
				{!isView && (
					<Button form='FormLuongTheoNgach' style={{ marginRight: 8 }} htmlType='submit' type='primary'>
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
export default FormBangLuong;
