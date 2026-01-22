import SelectVanBan from '@/pages/QuyTrinhDong/QuanLyVanBan/Select';
import {
	ETienDoQuyTrinh,
	MapColorTienDoQuyTrinh,
	MapColorTrangThaiTiepNhanDon,
	TrangThaiTiepNhanDon,
} from '@/services/QuyTrinhDong/KhaiBaoQuyTrinh/constants';
import { chuyenVienDieuPhoiDon } from '@/services/QuyTrinhDong/KhaiBaoQuyTrinh/khaibaoquytrinh';
import type { KhaiBaoQuyTrinh } from '@/services/QuyTrinhDong/KhaiBaoQuyTrinh/typings';
import { EKieuDuLieu, ETextDisplay } from '@/services/QuyTrinhDong/LoaiHinh/constants';
import { checkRuleXuLyDon } from '@/services/QuyTrinhDong/quytrinh';
import { chuyenVienTiepNhanDuyet } from '@/services/QuyTrinhDong/TiepNhanDeuPhoi/donquytrinh';
import type { QuyTrinh } from '@/services/QuyTrinhDong/typings';
import dayjs from '@/utils/dayjs';
import rules from '@/utils/rules';
import { CheckOutlined, CloseOutlined, LeftOutlined, UndoOutlined } from '@ant-design/icons';
import { Button, Card, Col, Collapse, Form, Input, Modal, Row, Select, Spin, Steps, Tag, message } from 'antd';
import { useEffect, useState } from 'react';
import { history, useIntl, useModel } from 'umi';
import ViewDot from '../../components/DotQuyTrinh/ViewDot';
import FormRender from '../../components/MauDon/FormRender';
import ViewRender from '../../components/MauDon/ViewRender';
import ThongTinTiepNhan from './thongTinTiepNhan';

