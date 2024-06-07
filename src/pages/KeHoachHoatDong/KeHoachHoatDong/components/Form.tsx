import ButtonExtend from '@/components/Table/ButtonExtend';
import TinyEditor from '@/components/TinyEditor';
import FormItemUrlOrUpload from '@/components/Upload/FormItemUrlOrUpload';
import useCheckAccess from '@/hooks/useCheckAccess';
import {
	EDoiTuongKinhPhi,
	ETrangThaiDieuPhoiPhongTaiChinh,
	colorTrangThaiKeHoachHoatDong,
	mapDoiTuongKinhPhi,
	mapTrangThaiKeHoachHoatDong,
	type ETrangThaiKeHoachHoatDong,
} from '@/services/KeHoachNam/constants';
import rules from '@/utils/rules';
import { ArrowLeftOutlined, ArrowRightOutlined } from '@ant-design/icons';
import {
	Checkbox,
	Col,
	Descriptions,
	Divider,
	Form,
	Input,
	InputNumber,
	Popconfirm,
	Row,
	Select,
	Steps,
	Tag,
	message,
} from 'antd';
import { useWatch } from 'antd/lib/form/Form';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import FormItemYeuCauKeHoachNam from '../../KeHoachNam/YeuCauKeHoachNam/FormItemYeuCau';
import FormItemDuToanKinhPhi from '../DuToanKinhPhi/FormItemDuToanKinhPhi';
import FormItemToChucCongViec from '../ToChucCongViec/FormItemCongViec';

