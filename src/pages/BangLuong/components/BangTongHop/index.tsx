import TableBase from '@/components/Table';
import {Button, Form, Input, Modal, Popconfirm, Tooltip} from 'antd';
import {
  CheckOutlined,
  CloseOutlined,
  EditOutlined,
  ExportOutlined,
  EyeOutlined,
  SendOutlined,
} from '@ant-design/icons';
import {IColumn} from '@/components/Table/typing';
import {useModel} from '@@/plugin-model/useModel';
import {inputFormat} from '@/utils/utils';
import {BangLuong} from '@/services/ToChucNhanSu/BangLuong/typings';
import {ETrangThaiDuyetLuong, ETypeView} from '@/services/DanhMuc/LoaiBangLuong/constants';
import ExpandText from '@/components/ExpandText';
import FormLuongTheoNgach from '@/pages/BangLuong/components/BangTongHop/components/FormLuongTheoNgach';
import FormLuongNgoaiGio from '@/pages/BangLuong/components/BangTongHop/components/FormLuongNgoaiGio';
import FormBangLuong from './components/FormBangLuong';
import {history} from 'umi';
import rules from '@/utils/rules';
import ButtonExtend from '@/components/Table/ButtonExtend';
import {exportBangLamThemGio, exportBangLuong} from '@/services/ToChucNhanSu/BangLuong/bangluong';
import fileDownload from 'js-file-download';
import FormWaiting from '@/components/Loading/FormWaiting';
import {useState} from 'react';