const { TextArea } = Input;
const { Step } = Steps;
interface Iprops {
	dataQuyTrinh: KhaiBaoQuyTrinh.IRecord;
	current: KhaiBaoQuyTrinh.IBuocXuLy;
	initStep?: number;
	handleClickHoanThien?: () => void;
	loadingForm?: boolean;
	modalName?: any;
	FormModal?: React.FC;
	formProps?: any;
	type?: 'dieu_phoi' | 'tiep_nhan';
	getData?: () => void;
}
const View = (props: Iprops) => {
	const intl = useIntl();
	const { dataQuyTrinh, current, loadingForm, modalName, FormModal, formProps, type, getData } = props;
	const model: any = useModel(modalName);
	// const { record: recordQuyTrinh } = useModel('quanlykhoahoc.quytrinh.quytrinh');
	const {
		setCurrent,
		visibleFormKhaiBaoQuyTrinh,
		setVisibleFormKhaiBaoQuyTrinh,
		setCurrentFormKhaiBao,
		setVisibleForm: setVisibleFormModel,
		setEditFormKhaiBao,
		setRecordFormKhaiBao,
		currentFormKhaiBao,
	} = model;
	const [form] = Form.useForm();
	const { danhSach: danhSachDotQuyTrinh } = useModel('quytrinh.dotquytrinh' as any);
	const { setRecordQuyTrinhForm, recordQuyTrinhForm } = useModel('quytrinh.quanlyquytrinh' as any);
	const [visibleViewDetailDot, setVisibleViewDetailDot] = useState<boolean>(false);
	const { danhSach: danhSachDanhMuc } = useModel('quytrinh.danhmuc' as any);
	const {
		getAllModel,
		setVisibleForm: setVisibleModalSinhVien,
		loading,
	} = useModel('quytrinh.sinhvien.sinhvien' as any);
	const { initialState } = useModel('@@initialState' as any);

	// const { setRecord: setRecordSanPham } = useModel('quanlykhoahoc.sanphamnckh');
	const [danhSachDonViXuLy, setDanhSachDonViXuLy] = useState<KhaiBaoQuyTrinh.IDonViXuLy[]>([]);
	const [currentTypeDuyet, setCurrentTypeDuyet] = useState<TrangThaiTiepNhanDon>(TrangThaiTiepNhanDon.DUYET);
	const [visibleDuyet, setVisibleDuyet] = useState<boolean>(false);
	const [loadngDuyet, setLoadingDuyet] = useState<boolean>(false);
	const [loadingDieuPhoi, setLoadingDieuPhoi] = useState<boolean>(false);
	const [visibleDieuPhoi, setVisibleDieuPhoi] = useState<boolean>(false);
	const [currentStep, setCurrentStep] = useState<number>(0);
	const [formValues, setFormValues] = useState<any>({});
	const [, setLoadingValidate] = useState<boolean>(false);
	const [rulesXuLy, setRulesXuLy] = useState<boolean>(false);

	const dotCurrent = danhSachDotQuyTrinh?.find((item: any) => item._id === dataQuyTrinh?.dotQuyTrinhId);
	const cauHinhThoiGianDotBuocHienTai = dotCurrent?.danhSachCauHinhThoiGianDot?.find(
		(item: { maBuoc: string }) => item.maBuoc === current.ma,
	);
	const maFormTiepNhan = dataQuyTrinh?.quyTrinh?.danhSachBuocXuLy?.find(
		(item: any) => item?.ma === current?.ma,
	)?.maFormTiepNhan;
	const dataFormTiepNhan = dataQuyTrinh?.quyTrinh?.danhSachFormTiepNhan?.find(
		(item: any) => item?.ma === maFormTiepNhan,
	)?.cauHinhLoaiHinh;
	const currentBoPhanXuLy = dataQuyTrinh?.quyTrinh?.danhSachBoPhanXuLy?.find(
		(item: { ma: string }) => item?.ma === current?.maBoPhanXuLy,
	);

	const onChange = (val: number) => {
		setCurrentStep(val);
	};

	const handleCheckRule = async () => {
		try {
			setLoadingValidate(true);
			const res = await checkRuleXuLyDon(currentBoPhanXuLy);
			if (res) {
				setRulesXuLy(res?.data?.data);
			}
		} catch (e) {
			console.log(e);
		} finally {
			setLoadingValidate(false);
		}
	};

	const handleSubmitDieuPhoi = async (values: any) => {
		try {
			setLoadingDieuPhoi(true);
			const payload = {
				maBuoc: current?.ma,
				maBoPhanXuLy: values?.maBoPhanXuLy,
			};
			const res = await chuyenVienDieuPhoiDon(dataQuyTrinh?._id, payload);
			if (res) {
				message.success(intl.formatMessage({ id: 'quytrinhdong.dieuphoithanhcong' }));
				setVisibleDieuPhoi(false);
				setVisibleFormModel(false);
				// eslint-disable-next-line @typescript-eslint/no-unused-expressions
				getData && getData();
			}
		} catch (e) {
			console.log(e);
		} finally {
			setLoadingDieuPhoi(false);
		}
	};
	const handleSubmitDon = async (values: any) => {
		try {
			setLoadingDuyet(true);
			const val = { ...values };
			delete val.ghiChu;
			delete val.maVanBan;
			const valuesFinal: any = {};
			const valuesForm = { ...val };
			Object.keys(valuesForm).map((item) => {
				const cauHinh = dataFormTiepNhan?.find((ele: { ma: string }) => ele.ma === item);
				const isDanhMuc = cauHinh?.kieuDuLieu === EKieuDuLieu.DANHMUC;
				const isDate = cauHinh?.kieuDuLieu === EKieuDuLieu.DATE;
				const isMonth = cauHinh?.kieuDuLieu === EKieuDuLieu.MONTH;

				valuesFinal[item?.includes('table||') ? item.replace('table||', '') : item] = {
					value: item?.includes('table||')
						? recordQuyTrinhForm?.thongTinKhaiBao?.[item.replace('table||', '')]
						: valuesForm[item],
					info: isDanhMuc
						? danhSachDanhMuc
								?.find((ele: any) => ele.maDanhMuc === cauHinh.maDanhMuc)
								?.danhSachGiaTri?.find((ele: any) => ele.value === valuesForm[item])?.info
						: undefined,
				};

				if (isDate || isMonth) {
					valuesFinal[`${item}Date`] = { value: dayjs(valuesForm[item]).format(isDate ? 'DD/MM/YYYY' : 'MM/YYYY') };
				}
			});

			const payload = {
				maBuoc: current?.ma,
				trangThaiTiepNhan: currentTypeDuyet,
				ghiChu: values?.ghiChu ?? '',
				maVanBan: values?.maVanBan ?? '',
				thongTinTiepNhan: { ...valuesFinal },
				// maBoPhanXuLyBuocSau: 'string',
			};

			const res = await chuyenVienTiepNhanDuyet(dataQuyTrinh?._id, payload);
			if (res) {
				message.success(intl.formatMessage({ id: 'quytrinhdong.xulythanhcong' }));
				setVisibleDuyet(false);
				setVisibleFormModel(false);
				// eslint-disable-next-line @typescript-eslint/no-unused-expressions
				getData && getData();
				setRecordQuyTrinhForm(undefined);
			}
		} catch (e) {
			console.log(e);
		} finally {
			setLoadingDuyet(false);
		}
	};
	const renderDescription = (value: any, tienDo?: ETienDoQuyTrinh, isBuocNgoaiHeThong?: boolean) => {
		if (isBuocNgoaiHeThong) {
			return (
				<div>
					{tienDo && (
						<div style={{ marginBottom: 8 }}>
							<Tag color={MapColorTienDoQuyTrinh[tienDo]}>{tienDo}</Tag>
						</div>
					)}
				</div>
			);
		}
		if (value) {
			return (
				<>
					<div style={{ marginBottom: 8 }}>
						<Tag color={MapColorTrangThaiTiepNhanDon?.[value?.trangThaiTiepNhan as TrangThaiTiepNhanDon] ?? 'yellow'}>
							{value?.trangThaiTiepNhan}
						</Tag>
					</div>
					{/* <div style={{ marginBottom: 8 }}>
						<Tag color={value?.coKhaiBao ? '#1fba36' : '#ffca2c'}>
							{value?.coKhaiBao ? 'Đã thực hiện' : 'Chưa thực hiện'}
						</Tag>
					</div> */}
					{tienDo && (
						<div style={{ marginBottom: 8 }}>
							<Tag color={MapColorTienDoQuyTrinh[tienDo]}>{tienDo}</Tag>
						</div>
					)}
				</>
			);
		} else {
			return (
				<>
					<div style={{ marginBottom: 8 }}>
						<Tag color={'gray'}>{intl.formatMessage({ id: 'quytrinhdong.chuadenbuocnay' })} </Tag>
					</div>
					{tienDo && (
						<div style={{ marginBottom: 8 }}>
							<Tag color={MapColorTienDoQuyTrinh[tienDo]}>{tienDo}</Tag>
						</div>
					)}
				</>
			);
		}

		// }
	};
	useEffect(() => {
		if (dataQuyTrinh && type === 'dieu_phoi') {
			const currentBuocXuLy = dataQuyTrinh?.quyTrinh?.danhSachBuocXuLy?.find(
				(item: { ma: any }) => item?.ma === current?.ma,
			);
			if (currentBuocXuLy) {
				const arr: KhaiBaoQuyTrinh.IDonViXuLy[] = [];
				dataQuyTrinh?.quyTrinh?.danhSachBoPhanXuLy?.map((val: KhaiBaoQuyTrinh.IDonViXuLy) => {
					if (currentBuocXuLy?.danhSachMaBoPhanXuLy?.includes(val?.ma)) {
						arr.push(val);
					}
				});
				setDanhSachDonViXuLy(arr);
			}
		}
		setCurrentStep(dataQuyTrinh?.danhSachBuocXuLy?.length - 1);
	}, [dataQuyTrinh]);
	useEffect(() => {
		if (current) {
			const arr = dataQuyTrinh?.quyTrinh?.danhSachFormKhaiBao;
			const obj = arr?.find((item: { ma: any }) => item?.ma === current?.maFormKhaiBao);
			setCurrentFormKhaiBao(obj);
			if (current?.trangThaiTiepNhan === TrangThaiTiepNhanDon.CHINH_SUA_LAI) {
				const dataFormKhaiBao = dataQuyTrinh?.danhSachKhaiBao?.find((ele) => ele.ma === current.maFormKhaiBao);
				const valuesFormKhaiBao: any = {};
				Object.keys(dataFormKhaiBao?.thongTinKhaiBao).map((key) => {
					valuesFormKhaiBao[key] = dataFormKhaiBao?.thongTinKhaiBao[key]?.value;
				});
				setRecordQuyTrinhForm({ ...dataFormKhaiBao, thongTinKhaiBao: valuesFormKhaiBao });
				setRecordFormKhaiBao(valuesFormKhaiBao);
				setEditFormKhaiBao(true);
			}
			if (currentBoPhanXuLy) handleCheckRule();
		}
	}, [current]);

	const cauHinhForm: QuyTrinh.IMauDon = currentFormKhaiBao;
	const dataForm = dataQuyTrinh?.danhSachKhaiBao?.find((ele) => ele.ma === current.maFormKhaiBao);

	return (
		<>
			<Card title={<div>{dataQuyTrinh?.quyTrinh?.ten}</div>} bordered={false}>
				<Spin spinning={type ? false : loadingForm}>
					{!type && (
						<Button
							style={{ marginBottom: 16 }}
							icon={<LeftOutlined />}
							type={'link'}
							onClick={() => {
								history.push('/quan-ly-khoa-hoc/khai-bao-quy-trinh');
							}}
						>
							{intl.formatMessage({ id: 'quytrinhdong.quaylai' })}
						</Button>
					)}

					<Row gutter={[16, 16]}>
						<Col xs={24} sm={24} md={6} lg={6} xl={6}>
							<Steps size='small' direction={'vertical'} current={currentStep} onChange={onChange}>
								{dataQuyTrinh?.quyTrinh?.danhSachBuocXuLy?.map((value) => {
									const cauHinhThoiGianDot = dotCurrent?.danhSachCauHinhThoiGianDot?.find(
										(item: { maBuoc: string }) => item.maBuoc === value.ma,
									);

									let tienDo;
									const coKhaiBao = dataQuyTrinh?.danhSachBuocXuLy?.find((item) => item?.ma === value?.ma)?.coKhaiBao;

									if (cauHinhThoiGianDot && dayjs().isAfter(dayjs(cauHinhThoiGianDot.thoiGianKetThuc)) && !coKhaiBao) {
										tienDo = ETienDoQuyTrinh.QUA_HAN;
									} else if (
										cauHinhThoiGianDot &&
										dayjs(cauHinhThoiGianDot.thoiGianBatDau).isBefore(dayjs()) &&
										dayjs().isBefore(cauHinhThoiGianDot.thoiGianKetThuc)
									) {
										tienDo = ETienDoQuyTrinh.DANG_DIEN_RA;
									} else if (
										cauHinhThoiGianDot &&
										dayjs().isBefore(dayjs(cauHinhThoiGianDot.thoiGianBatDau)) &&
										dayjs(cauHinhThoiGianDot.thoiGianBatDau).diff(dayjs(), 'days') === 7
									) {
										tienDo = ETienDoQuyTrinh.SAP_TOI;
									} else if (cauHinhThoiGianDot && dayjs().isAfter(dayjs(cauHinhThoiGianDot.thoiGianKetThuc))) {
										tienDo = ETienDoQuyTrinh.DA_DIEN_RA;
									}

									return (
										<Step
											key={value.ten}
											description={renderDescription(
												dataQuyTrinh?.danhSachBuocXuLy?.find((item) => item?.ma === value?.ma),
												tienDo,
												cauHinhThoiGianDot?.tuDongChuyenBuocKhiHetHan,
											)}
											disabled={dataQuyTrinh?.danhSachBuocXuLy?.find((item) => item?.ma === value?.ma) === undefined}
											title={
												<div>
													{value.ten}{' '}
													{cauHinhThoiGianDot && (
														<b>
															({dayjs(cauHinhThoiGianDot?.thoiGianBatDau).format('DD/MM/YYYY')} -{' '}
															{dayjs(cauHinhThoiGianDot?.thoiGianKetThuc).format('DD/MM/YYYY')})
														</b>
													)}
												</div>
											}
											onClick={() => {
												const obj = dataQuyTrinh?.danhSachBuocXuLy?.find((item) => item?.ma === value?.ma);
												if (obj) {
													setCurrent(obj);
												}
												// setCurrent(value);
											}}
										/>
									);
								})}
							</Steps>
						</Col>

						<Col xs={24} sm={24} md={18} lg={18} xl={18}>
							<ThongTinTiepNhan
								isBuocNgoaiHeThong={cauHinhThoiGianDotBuocHienTai?.tuDongChuyenBuocKhiHetHan}
								data={current as KhaiBaoQuyTrinh.IBuocXuLy}
								modelName={modalName}
							/>
							<Collapse ghost defaultActiveKey={['viewkhaibao']}>
								<Collapse.Panel
									key={'viewkhaibao'}
									header={<b>{dataQuyTrinh?.danhSachKhaiBao?.find((ele) => ele.ma === current.maFormKhaiBao)?.ten}</b>}
								>
									<Row gutter={[0, 10]}>
										{cauHinhForm?.cauHinhLoaiHinh.map((item) => {
											if (
												!item?.truongThongTinLienQuan ||
												(item?.truongThongTinLienQuan &&
													(dataForm?.thongTinKhaiBao?.[item?.truongThongTinLienQuan]?.value === item?.giaTriLienQuan ||
														(item.giaTriLienQuan.includes &&
															item?.giaTriLienQuan?.includes(
																dataForm?.thongTinKhaiBao?.[item?.truongThongTinLienQuan]?.value,
															))))
											) {
												const isTable =
													item.kieuDuLieu === EKieuDuLieu.TABLE || item.kieuDuLieu === EKieuDuLieu.DANHSACH;
												const isHtml =
													item.kieuDuLieu === EKieuDuLieu.TEXT && item.textDisplay === ETextDisplay.TEXT_EDITOR;
												const isDoanVanBan = item.kieuDuLieu === EKieuDuLieu.DOAN_VAN_BAN;

												return (
													<Col key={item.ma} xs={24} sm={24} md={item.colspan || 24} lg={item.colspan || 24}>
														<div
															style={{
																display: 'flex',
																flexDirection: isHtml || isTable ? 'column' : 'row',
															}}
														>
															{!isDoanVanBan && (
																<div style={{ marginRight: 4 }}>
																	<b>{item.ten}: </b>
																</div>
															)}
															<div>
																{isDoanVanBan ? (
																	<div>
																		{item.customDefaultValue ? (
																			<div dangerouslySetInnerHTML={{ __html: item.customDefaultValue }} />
																		) : (
																			<div>{item.ten}</div>
																		)}
																	</div>
																) : (
																	<ViewRender
																		cauHinh={item}
																		recordSanPham={{
																			thongTinKhaiBao: dataForm?.thongTinKhaiBao,
																		}}
																	/>
																)}
															</div>
														</div>
													</Col>
												);
											} else return null;
										})}
									</Row>
								</Collapse.Panel>
							</Collapse>
						</Col>
						{type === 'tiep_nhan' && (
							<Col xs={24} sm={24} md={24} lg={24} xl={24}>
								<div style={{ display: 'flex', justifyContent: 'center' }}>
									{rulesXuLy &&
										((current.danhSachThanhVienXuLy.length &&
											current?.danhSachThanhVienXuLy?.find((item) => item.ssoId === initialState?.currentUser?.ssoId)
												?.ssoId) ||
											!current.danhSachThanhVienXuLy.length) && (
											<>
												<Button
													disabled={
														current?.trangThaiTiepNhan !== TrangThaiTiepNhanDon.CHUA_CO &&
														current?.trangThaiTiepNhan !== TrangThaiTiepNhanDon.CHINH_SUA_LAI &&
														current?.trangThaiTiepNhan !== TrangThaiTiepNhanDon.DA_CHINH_SUA_LAI
													}
													style={{ marginRight: 8 }}
													type={'primary'}
													icon={<CheckOutlined />}
													onClick={() => {
														setCurrentTypeDuyet(TrangThaiTiepNhanDon.DUYET);
														setVisibleDuyet(true);
													}}
												>
													{current.ten}
												</Button>
												<Button
													disabled={
														current?.trangThaiTiepNhan !== TrangThaiTiepNhanDon.CHUA_CO &&
														current?.trangThaiTiepNhan !== TrangThaiTiepNhanDon.CHINH_SUA_LAI &&
														current?.trangThaiTiepNhan !== TrangThaiTiepNhanDon.DA_CHINH_SUA_LAI
													}
													style={{ marginRight: 8 }}
													icon={<UndoOutlined />}
													onClick={() => {
														setCurrentTypeDuyet(TrangThaiTiepNhanDon.CHINH_SUA_LAI);
														setVisibleDuyet(true);
													}}
												>
													{intl.formatMessage({ id: 'quytrinhdong.yeucauchinhsua' })}
												</Button>
												<Button
													disabled={
														current?.trangThaiTiepNhan !== TrangThaiTiepNhanDon.CHUA_CO &&
														current?.trangThaiTiepNhan !== TrangThaiTiepNhanDon.CHINH_SUA_LAI &&
														current?.trangThaiTiepNhan !== TrangThaiTiepNhanDon.DA_CHINH_SUA_LAI
													}
													style={{ marginRight: 8 }}
													danger
													type='primary'
													icon={<CloseOutlined />}
													onClick={() => {
														setCurrentTypeDuyet(TrangThaiTiepNhanDon.KHONG_DUYET);
														setVisibleDuyet(true);
													}}
												>
													{intl.formatMessage({ id: 'quytrinhdong.khongduyet' })}
												</Button>
											</>
										)}

									<Button
										danger
										// type={'primary'}
										icon={<CloseOutlined />}
										onClick={() => {
											setVisibleForm(false);
										}}
									>
										{intl.formatMessage({ id: 'global.button.dong' })}
									</Button>
								</div>
							</Col>
						)}
						{type === 'dieu_phoi' && (
							<Col xs={24} sm={24} md={24} lg={24} xl={24}>
								<div style={{ display: 'flex', justifyContent: 'center' }}>
									<Button
										disabled={
											(current?.trangThaiTiepNhan !== TrangThaiTiepNhanDon.CHUA_CO &&
												current?.trangThaiTiepNhan !== TrangThaiTiepNhanDon.CHINH_SUA_LAI) ||
											current?.maBoPhanXuLy
												? true
												: false
										}
										style={{ marginRight: 8 }}
										type={'primary'}
										icon={<CheckOutlined />}
										onClick={() => {
											setVisibleDieuPhoi(true);
										}}
									>
										{intl.formatMessage({ id: 'quytrinhdong.dieuphoi' })}
									</Button>
									<Button
										// danger
										// type={'primary'}
										onClick={() => {
											setVisibleForm(false);
										}}
										icon={<CloseOutlined />}
									>
										{intl.formatMessage({ id: 'global.button.dong' })}
									</Button>
								</div>
							</Col>
						)}
					</Row>
				</Spin>
				{FormModal && (
					<Modal
						title={intl.formatMessage({ id: 'quytrinhdong.khaibao' })}
						open={visibleFormKhaiBaoQuyTrinh}
						onCancel={() => setVisibleFormKhaiBaoQuyTrinh(false)}
						width={1200}
						footer={null}
						destroyOnClose
					>
						<FormModal {...formProps} />
					</Modal>
				)}
				<Modal
					width={700}
					zIndex={100}
					title={
						<div style={{ display: 'flex', justifyContent: 'space-between' }}>
							<div>{intl.formatMessage({ id: 'quytrinhdong.xulydon' })}</div>
							<Button
								loading={loading}
								onClick={async () => {
									await getAllModel(true, undefined, { ssoId: dataQuyTrinh?.nguoiKhaiBao?.ssoId });
									setVisibleModalSinhVien(true);
								}}
								type='link'
							>
								{intl.formatMessage({ id: 'quytrinhdong.xemthongtinsinhvien' })}
							</Button>
						</div>
					}
					open={visibleDuyet}
					onCancel={() => {
						setVisibleDuyet(false);
					}}
					destroyOnClose
					footer={null}
				>
					<Spin spinning={loadngDuyet}>
						<Form
							form={form}
							onFinish={handleSubmitDon}
							layout={'vertical'}
							onValuesChange={(changedValues, values) => {
								setFormValues(values);
							}}
						>
							{type === 'tiep_nhan' && currentTypeDuyet === TrangThaiTiepNhanDon.DUYET && (
								<Row gutter={[12, 0]}>
									{dataFormTiepNhan?.map((item) => (
										<FormRender form={form} formValues={formValues} key={item.ma} cauHinh={item} />
									))}
								</Row>
							)}

							<Form.Item
								label={intl.formatMessage({ id: 'quytrinhdong.ghichu' })}
								name={'ghiChu'}
								rules={currentTypeDuyet !== TrangThaiTiepNhanDon.DUYET ? [...rules.required] : []}
							>
								<TextArea rows={4} placeholder={intl.formatMessage({ id: 'quytrinhdong.nhapghichu' })} />
							</Form.Item>
							{currentTypeDuyet === TrangThaiTiepNhanDon.DUYET && (
								<Form.Item
									label={intl.formatMessage({ id: 'quytrinhdong.vanbandinhkem' })}
									name={'maVanBan'}
									rules={currentTypeDuyet !== TrangThaiTiepNhanDon.DUYET ? [...rules.required] : []}
								>
									<SelectVanBan dataState={'ma'} hasCreate />
								</Form.Item>
							)}
							<Form.Item>
								<div style={{ display: 'flex', justifyContent: 'center' }}>
									<Button style={{ marginRight: 8 }} type={'primary'} htmlType={'submit'}>
										{intl.formatMessage({ id: 'quytrinhdong.xacnhan' })}
									</Button>
									<Button
										onClick={() => {
											setVisibleDuyet(false);
										}}
									>
										{intl.formatMessage({ id: 'global.button.dong' })}
									</Button>
								</div>
							</Form.Item>
						</Form>
					</Spin>
				</Modal>
				<Modal
					title={intl.formatMessage({ id: 'quytrinhdong.dieuphoi' })}
					open={visibleDieuPhoi}
					onCancel={() => {
						setVisibleDieuPhoi(false);
					}}
					destroyOnClose
					footer={null}
				>
					<Spin spinning={loadingDieuPhoi}>
						<Form onFinish={handleSubmitDieuPhoi} layout={'vertical'}>
							<Form.Item
								label={intl.formatMessage({ id: 'quytrinhdong.bophanxuly' })}
								name={'maBoPhanXuLy'}
								rules={[...rules.required]}
							>
								<Select
									style={{ width: '100%' }}
									placeholder={intl.formatMessage({ id: 'quytrinhdong.chonbophanxuly' })}
									onChange={() => {}}
									options={danhSachDonViXuLy?.map((val) => {
										return {
											value: val?.ma,
											label: val?.ten,
										};
									})}
								/>
							</Form.Item>
							<Form.Item>
								<div style={{ display: 'flex', justifyContent: 'center' }}>
									<Button style={{ marginRight: 8 }} type={'primary'} htmlType={'submit'}>
										{intl.formatMessage({ id: 'quytrinhdong.xacnhan' })}
									</Button>
									<Button
										onClick={() => {
											setVisibleDieuPhoi(false);
										}}
									>
										{intl.formatMessage({ id: 'global.button.dong' })}
									</Button>
								</div>
							</Form.Item>
						</Form>
					</Spin>
				</Modal>
				<Modal
					footer={
						<Button
							type='primary'
							onClick={() => {
								setVisibleViewDetailDot(false);
							}}
						>
							OK
						</Button>
					}
					style={{ padding: 0 }}
					open={visibleViewDetailDot}
					onCancel={() => setVisibleViewDetailDot(false)}
				>
					{dotCurrent && dataQuyTrinh.quyTrinh && <ViewDot recDot={dotCurrent} recQuyTrinh={dataQuyTrinh.quyTrinh} />}
				</Modal>
			</Card>
		</>
	);
};
export default View;