const FormKeHoachHoatDong = (props: any) => {
	const [form] = Form.useForm();
	const { getData } = props;
	const { record, isView, edit, setVisibleForm, formSubmiting, putKeHoachNamHoatDongModel, xacNhanXuLyKHHĐModel } =
		useModel('kehoachnam.kehoachhoatdong');
	const { record: recDotKeHoachNam } = useModel('kehoachnam.dotkehoachnam');
	const [currentStep, setCurrentStep] = useState(0);
	const isTruongPhoPhong = useCheckAccess('tai-chinh|ke-hoach-hoat-dong|phan-chuyen-vien');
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
			return message.error('Không được để trống danh sách dự trù kinh phí');
		}

		const sumKinhPhiPhanBo = values?.thongTinPhanBoNguonKinhPhi?.reduce((acc: number, item: any) => {
			return acc + (item?.kinhPhiPhanBo || 0);
		}, 0);

		if (sumKinhPhiPhanBo !== tongTien) {
			return message.error('Tổng số tiền phân bổ phải bằng tổng tiền dự toán kinh phí.');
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
				<Steps.Step title='Thông tin kế hoạch chuyên môn' />
				<Steps.Step title='Chi tiết kế hoạch' />
				{record?.keHoachNam?.maNguonKinhPhi?.length ? <Steps.Step title='Dự toán kinh phí' /> : null}
			</Steps>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row hidden={currentStep === 1 || currentStep === 2} gutter={[12, 0]} style={{ marginBottom: 12 }}>
					{record?.lanhDaoDuyet ? (
						<Col span={24} md={24}>
							<Descriptions>
								<Descriptions.Item label='Trạng thái kế hoạch hoạt động'>
									<Tag color={colorTrangThaiKeHoachHoatDong[record?.lanhDaoDuyet as ETrangThaiKeHoachHoatDong]}>
										{mapTrangThaiKeHoachHoatDong[record?.lanhDaoDuyet as ETrangThaiKeHoachHoatDong]}
									</Tag>
								</Descriptions.Item>
							</Descriptions>
						</Col>
					) : null}
					<Col span={24} md={12}>
						<Form.Item label='Người lập kế hoạch'>
							<Input value={record?.thongTinNguoiTao?.ten} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Lập kế hoạch cho đơn vị'>
							<Input value={record?.donViDauMoi?.tenDonVi} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Lãnh đạo đơn vị duyệt'>
							<Input value={record?.thongTinLanhDaoDonViDuyet?.ten} disabled />
						</Form.Item>
					</Col>
					<Divider />
					<Col span={24} md={12}>
						<Form.Item label='Đợt kế hoạch năm'>
							<Input value={recDotKeHoachNam?.ten} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Tên hoạt động theo Kế hoạch năm'>
							<Input value={record?.keHoachNam?.noiDung} disabled />
							<small style={{ color: 'red' }}>
								<i>(Lưu ý: Khi KHHĐ phát sinh mới nhập chữ)</i>
							</small>
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Mã hoạt động'>
							<Input value={record?.keHoachNam?.maHoatDong} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Lĩnh vực chung'>
							<Input value={record?.keHoachNam?.linhVucChung?.ten} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Lĩnh vực chi tiết'>
							<Input value={record?.keHoachNam?.linhVucChiTiet?.ten} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={6}>
						<Form.Item label='Bắt đầu'>
							<Input value={record?.keHoachNam?.tuThang} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={6}>
						<Form.Item label='Kết thúc'>
							<Input value={record?.keHoachNam?.denThang} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Đơn vị đầu mối'>
							<Input value={record?.keHoachNam?.donViDauMoi?.tenDonVi} disabled />
						</Form.Item>
					</Col>

					<Col span={24}>
						<Form.Item label='Đơn vị phối hợp'>
							<Input value={record?.keHoachNam?.donViPhoiHop?.map((item) => item?.tenDonVi).join(', ')} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Đơn vị khác'>
							<Input value={record?.keHoachNam?.donViPhoiHopKhac} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Nguồn kinh phí'>
							<Input value={record?.keHoachNam?.nguonKinhPhi?.map((item) => item?.ten)} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<FormItemUrlOrUpload disabled={isView} form={form} initValue={record?.keHoachNam?.url} />
					</Col>
					<Col span={24} md={12}>
						<Form.Item valuePropName='checked'>
							<Checkbox value={record?.keHoachNam?.phongKeToanDuyet} disabled={isView}>
								Phòng kế toán duyệt
							</Checkbox>
						</Form.Item>
					</Col>

					<Col xs={24} md={24}>
						<FormItemYeuCauKeHoachNam disabled={true} />
					</Col>
				</Row>

				<Row hidden={currentStep === 0 || currentStep === 2} gutter={[12, 0]} style={{ marginBottom: 12 }}>
					{record?.lanhDaoDuyet ? (
						<Col span={24} md={24}>
							<Descriptions>
								<Descriptions.Item label='Trạng thái kế hoạch hoạt động'>
									<Tag color={colorTrangThaiKeHoachHoatDong[record?.lanhDaoDuyet as ETrangThaiKeHoachHoatDong]}>
										{mapTrangThaiKeHoachHoatDong[record?.lanhDaoDuyet as ETrangThaiKeHoachHoatDong]}
									</Tag>
								</Descriptions.Item>
							</Descriptions>
						</Col>
					) : null}
					<Col span={24} md={12}>
						<Form.Item label='Số kế hoạch'>
							<Input value={record?.soKeHoachHoatDong} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Tên hoạt động thực tế'>
							<Input value={record?.ten} disabled />
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item label='Mục đích yêu cầu'>
							<TinyEditor value={record?.mucTieuYeuCau} disabled height={300} hideMenubar miniToolbar />
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item label='Thời gian, địa điểm, thành phần'>
							<TinyEditor value={record?.thoiGianDiaDiemThanhPhan} disabled height={300} hideMenubar miniToolbar />
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item label='Phân công nghiệm vụ'>
							<TinyEditor value={record?.phanCongNhiemVu} disabled height={300} hideMenubar miniToolbar />
						</Form.Item>
					</Col>
					<Col span={24}>
						<FormItemToChucCongViec disabled={isView || edit} getData={getData} />
					</Col>
				</Row>

				<Row gutter={[12, 0]} hidden={currentStep === 0 || currentStep === 1}>
					{record?.phongTaiChinhDuyet ? (
						<Col xs={24} md={24}>
							<Descriptions>
								<Descriptions.Item label='Trạng thái dự toán kinh phí'>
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
						<Form.Item label='Đối tượng chi' name='doiTuongChi' rules={[...rules.required]}>
							<Select
								disabled={isView}
								placeholder='Chọn đối tượng'
								options={Object.values(EDoiTuongKinhPhi).map((item) => ({
									label: mapDoiTuongKinhPhi[item],
									value: item,
								}))}
							/>
						</Form.Item>
					</Col>

					<Col span={24}>
						<div className='fw500'>Phân bổ nguồn kinh phí</div>
						<Row gutter={[12, 0]}>
							{record?.keHoachNam?.nguonKinhPhi?.map((item, index) => (
								<>
									<Col xs={24} md={12}>
										<Form.Item name={['thongTinPhanBoNguonKinhPhi', index, 'kinhPhiPhanBo']} label={item?.ten}>
											<InputNumber
												formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
												min={0}
												style={{ width: '100%' }}
												placeholder={`Nhập dự toán ${item?.ten}`}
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
								Quay lại
							</ButtonExtend>
						) : (
							<ButtonExtend onClick={() => setVisibleForm(false)}>Hủy</ButtonExtend>
						)}
					</Col>
					<Col span={12} style={{ textAlign: 'left' }}>
						{(record?.keHoachNam?.maNguonKinhPhi?.length && currentStep < 2) ||
						(!record?.keHoachNam?.maNguonKinhPhi?.length && currentStep < 1) ? (
							<ButtonExtend
								icon={<ArrowRightOutlined />}
								onClick={() => setCurrentStep((step) => step + 1)}
								type='primary'
							>
								Tiếp theo
							</ButtonExtend>
						) : (
							<>
								<ButtonExtend style={{ marginRight: 12 }} onClick={() => setVisibleForm(false)}>
									Hủy
								</ButtonExtend>
								{!isView ? (
									<>
										<ButtonExtend loading={formSubmiting} htmlType='submit' type='primary' style={{ marginRight: 12 }}>
											Lưu lại
										</ButtonExtend>
										{!isTruongPhoPhong ? (
											<Popconfirm
												title='Xác nhận đã xử lý dự toán kinh phí'
												onConfirm={() =>
													xacNhanXuLyKHHĐModel(
														record?._id ?? '',
														{ trangThaiDieuPhoiPhongTaiChinh: ETrangThaiDieuPhoiPhongTaiChinh.DA_XU_LY },
														getData,
													)
														.then()
														.catch((err) => console.log(err))
												}
											>
												<ButtonExtend
													disabled={record?.trangThaiDieuPhoiPhongTaiChinh === ETrangThaiDieuPhoiPhongTaiChinh.DA_XU_LY}
													className='text-success'
													style={{ marginRight: 12 }}
												>
													Xử lý
												</ButtonExtend>
											</Popconfirm>
										) : null}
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
