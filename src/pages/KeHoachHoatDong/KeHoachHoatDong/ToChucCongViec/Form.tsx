import MyDatePicker from '@/components/MyDatePicker';
// import SelectDonVi from '@/pages/DanhMuc/DonVi/Select';
// import SelectNhanSuDebounce from '@/pages/ToChucNhanSu/NhanSu/select';
// import { ELoaiHoSo } from '@/services/ToChucNhanSu/constant';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import dayjs from '@/utils/dayjs';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Col, Descriptions, Form, Input, Row } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';

const FormToChucCongViec = (props: { onOk: (val: KeHoachNam.IToChucCongViec) => void; getData: () => void }) => {
	const intl = useIntl();
	const [form] = Form.useForm();
	const { onOk, getData } = props;
	const { formSubmiting, setVisibleForm, visibleForm, record, putModel, postModel, edit, isView } =
		useModel('kehoachnam.tochuccongviec');
	const { record: recKeHoachHoatDong } = useModel('kehoachnam.kehoachhoatdong');
	// const { danhSach: danhSachCanBo } = useModel('tochucnhansu.nhansu');
	// const { danhSach: danhSachDonVi } = useModel('danhmuc.donvi');
	const thoiGianBatDau = Form.useWatch('thoiGianBatDau', form);
	const [caNhanPhoiHop, setCaNhamPhoiHop] = useState<KeHoachNam.TCaNhanPhoiHop[]>();
	const [caNhanPhuTrach, setCanNhanPhuTrach] = useState<KeHoachNam.TCaNhanPhoiHop>();
	const [donViDauMoi, setDonViDauMoi] = useState<KeHoachNam.TDonVi>();
	const [donViPhoiHop, setDonViPhoiHop] = useState<KeHoachNam.TDonVi[]>();

	useEffect(() => {
		if (!visibleForm) {
			resetFieldsForm(form);
		} else if (edit && record?.index)
			form.setFieldsValue({
				...record,
				caNhanPhoiHop: record.caNhanPhoiHop?.map((item: any) => item.nhanSuSsoId),
				caNhanPhuTrach: record.caNhanPhuTrach?.nhanSuSsoId,
				donViDauMoi: record.donViDauMoi?.maDonVi,
				donViPhoiHop: record.donViPhoiHop?.map((item: any) => item.maDonVi),
			});
		setCaNhamPhoiHop(record?.caNhanPhoiHop);
		setCanNhanPhuTrach(record?.caNhanPhuTrach);
		setDonViDauMoi(record?.donViDauMoi);
		setDonViPhoiHop(record?.donViPhoiHop);
	}, [visibleForm, record?.index]);

	const onFinish = async (values: any) => {
		values.caNhanPhoiHop = caNhanPhoiHop;
		values.caNhanPhuTrach = caNhanPhuTrach;
		values.donViDauMoi = donViDauMoi;
		values.donViPhoiHop = donViPhoiHop;

		if (!recKeHoachHoatDong?._id) {
			onOk(values);
		} else {
			if (edit) {
				putModel(record?._id ?? '', values, getData)
					.then()
					.catch((err) => console.log(err));
			} else {
				postModel({ ...values, keHoachHoatDongNamId: recKeHoachHoatDong?._id }, getData)
					.then()
					.catch((err) => console.log(err));
			}
		}
	};

	return (
		<Form onFinish={onFinish} form={form} layout='vertical'>
			<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
				{isView ? (
					<>
						<Descriptions column={{ xs: 1, sm: 1, md: 2 }}>
							<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.tencongviec' })}>
								{record?.ten ?? '--'}
							</Descriptions.Item>
							<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.canhaphutrach' })}>
								{record?.caNhanPhuTrach?.ten ?? '--'}
							</Descriptions.Item>
							<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.donvidauMoi' })} span={2}>
								{record?.donViDauMoi?.tenDonVi ?? '--'}
							</Descriptions.Item>
							<Descriptions.Item
								label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.donviphoihop' })}
								span={2}
							>
								{record?.donViPhoiHop?.map((item: any) => item?.tenDonVi).join(', ') ?? '--'}
							</Descriptions.Item>
							<Descriptions.Item
								label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.canhaphoihop' })}
								span={2}
							>
								{record?.caNhanPhoiHop?.map((item: any) => item?.ten).join(', ') ?? '--'}
							</Descriptions.Item>
							<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.thoigianbatdau' })}>
								{record?.thoiGianBatDau ? dayjs(record?.thoiGianBatDau).format('DD/MM/YYYY') : '--'}
							</Descriptions.Item>
							<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.thoigianketthuc' })}>
								{record?.thoiGianKetThuc ? dayjs(record?.thoiGianKetThuc).format('DD/MM/YYYY') : '--'}
							</Descriptions.Item>
							<Descriptions.Item
								label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.yeucauketqua' })}
								span={2}
							>
								{record?.thongTinYeuCauCanDat?.map((item) => item?.yeuCauCanDat).join(', ') ?? '--'}
							</Descriptions.Item>
						</Descriptions>
					</>
				) : (
					<>
						<Col xs={24}>
							<Form.Item
								name='ten'
								label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.tencongviec' })}
								rules={[...rules.required]}
							>
								<Input placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.nhaptencongviec' })} />
							</Form.Item>
						</Col>
						<Col xs={24}>
							<Form.Item
								name='donViDauMoi'
								label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.donvidauMoi' })}
								rules={[...rules.required]}
							>
								{/* <SelectDonVi
									onChange={(val) => {
										const data = danhSachDonVi?.find((item) => item.maDonVi === val);
										if (data) {
											setDonViDauMoi({
												maDonVi: data.maDonVi,
												tenDonVi: data.ten,
											});
										}
									}}
									fieldValue='maDonVi'
								/> */}
							</Form.Item>
						</Col>
						<Col xs={24}>
							<Form.Item
								name='caNhanPhuTrach'
								label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.canhaphutrachnhiemvu' })}
							>
								{/* <SelectNhanSuDebounce
									condition={{ loaiHoSo: ELoaiHoSo.CAN_BO }}
									onChange={(val) => {
										const data = danhSachCanBo?.find((item) => item.ssoId === val);
										if (data) {
											setCanNhanPhuTrach({
												nhanSuSsoId: data.ssoId,
												ten: data.hoTen ?? data.ten,
												maCanBo: data.maCanBo,
											});
										}
									}}
								/> */}
							</Form.Item>
						</Col>
						<Col xs={24}>
							<Form.Item
								name='donViPhoiHop'
								label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.donviphoihop' })}
							>
								{/* <SelectDonVi
									multiple
									onChange={(val) => {
										const data = danhSachDonVi
											?.filter((item) => val?.includes(item?.maDonVi))
											?.map((item) => {
												return {
													tenDonVi: item?.ten,
													maDonVi: item?.maDonVi,
												};
											});
										setDonViPhoiHop(data);
									}}
									fieldValue='maDonVi'
								/> */}
							</Form.Item>
						</Col>
						<Col xs={24}>
							<Form.Item
								name='caNhanPhoiHop'
								label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.canhaphoihopnhiemvu' })}
							>
								{/* <SelectNhanSuDebounce
									condition={{ loaiHoSo: ELoaiHoSo.CAN_BO }}
									multiple
									onChange={(val) => {
										const data = danhSachCanBo
											?.filter((item) => val?.includes(item?.ssoId))
											?.map((item) => {
												return {
													nhanSuSsoId: item.ssoId,
													ten: item.hoTen,
													maCanBo: item.maCanBo,
												};
											});
										setCaNhamPhoiHop(data as KeHoachNam.TCaNhanPhoiHop[]);
									}}
								/> */}
							</Form.Item>
						</Col>
						<Col xs={24} md={12}>
							<Form.Item
								name='thoiGianBatDau'
								label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.thoigianbatdau' })}
							>
								<MyDatePicker
									onChange={(val) => {
										form.validateFields(['thoiGianKetThuc']);
									}}
								/>
							</Form.Item>
						</Col>
						<Col xs={24} md={12}>
							<Form.Item
								name='thoiGianKetThuc'
								label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.thoigianketthuc' })}
								rules={[
									...rules.required,
									...rules.sauNgay(
										thoiGianBatDau,
										intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.thoigianbatdau' }),
									),
								]}
							>
								<MyDatePicker disabledDate={(cur) => dayjs(cur).isBefore(thoiGianBatDau)} />
							</Form.Item>
						</Col>
						<Col xs={24}>
							<div className='fw500' style={{ marginBottom: 8 }}>
								{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.yeucauketqua' })}
							</div>
							<Form.List
								name='thongTinYeuCauCanDat'
								rules={[
									{
										validator: async (_, yeuCauCanDat) => {
											if (!yeuCauCanDat || yeuCauCanDat.length < 1) {
												return Promise.reject(
													new Error(intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.error.itnhat1yeucau' })),
												);
											}
										},
									},
								]}
							>
								{(fields, { add, remove }, { errors }) => (
									<>
										{fields.map((field, index) => (
											<Row gutter={[12, 12]} key={field.key}>
												<Col span={21}>
													<Form.Item name={[index, 'yeuCauCanDat']} rules={[...rules.required]}>
														<Input
															disabled={isView}
															placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.nhapyeucau' })}
														/>
													</Form.Item>
												</Col>
												<Col span={3}>
													<Button
														disabled={isView}
														danger
														type='link'
														title={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.xoayeucau' })}
														icon={<DeleteOutlined />}
														onClick={() => remove(field.name)}
													/>
												</Col>
												<Form.ErrorList errors={errors} />
											</Row>
										))}
										<Form.ErrorList errors={errors} />
										<Button disabled={isView} onClick={() => add()} icon={<PlusOutlined />} size='small' type='default'>
											{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.themyeucau' })}
										</Button>
									</>
								)}
							</Form.List>
						</Col>
					</>
				)}
			</Row>

			<div className='form-footer'>
				{!isView ? (
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{!record?.index
							? intl.formatMessage({ id: 'global.button.themmoi' })
							: intl.formatMessage({ id: 'global.button.luulai' })}
					</Button>
				) : null}
				<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
			</div>
		</Form>
	);
};

export default FormToChucCongViec;
