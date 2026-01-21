import ButtonExtend from '@/components/Table/ButtonExtend';
import TinyEditor from '@/components/TinyEditor';
import UploadFile from '@/components/Upload/UploadFile';
import {
	EDoiTuongKinhPhi,
	colorTrangThaiKeHoachHoatDong,
	mapDoiTuongKinhPhi,
	mapTrangThaiKeHoachHoatDong,
	type ETrangThaiKeHoachHoatDong,
} from '@/services/KeHoachNam/constants';
import rules from '@/utils/rules';
import { ArrowLeftOutlined, ArrowRightOutlined } from '@ant-design/icons';
import { Checkbox, Col, Descriptions, Divider, Form, Input, InputNumber, Row, Select, Steps, Tag, message } from 'antd';
import { useWatch } from 'antd/lib/form/Form';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';
import FormItemDonViPhoiHop from '../../KeHoachNam/DonViPhoiHop/FormItem';
import FormItemYeuCauKeHoachNam from '../../KeHoachNam/YeuCauKeHoachNam/FormItemYeuCau';
import FormItemDuToanKinhPhi from '../DuToanKinhPhi/FormItemDuToanKinhPhi';
import FormItemToChucCongViec from '../ToChucCongViec/FormItemCongViec';

const FormKeHoachHoatDong = (props: any) => {
	const intl = useIntl();
	const [form] = Form.useForm();
	const { getData } = props;
	const { record, isView, edit, setVisibleForm, formSubmiting, putKeHoachNamHoatDongModel } =
		useModel('kehoachnam.kehoachhoatdong');
	const { record: recDotKeHoachNam } = useModel('kehoachnam.dotkehoachnam');
	const [currentStep, setCurrentStep] = useState(0);
	const danhSachDuToanKinhPhi = useWatch('danhSachDuToanKinhPhi', form);

	const tongTien = _.sumBy(
		danhSachDuToanKinhPhi,
		(item: any) => (item?.soLuongNguoi ?? 1) * (item?.soLuongNgay ?? 1) * (item?.soLuongKhac ?? 1) * item?.dinhMuc,
	);

	useEffect(() => {
		if (record?._id) {
			const initialValues = record?.keHoachNam?.nguonKinhPhi?.map((item, index) => ({
				maNguonKinhPhi: item?.ma,
				tenNguonKinhPhi: item?.ten,
				kinhPhiPhanBo: record.thongTinPhanBoNguonKinhPhi?.[index]?.kinhPhiPhanBo,
			}));

			form.setFieldsValue({
				danhSachDuToanKinhPhi: record?.danhSachDuToanKinhPhi,
				thongTinPhanBoNguonKinhPhi: initialValues,
				doiTuongChi: record?.doiTuongChi,
			});
		}
	}, [JSON.stringify(record)]);

	const onChangeStep = (step: number) => {
		setCurrentStep(step);
	};

	const onFinish = async (values: any) => {
		if (!values.danhSachDuToanKinhPhi?.length) {
			return message.error(intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.error.danhsachdutru' }));
		}

		const sumKinhPhiPhanBo = values?.thongTinPhanBoNguonKinhPhi?.reduce((acc: number, item: any) => {
			return acc + (item?.kinhPhiPhanBo || 0);
		}, 0);

		if (sumKinhPhiPhanBo !== tongTien) {
			return message.error(intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.error.tongtienphanbo' }));
		}

		const data = {
			thongTinKeHoachNam: {
				keHoachNam: {
					...record?.keHoachNam,
				},
				danhSachYeuCau: record?.keHoachNam?.danhSachYeuCau,
			},
			keHoachNamPhongBan: false,
			keHoachHoatDongNam: {
				...record,
				thongTinPhanBoNguonKinhPhi: values.thongTinPhanBoNguonKinhPhi,
				doiTuongChi: values.doiTuongChi,
			},
			danhSachCongViecCuThe: record?.danhSachCongViecCuThe?.map((item: any, index: number) => ({
				...item,
				soThuTu: index + 1,
			})),
			danhSachDuToanKinhPhi: values.danhSachDuToanKinhPhi?.map((item: any, index: number) => ({
				...item,
				soThuTu: index + 1,
			})),
		};

		if (edit) {
			putKeHoachNamHoatDongModel(record?._id ?? '', data, getData)
				.then(() => {
					setVisibleForm(false);
				})
				.catch((er) => console.log(er));
		}
	};

	return (
		<>
			<Steps
				current={currentStep}
				style={{ marginBottom: 18, paddingTop: 0 }}
				onChange={onChangeStep}
				type='navigation'
			>
				<Steps.Step title={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.buoc1' })} />
				<Steps.Step title={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.buoc2' })} />
				{record?.keHoachNam?.yeuCauNguonKinhPhi ? (
					<Steps.Step title={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.buoc3' })} />
				) : null}
			</Steps>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row hidden={currentStep === 1 || currentStep === 2} gutter={[12, 0]} style={{ marginBottom: 12 }}>
					{record?.lanhDaoDuyet ? (
						<Col span={24} md={24}>
							<Descriptions>
								<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.trangthaikehoach' })}>
									<Tag color={colorTrangThaiKeHoachHoatDong[record?.lanhDaoDuyet as ETrangThaiKeHoachHoatDong]}>
										{mapTrangThaiKeHoachHoatDong[record?.lanhDaoDuyet as ETrangThaiKeHoachHoatDong]}
									</Tag>
								</Descriptions.Item>
							</Descriptions>
						</Col>
					) : null}
					<Col span={24} md={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.nguoilapkehoach' })}>
							<Input value={record?.thongTinNguoiTao?.ten} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.lapkehoachchodonvi' })}>
							<Input value={record?.donViDauMoi?.tenDonVi} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.lanhdaodonviduyet' })}>
							<Input value={record?.thongTinLanhDaoDonViDuyet?.ten} disabled />
						</Form.Item>
					</Col>
					<Divider />
					<Col span={24} md={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.dotkehoachnam' })}>
							<Input value={recDotKeHoachNam?.ten} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.tenhoatdongkehoachnam' })}>
							<Input value={record?.keHoachNam?.noiDung} disabled />
							<small style={{ color: 'red' }}>
								<i>{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.luuyphatsinh' })}</i>
							</small>
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.mahoatdong' })}>
							<Input value={record?.keHoachNam?.maHoatDong} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.linhvucchung' })}>
							<Input value={record?.keHoachNam?.linhVucChung?.ten} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.linhvucchitiet' })}>
							<Input value={record?.keHoachNam?.linhVucChiTiet?.ten} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={6}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.batdau' })}>
							<Input value={record?.keHoachNam?.tuThang} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={6}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.ketthuc' })}>
							<Input value={record?.keHoachNam?.denThang} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.donvIdauMoi' })}>
							<Input value={record?.keHoachNam?.donViDauMoi?.tenDonVi} disabled />
						</Form.Item>
					</Col>

					<Col span={24}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.donviphoihop' })}>
							<FormItemDonViPhoiHop data={record?.keHoachNam?.donViPhoiHop ?? []} />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.donvikhac' })}>
							<Input value={record?.keHoachNam?.donViPhoiHopKhac} disabled />
						</Form.Item>
					</Col>

					<Col span={24} md={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.dinhkem' })}>
							<UploadFile value={record?.keHoachNam?.url} disabled />
						</Form.Item>
					</Col>

					<Col span={24}>
						<Form.Item>
							<Checkbox checked={record?.keHoachNam?.yeuCauNguonKinhPhi} disabled>
								{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.yeucaunguonkinhphi' })}
							</Checkbox>
						</Form.Item>
					</Col>

					{record?.keHoachNam?.yeuCauNguonKinhPhi ? (
						<>
							<Col span={24} md={12}>
								<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.kinhphidukien' })}>
									<InputNumber
										formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
										style={{ width: '100%' }}
										placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.placeholder.khongcothongtin' })}
										disabled
										addonAfter='VNĐ'
										value={record?.keHoachNam?.kinhPhiDuKien}
									/>
								</Form.Item>
							</Col>
							<Col span={24} md={12}>
								<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.nguonkinhphi' })}>
									<Input
										value={record?.keHoachNam?.nguonKinhPhi?.map((item) => item?.ten).join(', ')}
										disabled
										placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.placeholder.khongcothongtin' })}
									/>
								</Form.Item>
							</Col>
						</>
					) : null}

					<Col xs={24} md={24}>
						<FormItemYeuCauKeHoachNam data={record?.keHoachNam?.danhSachYeuCau ?? []} />
					</Col>
				</Row>

				<Row hidden={currentStep === 0 || currentStep === 2} gutter={[12, 0]} style={{ marginBottom: 12 }}>
					{record?.lanhDaoDuyet ? (
						<Col span={24} md={24}>
							<Descriptions>
								<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.trangthaikehoach' })}>
									<Tag color={colorTrangThaiKeHoachHoatDong[record?.lanhDaoDuyet as ETrangThaiKeHoachHoatDong]}>
										{mapTrangThaiKeHoachHoatDong[record?.lanhDaoDuyet as ETrangThaiKeHoachHoatDong]}
									</Tag>
								</Descriptions.Item>
							</Descriptions>
						</Col>
					) : null}
					<Col span={24} md={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.sokehoach' })}>
							<Input value={record?.soKeHoachHoatDong} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.tenhoatdongthucte' })}>
							<Input value={record?.ten} disabled />
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.mucdichyeucau' })}>
							<TinyEditor value={record?.mucTieuYeuCau} disabled height={300} hideMenubar miniToolbar />
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.noidungthanhphan' })}>
							<TinyEditor value={record?.thoiGianDiaDiemThanhPhan} disabled height={300} hideMenubar miniToolbar />
						</Form.Item>
					</Col>
					<Col span={24}>
						<div className='ant-form-item-label' style={{ padding: 0 }}>
							<label>{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.tochucthuchien' })}</label> <br />
							<label className='ant-form-item'>
								{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.phancongnhiemvu' })}
							</label>
						</div>
						<Form.Item>
							<TinyEditor value={record?.phanCongNhiemVu} disabled height={300} hideMenubar miniToolbar />
						</Form.Item>
					</Col>
					<Col span={24}>
						<FormItemToChucCongViec disabled={isView || edit} getData={getData} />
					</Col>

					<Col span={24}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.tepdinhkem' })}>
							<UploadFile value={record?.tepDinhKem} disabled />
						</Form.Item>
					</Col>
				</Row>

				<Row gutter={[12, 0]} hidden={currentStep === 0 || currentStep === 1}>
					{record?.phongTaiChinhDuyet ? (
						<Col xs={24} md={24}>
							<Descriptions>
								<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.trangthaidutoan' })}>
									<Tag color={colorTrangThaiKeHoachHoatDong[record?.phongTaiChinhDuyet as ETrangThaiKeHoachHoatDong]}>
										{mapTrangThaiKeHoachHoatDong[record?.phongTaiChinhDuyet as ETrangThaiKeHoachHoatDong]}
									</Tag>
								</Descriptions.Item>
							</Descriptions>
						</Col>
					) : null}
					<Col span={24}>
						<Form.Item name='danhSachDuToanKinhPhi'>
							<FormItemDuToanKinhPhi disabled={isView} />
						</Form.Item>
					</Col>

					<Col xs={24} md={12}>
						<Form.Item
							label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.doituongchi' })}
							name='doiTuongChi'
							rules={[...rules.required]}
						>
							<Select
								disabled={isView}
								placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.nhapdoituong' })}
								options={Object.values(EDoiTuongKinhPhi).map((item) => ({
									label: mapDoiTuongKinhPhi[item],
									value: item,
								}))}
							/>
						</Form.Item>
					</Col>

					<Col span={24}>
						<div className='fw500'>{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.phanbonguonkinhphi' })}</div>
						<Row gutter={[12, 0]}>
							{record?.keHoachNam?.nguonKinhPhi?.map((item, index) => (
								<>
									<Col xs={24} md={12}>
										<Form.Item name={['thongTinPhanBoNguonKinhPhi', index, 'kinhPhiPhanBo']} label={item?.ten}>
											<InputNumber
												formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
												min={0}
												style={{ width: '100%' }}
												placeholder={intl.formatMessage(
													{ id: 'thongtinchi.kehoachhoatdong.nhapdutoan' },
													{ ten: item?.ten },
												)}
												disabled={isView}
											/>
										</Form.Item>
										<Form.Item
											initialValue={item?.ma}
											name={['thongTinPhanBoNguonKinhPhi', index, 'maNguonKinhPhi']}
											hidden
										/>
										<Form.Item
											initialValue={item?.ten}
											name={['thongTinPhanBoNguonKinhPhi', index, 'tenNguonKinhPhi']}
											hidden
										/>
									</Col>
								</>
							))}
						</Row>
					</Col>
				</Row>

				<Row gutter={12} style={{ marginTop: 18 }}>
					<Col span={12} style={{ textAlign: 'right' }}>
						{currentStep > 0 ? (
							<ButtonExtend icon={<ArrowLeftOutlined />} onClick={() => setCurrentStep((step) => step - 1)}>
								{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.quaylai' })}
							</ButtonExtend>
						) : (
							<ButtonExtend onClick={() => setVisibleForm(false)}>
								{intl.formatMessage({ id: 'global.button.huy' })}
							</ButtonExtend>
						)}
					</Col>
					<Col span={12} style={{ textAlign: 'left' }}>
						{(record?.keHoachNam?.yeuCauNguonKinhPhi && currentStep < 2) ||
						(!record?.keHoachNam?.yeuCauNguonKinhPhi && currentStep < 1) ? (
							<ButtonExtend
								icon={<ArrowRightOutlined />}
								onClick={() => setCurrentStep((step) => step + 1)}
								type='primary'
							>
								{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.tieptheo' })}
							</ButtonExtend>
						) : (
							<>
								<ButtonExtend style={{ marginRight: 12 }} onClick={() => setVisibleForm(false)}>
									{intl.formatMessage({ id: 'global.button.huy' })}
								</ButtonExtend>
								{!isView ? (
									<>
										<ButtonExtend loading={formSubmiting} htmlType='submit' type='primary' style={{ marginRight: 12 }}>
											{intl.formatMessage({ id: 'global.button.luulai' })}
										</ButtonExtend>
									</>
								) : null}
							</>
						)}
					</Col>
				</Row>
			</Form>
		</>
	);
};

export default FormKeHoachHoatDong;