interface IProps {
	idDonVi: string;
	typeView: ETypeView;
	dataBangLuong?: BangLuong.IDsDonVi;
}
const BangTongHop = (props: IProps) => {
	const { idDonVi, typeView, dataBangLuong } = props;
	const {
		getModel,
		handleView,
		handleEdit,
		dataQuyen,
		handleUpdateTrangThaiBangLuong,
		handleUpdateTrangThaiBangLuongLamThemGio,
	} = useModel('tochucnhansu.bangluong');

	const [visibleFormYeuCau, setVisbleFormYeuCau] = useState<boolean>(false);

	const trangThaiBangLuong =
		typeView === ETypeView.BANG_THANH_TOAN_LAM_NGOAI_GIO
			? dataBangLuong?.trangThaiDuyetLamThem
			: dataBangLuong?.trangThaiDuyet;

	const getData = () => {
		// @ts-ignore
		getModel({ idDonVi: idDonVi, thang: +history?.location?.query?.thang, nam: +history?.location?.query?.nam });
		// getModel();
	};

	const handleExportBangLuong = async () => {
		try {
			FormWaiting('Hệ thống đang xuất bảng lương');
			// @ts-ignore
			const res = await exportBangLuong(idDonVi, +history?.location?.query?.thang, +history?.location?.query?.nam);
			if (res) {
				// @ts-ignore
				fileDownload(
					res?.data,
					// @ts-ignore
					`bang-luong-${+history?.location?.query?.thang}-${+history?.location?.query?.nam}.xlsx`,
				);
			}
		} catch (e) {
			console.log(e);
		} finally {
			Modal.destroyAll();
		}
	};

	const handleExportBangLuongLamNgoaiGio = async () => {
		try {
			FormWaiting('Hệ thống đang xuất bảng thanh toán tiền làm ngoài giờ');
			// @ts-ignore
			const res = await exportBangLamThemGio(idDonVi, +history?.location?.query?.thang, +history?.location?.query?.nam);
			if (res) {
				// @ts-ignore
				fileDownload(
					res?.data,
					// @ts-ignore
					`bang-thanh-toan-ngoai-gio-${+history?.location?.query?.thang}-${+history?.location?.query?.nam}.xlsx`,
				);
			}
		} catch (e) {
			console.log(e);
		} finally {
			Modal.destroyAll();
		}
	};

  const handleExportBangLuongNgachBac = async () => {
		try {
			FormWaiting('Hệ thống đang xuất bảng thanh toán tiền lương theo ngạch');
			// @ts-ignore
			const res = await exportBangLuong(idDonVi, +history?.location?.query?.thang, +history?.location?.query?.nam);
			if (res) {
				// @ts-ignore
				fileDownload(
					res?.data,
					// @ts-ignore
					`bang-thanh-toan-luong-theo-ngach-${+history?.location?.query?.thang}-${+history?.location?.query?.nam}.xlsx`,
				);
			}
		} catch (e) {
			console.log(e);
		} finally {
			Modal.destroyAll();
		}
	};

	const handleDuyetBangLuong = async (
		idDonViValue: string,
		thang: any,
		nam: any,
		trangThai: ETrangThaiDuyetLuong,
		typeBangLuong: ETypeView,
		ghiChu?: string,
		messageSuccess?: string,
	) => {
		if (typeView === ETypeView.BANG_THANH_TOAN_LAM_NGOAI_GIO) {
			handleUpdateTrangThaiBangLuongLamThemGio(idDonViValue, thang, nam, trangThai, ghiChu, messageSuccess, getData);
		} else {
			handleUpdateTrangThaiBangLuong(idDonViValue, thang, nam, trangThai, ghiChu, messageSuccess, getData);
		}
	};

	const onCell = (rec: BangLuong.Record) => ({
		onClick: () => {
			// setRecordChamCong(rec);
			// setVisibleModalChamCong(true);
			handleView(rec);
		},
		style: { cursor: 'pointer' },
	});
	const columns: IColumn<BangLuong.Record>[] = [
		{
			title: 'Mã cán bộ',
			dataIndex: 'maCanBo',
			width: 120,
			filterType: 'string',
			onCell,
		},
		{
			title: 'Họ tên',
			dataIndex: 'hoTen',
			width: 150,
			filterType: 'string',
			onCell,
		},
		{
			title: 'Đơn vị',
			dataIndex: 'idDonVi',
			width: 220,
			// filterType: 'customselect',
			onCell,
			// filterCustomSelect: <SelectDonVi multiple />,
			render: (val, recordVal) => recordVal?.tenDonVi,
		},

		{
			title: 'Tổng thu nhập',
			dataIndex: 'tongThuNhap',
			width: 150,
			align: 'right',
			hide: typeView !== ETypeView.LUONG_NGACH_BAC_PHU_CAP,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Tổng khấu trừ BH',
			dataIndex: 'tienKhauTru',
			width: 150,
			align: 'right',
			hide: typeView !== ETypeView.LUONG_NGACH_BAC_PHU_CAP,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Thực lĩnh',
			dataIndex: 'thucLinh',
			width: 150,
			align: 'right',
			hide: typeView !== ETypeView.LUONG_NGACH_BAC_PHU_CAP,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},

		{
			title: 'Tiền lương tháng',
			dataIndex: 'thucLinh',
			width: 150,
			align: 'right',
			hide: typeView !== ETypeView.BANG_THANH_TOAN_LAM_NGOAI_GIO,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Tổng cộng tiền làm ngoài giờ',
			dataIndex: 'tienOT',
			width: 150,
			align: 'right',
			hide: typeView !== ETypeView.BANG_THANH_TOAN_LAM_NGOAI_GIO,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		// {
		// 	title: 'Số tiền thực được thanh toán',
		// 	dataIndex: 'luongSauOt',
		// 	width: 150,
		// 	align: 'right',
		// 	hide: typeView !== ETypeView.BANG_THANH_TOAN_LAM_NGOAI_GIO,
		// 	onCell,
		// 	render: (val) => `${inputFormat(val ?? 0)} VND`,
		// },

		{
			title: 'Tổng số',
			dataIndex: 'tongSo',
			width: 150,
			align: 'right',
			hide: typeView !== ETypeView.BANG_LUONG,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Lương và phụ cấp theo lương',
			dataIndex: 'thucLinh',
			width: 150,
			align: 'right',
			hide: typeView !== ETypeView.BANG_LUONG,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Tiền thưởng/Làm thêm giờ',
			dataIndex: 'tienOT',
			width: 150,
			align: 'right',
			hide: typeView !== ETypeView.BANG_LUONG,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Ghi chú',
			dataIndex: 'ghiChu',
			width: 150,
			hide: typeView !== ETypeView.BANG_LUONG,
			onCell,
			render: (val) => <ExpandText>{val}</ExpandText>,
		},

		{
			title: 'Thao tác',
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (record: BangLuong.Record) => (
				<>
					{[ETypeView.BANG_LUONG, ETypeView.BANG_THANH_TOAN_LAM_NGOAI_GIO].includes(typeView) ? (
						<>
							<Tooltip title='Xem chi tiết'>
								<Button
									onClick={() => {
										handleView(record);
									}}
									type='link'
									icon={<EyeOutlined />}
								/>
							</Tooltip>
							<Tooltip title='Chỉnh sửa'>
								<Button
									onClick={() => {
										// setRecordChamCong(record);
										// setVisibleModalChamCong(true);
										handleEdit(record);
									}}
									type='link'
									icon={<EditOutlined />}
								/>
							</Tooltip>
						</>
					) : (
						<Tooltip title='Xem chi tiết'>
							<Button
								onClick={() => {
									handleView(record);
								}}
								type='link'
								icon={<EyeOutlined />}
							/>
						</Tooltip>
					)}
				</>
			),
		},
	];

	const FormTable =
		typeView === ETypeView.LUONG_NGACH_BAC_PHU_CAP
			? FormLuongTheoNgach
			: typeView === ETypeView.BANG_THANH_TOAN_LAM_NGOAI_GIO
			? FormLuongNgoaiGio
			: FormBangLuong;

	return (
		<>
			<TableBase
				hideCard={true}
				getData={getData}
				modelName={'tochucnhansu.bangluong'}
				columns={columns}
				buttons={{ create: false, export: typeView === ETypeView.LUONG_NGACH_BAC_PHU_CAP }}
				Form={FormTable}
				widthDrawer={800}
				formProps={{ idDonVi: idDonVi }}
				otherButtons={[
					<>
						{typeView === ETypeView.BANG_LUONG && (
							<>
								<ButtonExtend
									icon={<ExportOutlined />}
									onClick={() => {
										handleExportBangLuong();
									}}
								>
									Xuất dữ liệu
								</ButtonExtend>
								{dataQuyen?.isGiamDoc ? (
									<>
										<Popconfirm
											title={`Bạn có chắc chắn muốn duyệt bảng lương của đơn vị ${
												props?.dataBangLuong?.tenDonVi ?? ''
											} ?`}
                      disabled={
                        ![ETrangThaiDuyetLuong.CHO_DUYET, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
                          trangThaiBangLuong as ETrangThaiDuyetLuong,
                        )
                      }
											onConfirm={() => {
												handleDuyetBangLuong(
													idDonVi,
													+(props?.dataBangLuong?.thang ?? 0),
													+(props?.dataBangLuong?.nam ?? 0),
													ETrangThaiDuyetLuong.DUYET,
													typeView,
													undefined,
													undefined,
												);
											}}
										>
											<Tooltip title='Duyệt bảng lương'>
												<Button
													disabled={
														![ETrangThaiDuyetLuong.CHO_DUYET, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
															trangThaiBangLuong as ETrangThaiDuyetLuong,
														)
													}
													type={'primary'}
													icon={<CheckOutlined />}
												>
													Duyệt
												</Button>
											</Tooltip>
										</Popconfirm>
										<Popconfirm
											disabled={
												![ETrangThaiDuyetLuong.CHO_DUYET, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
													trangThaiBangLuong as ETrangThaiDuyetLuong,
												)
											}
											title={`Bạn có chắc chắn muốn yêu cầu đơn vị ${
												props?.dataBangLuong?.tenDonVi ?? ''
											} chỉnh sửa lại bảng lương ?`}
											onConfirm={() => {
												setVisbleFormYeuCau(true);
											}}
										>
											<Tooltip title='Yêu cầu chỉnh sửa'>
												<Button
													disabled={
														![ETrangThaiDuyetLuong.CHO_DUYET, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
															props?.dataBangLuong?.trangThaiDuyet as ETrangThaiDuyetLuong,
														)
													}
													icon={<CloseOutlined />}
												>
													Yêu cầu chỉnh sửa
												</Button>
											</Tooltip>
										</Popconfirm>
									</>
								) : (
									<>
										<Popconfirm
											title={'Bạn có chắc chắn muốn gửi bảng lương của đơn vị không?'}
											onConfirm={() => {
												handleDuyetBangLuong(
													idDonVi,
													+(props?.dataBangLuong?.thang ?? 0),
													+(props?.dataBangLuong?.nam ?? 0),
													ETrangThaiDuyetLuong.CHO_DUYET,
													typeView,
													undefined,
													undefined,
												);
											}}
										>
											<Tooltip title='Gửi bảng lương'>
												<Button icon={<SendOutlined />} type={'primary'}>
													Gửi
												</Button>
											</Tooltip>
										</Popconfirm>
									</>
								)}
							</>
						)}

            {typeView === ETypeView.LUONG_NGACH_BAC_PHU_CAP && (
              <>
                <ButtonExtend
                  icon={<ExportOutlined />}
                  onClick={() => {
                    handleExportBangLuongNgachBac();
                  }}
                >
                  Xuất dữ liệu
                </ButtonExtend>
              </>
            )}

						{typeView === ETypeView.BANG_THANH_TOAN_LAM_NGOAI_GIO && (
							<>
								<ButtonExtend
									icon={<ExportOutlined />}
									onClick={() => {
										handleExportBangLuongLamNgoaiGio();
									}}
								>
									Xuất dữ liệu
								</ButtonExtend>
							</>
						)}

						{dataQuyen?.isGiamDoc ? (
							<>
								{' '}
								<Popconfirm
									title={`Bạn có chắc chắn muốn duyệt bảng lương của đơn vị ${props?.dataBangLuong?.tenDonVi ?? ''} ?`}
                  disabled={
                    ![ETrangThaiDuyetLuong.CHO_DUYET, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
                      trangThaiBangLuong as ETrangThaiDuyetLuong,
                    )
                  }
									onConfirm={() => {
										handleDuyetBangLuong(
											idDonVi,
											+(props?.dataBangLuong?.thang ?? 0),
											+(props?.dataBangLuong?.nam ?? 0),
											ETrangThaiDuyetLuong.DUYET,
											typeView,
											undefined,
											undefined,
										);
									}}
								>
									<Tooltip title='Duyệt bảng lương'>
										<Button
											disabled={
												![ETrangThaiDuyetLuong.CHO_DUYET, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
													trangThaiBangLuong as ETrangThaiDuyetLuong,
												)
											}
											type={'primary'}
											icon={<CheckOutlined />}
										>
											Duyệt
										</Button>
									</Tooltip>
								</Popconfirm>
								<Popconfirm
									disabled={
										![ETrangThaiDuyetLuong.CHO_DUYET, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
											trangThaiBangLuong as ETrangThaiDuyetLuong,
										)
									}
									title={`Bạn có chắc chắn muốn yêu cầu đơn vị ${
										props?.dataBangLuong?.tenDonVi ?? ''
									} chỉnh sửa lại bảng lương ?`}
									onConfirm={() => {
										setVisbleFormYeuCau(true);
									}}
								>
									<Tooltip title='Yêu cầu chỉnh sửa'>
										<Button
											disabled={
												![ETrangThaiDuyetLuong.CHO_DUYET, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
                          trangThaiBangLuong as ETrangThaiDuyetLuong,
												)
											}
											icon={<CloseOutlined />}
										>
											Yêu cầu chỉnh sửa
										</Button>
									</Tooltip>
								</Popconfirm>
							</>
						) : (
							<>
								<Popconfirm
									title={'Bạn có chắc chắn muốn gửi bảng lương của đơn vị không?'}
									onConfirm={() => {
										handleDuyetBangLuong(
											idDonVi,
											+(props?.dataBangLuong?.thang ?? 0),
											+(props?.dataBangLuong?.nam ?? 0),
											ETrangThaiDuyetLuong.CHO_DUYET,
											typeView,
											undefined,
											undefined,
										);
									}}
								>
									<Tooltip title='Gửi bảng lương'>
										<Button icon={<SendOutlined />} type={'primary'}>
											Gửi
										</Button>
									</Tooltip>
								</Popconfirm>
							</>
						)}
					</>,
				]}
			></TableBase>

			<Modal
				title={'Yêu cầu chỉnh sửa'}
				visible={visibleFormYeuCau}
				onCancel={() => setVisbleFormYeuCau(false)}
				footer={null}
			>
				<Form
					layout={'vertical'}
					onFinish={(val) => {
            if (typeView===ETypeView.LUONG_NGACH_BAC_PHU_CAP){
              handleDuyetBangLuong(
                idDonVi,
                +(props?.dataBangLuong?.thang ?? 0),
                +(props?.dataBangLuong?.nam ?? 0),
                ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA,
                typeView,
                val?.ghiChu,
                undefined,
              ).then(() => {
                setVisbleFormYeuCau(false);
              });
            }else {
              handleUpdateTrangThaiBangLuongLamThemGio(
                idDonVi,
                +(props?.dataBangLuong?.thang ?? 0),
                +(props?.dataBangLuong?.nam ?? 0),
                ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA,
                typeView,
                val?.ghiChu,
                undefined,
              ).then(() => {
                setVisbleFormYeuCau(false);
              });
            }

					}}
				>
					<Form.Item name={'ghiChu'} label={'Lý do'} rules={[...rules?.required]}>
						<Input.TextArea placeholder={'Nhập lý do'} />
					</Form.Item>
					<div style={{ textAlign: 'center', marginTop: 24 }}>
						<Button style={{ marginRight: 8 }} htmlType='submit' type='primary'>
							Lưu
						</Button>
						<Button
							onClick={() => {
								setVisbleFormYeuCau(false);
							}}
						>
							Đóng
						</Button>
					</div>
				</Form>
			</Modal>
		</>
	);
};
export default BangTongHop;
