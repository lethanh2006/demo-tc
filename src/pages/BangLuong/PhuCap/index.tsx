import ExpandText from '@/components/ExpandText';
import FormWaiting from '@/components/Loading/FormWaiting';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import ModalExport from '@/components/Table/Export';
import { IColumn } from '@/components/Table/typing';
import SelectDonVi from '@/pages/ToChucNhanSu/DonVi/Select';
import { ETrangThaiDuyetLuong } from '@/services/DanhMuc/LoaiBangLuong/constants';
import { ELoaiPhuCap } from '@/services/ToChucNhanSu/BangLuong/constants';
import { handleExportMauNganHang } from '@/services/ToChucNhanSu/BangLuong/PhuCap/phucap';
import dayjs from '@/utils/dayjs';
import rules from '@/utils/rules';
import { inputFormat, inputFormatLamTron } from '@/utils/utils';
import { EditOutlined, ExportOutlined, PlayCircleOutlined } from '@ant-design/icons';
import { Dropdown, Form, InputNumber, Menu, Modal, Popconfirm } from 'antd';
import fileDownload from 'js-file-download';
import { useState } from 'react';
import { useIntl, useModel, useSearchParams } from 'umi';

interface IProps {
	modalName: any;
	idDonVi?: string;
	type?: ELoaiPhuCap;
	Form?: any;
	dataPhake?: any[];
}

const PhuCapPage = (props: IProps) => {
	const intl = useIntl();
	const [searchParams] = useSearchParams();
	const { modalName, Form: FormThemMoi, type, idDonVi } = props;
	const modal = useModel(modalName);
	const { getModel, handleEdit, handleView, handleInitData, page, limit, condition, handleExportMau09Model } =
		modal as any;
	const { dataBangLuong } = useModel('tochucnhansu.bangluong');
	const [visibleExport, setVisibleExport] = useState(false);
	const [visibleMucChi, setVisibleMucChi] = useState<boolean>(false);
	const trangThaiBangLuong =
		dataBangLuong?.duyetLanHai?.find((item) => item?.buoc === dataBangLuong?.buocHienTai)?.trangThaiDuyet ??
		ETrangThaiDuyetLuong.CHO_XY_LY;

	const disableThaoTac =
		!dataBangLuong?.quyenThaoTacDotHai ||
		![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
			trangThaiBangLuong as ETrangThaiDuyetLuong,
		);

	const thang = Number(searchParams.get('thang'));
	const nam = Number(searchParams.get('nam'));

	const getData = () => {
		// getModel({ thang: dataThang, nam: dataNam, idDonVi: idDonVi });
		//@ts-ignore
		if (thang && nam) getModel({ thang: +thang, nam: +nam, idDonVi: idDonVi });
	};

	const onCell = (rec: PhuCapAnTrua.IRecord) => ({
		onClick: () => {
			handleView(rec);
		},
		style: { cursor: 'pointer' },
	});

	const columns: IColumn<PhuCapAnTrua.IRecord>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.macanbo' }),
			dataIndex: 'maCanBo',
			width: 120,
			filterType: 'string',
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.hoten' }),
			dataIndex: 'hoTen',
			width: 150,
			filterType: 'string',
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.donvi' }),
			dataIndex: 'idDonVi',
			width: 220,
			filterType: 'customselect',
			onCell,
			filterCustomSelect: <SelectDonVi selectId multiple />,
			render: (val, recordVal) => recordVal?.tenDonVi,
		},

		//Phu cap an trua
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.tongtien' }),
			dataIndex: 'thanhTien',
			width: 120,
			hide: type !== ELoaiPhuCap.AN_TRUA,
			align: 'right',
			sortable: true,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.dinhmuc' }),
			dataIndex: 'dinhMuc',
			width: 120,
			align: 'right',
			hide: type !== ELoaiPhuCap.AN_TRUA,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.mucphucap' }),
			dataIndex: 'mucPhuCap',
			width: 120,
			hide: type !== ELoaiPhuCap.AN_TRUA,
			sortable: true,
			align: 'center',
			onCell,
			render: (val) => `${val ? val : ''}`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.ngaylamthucte' }),
			dataIndex: 'ngayLamThucTe',
			width: 150,
			hide: type !== ELoaiPhuCap.AN_TRUA,
			sortable: true,
			align: 'right',
			onCell,
			render: (val) => `${val ? `${val} ngày` : ''}`,
		},

		//tang them
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.tongtien' }),
			dataIndex: 'thanhTien',
			width: 120,
			hide: type !== ELoaiPhuCap.TANG_THEM,
			align: 'right',
			sortable: true,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.muctamungtienphucaptangthem' }),
			dataIndex: 'mucChi',
			width: 120,
			align: 'right',
			hide: type !== ELoaiPhuCap.TANG_THEM,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.tylehuong' }),
			dataIndex: 'tyLe',
			width: 120,
			hide: type !== ELoaiPhuCap.TANG_THEM,
			sortable: true,
			align: 'center',
			onCell,
			render: (val) => `${val}%`,
		},

		//hoc vien
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.tongtien' }),
			dataIndex: 'thanhTien',
			width: 120,
			hide: type !== ELoaiPhuCap.HOC_VIEN,
			align: 'right',
			sortable: true,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},

		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.phucaphocvienTitle' }),
			dataIndex: 'tyLe',
			width: 150,
			hide: type !== ELoaiPhuCap.HOC_VIEN,
			sortable: true,
			align: 'center',
			onCell,
			render: (val) => `${val}%`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.sothangduochuong' }),
			dataIndex: 'soThangDuocHuong',
			width: 150,
			align: 'center',
			hide: type !== ELoaiPhuCap.HOC_VIEN,
			onCell,
			render: (val) => inputFormatLamTron(val ?? 0),
		},

		//quy che khoan

		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.tongtien' }),
			dataIndex: 'thanhTien',
			width: 120,
			hide: type !== ELoaiPhuCap.QUY_CHE,
			align: 'right',
			sortable: true,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},

		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.ghichu' }),
			dataIndex: 'ghiChu',
			width: 150,
			onCell,
			render: (val) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.thaotac' }),
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend
						disabled={
							!dataBangLuong?.quyenSuaDotHai ||
							![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
								trangThaiBangLuong as ETrangThaiDuyetLuong,
							)
						}
						// disabled={rec.active}
						tooltip={
							!dataBangLuong?.quyenSuaDotHai ||
							![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
								trangThaiBangLuong as ETrangThaiDuyetLuong,
							)
								? intl.formatMessage({ id: 'thongtinchi.bangluong.bangluongdadcduyet' })
								: intl.formatMessage({ id: 'global.button.chinhsua' })
						}
						onClick={() => {
							handleEdit(rec);
						}}
						type='link'
						icon={<EditOutlined />}
					/>
					{/*{[ELoaiPhuCap.TANG_THEM].includes(type as ELoaiPhuCap) && (*/}
					{/*	<Popconfirm*/}
					{/*		// disabled={rec.active}*/}
					{/*		onConfirm={() => {*/}
					{/*			deleteModel(rec?._id);*/}
					{/*		}}*/}
					{/*		title='Bạn có chắc chắn muốn xóa phụ cấp này?'*/}
					{/*		placement='topRight'*/}
					{/*	>*/}
					{/*		<ButtonExtend*/}
					{/*			// disabled={rec.active}*/}
					{/*			tooltip={rec?.active ? 'Trạng thái đang kích hoạt không được xoá bản ghi' : 'Xoá'}*/}
					{/*			danger*/}
					{/*			type='link'*/}
					{/*			icon={<DeleteOutlined />}*/}
					{/*		/>*/}
					{/*	</Popconfirm>*/}
					{/*)}*/}
				</>
			),
		},
	];

	const handleExportBasic = async () => {
		try {
			if (type === ELoaiPhuCap.AN_TRUA) {
				FormWaiting(intl.formatMessage({ id: 'thongtinchi.bangluong.hethongdangxuatmau' }));
				const res = await handleExportMauNganHang('phu-cap-an-trua-v2', +(thang ?? 0), +(nam ?? dayjs().year()));
				if (res) {
					fileDownload(res?.data, `Mẫu co_ban_bang_luong.xlsx`);
				}
				return;
			}
			if (type === ELoaiPhuCap.HOC_VIEN) {
				FormWaiting(intl.formatMessage({ id: 'thongtinchi.bangluong.hethongdangxuatmau' }));
				const res = await handleExportMauNganHang('phu-cap-hoc-vien-v2', +(thang ?? 0), +(nam ?? dayjs().year()));
				if (res) {
					fileDownload(res?.data, `Mẫu co_ban_bang_luong.xlsx`);
				}
				return;
			}
			if (type === ELoaiPhuCap.QUY_CHE) {
				FormWaiting(intl.formatMessage({ id: 'thongtinchi.bangluong.hethongdangxuatmau' }));
				const res = await handleExportMauNganHang('phu-cap-quy-che-khoan-v2', +(thang ?? 0), +(nam ?? dayjs().year()));
				if (res) {
					fileDownload(res?.data, `Mẫu co_ban_bang_luong.xlsx`);
				}
				return;
			}
			if (type === ELoaiPhuCap.TANG_THEM) {
				FormWaiting(intl.formatMessage({ id: 'thongtinchi.bangluong.hethongdangxuatmau' }));
				const res = await handleExportMauNganHang('phu-cap-tang-them-v2', +(thang ?? 0), +(nam ?? dayjs().year()));
				if (res) {
					fileDownload(res?.data, `Mẫu co_ban_bang_luong.xlsx`);
				}
				return;
			}
			setVisibleExport(true);
		} catch (e) {
		} finally {
			Modal.destroyAll();
		}
	};

	return (
		<>
			<TableBase
				// title={'Phụ cấp ăn trưa'}
				modelName={modalName}
				columns={columns}
				Form={FormThemMoi}
				hideCard
				dependencies={[page, limit, condition, thang, nam]}
				getData={getData}
				widthDrawer={1000}
				formProps={{
					getData: getData,
				}}
				buttons={{ create: false, export: false, import: false }}
				otherButtons={[
					<>
						<Dropdown
							overlay={
								<Menu
									items={[
										{
											label: intl.formatMessage({ id: 'thongtinchi.bangluong.mau09' }),
											key: '1',
											icon: <ExportOutlined />,
											onClick: () => {
												handleExportMau09Model(+thang, +nam);
											},
										},
										{
											label: intl.formatMessage({ id: 'thongtinchi.bangluong.maucoban' }),
											key: '2',
											icon: <ExportOutlined />,
											onClick: () => {
												handleExportBasic();
											},
										},
										// {
										//   label: 'Mẫu 07 (Mẫu 2)',
										//   key: '3',
										//   icon: <ExportOutlined />,
										//   onClick: () => {},
										// },
										// {
										//   label: 'Mẫu ngân hàng',
										//   key: '4',
										//   icon: <ExportOutlined />,
										//   onClick: () => {},
										// },
									]}
								/>
							}
						>
							<ButtonExtend
								icon={<ExportOutlined />}
								// onClick={() => {
								//   handleExportBangLuong();
								// }}
							>
								{intl.formatMessage({ id: 'global.button.xuatdulieu' })}
							</ButtonExtend>
						</Dropdown>

						<Popconfirm
							disabled={
								!dataBangLuong?.quyenSuaDotHai ||
								![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
									trangThaiBangLuong as ETrangThaiDuyetLuong,
								)
							}
							title={intl.formatMessage({ id: 'thongtinchi.bangluong.xacnhankhoitao' })}
							onConfirm={() => {
								if ([ELoaiPhuCap.TANG_THEM].includes(type as ELoaiPhuCap)) {
									setVisibleMucChi(true);
								} else {
									// @ts-ignore
									handleInitData(+thang, +nam, getData);
								}
							}}
						>
							<ButtonExtend
								disabled={
									!dataBangLuong?.quyenSuaDotHai ||
									![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
										trangThaiBangLuong as ETrangThaiDuyetLuong,
									)
								}
								className={'btn-success'}
								icon={<PlayCircleOutlined />}
								tooltip={
									disableThaoTac
										? intl.formatMessage({ id: 'thongtinchi.bangluong.bangluongdadcduyet' })
										: intl.formatMessage({ id: 'thongtinchi.bangluong.khoitao' })
								}
							>
								{intl.formatMessage({ id: 'thongtinchi.bangluong.khoitao' })}
							</ButtonExtend>
						</Popconfirm>
					</>,
				]}
			>
				<Modal
					destroyOnClose
					title={intl.formatMessage({ id: 'thongtinchi.bangluong.nhapmucchi' })}
					open={visibleMucChi}
					onCancel={() => setVisibleMucChi(false)}
					footer={null}
				>
					<Form
						onFinish={(values) => {
							// @ts-ignore
							handleInitData(+thang, +nam, getData, values?.mucChi);
							setVisibleMucChi(false);
						}}
						layout={'vertical'}
					>
						<Form.Item
							name={'mucChi'}
							label={intl.formatMessage({ id: 'thongtinchi.bangluong.mucchi' })}
							rules={[...rules.required]}
						>
							<InputNumber
								placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.nhapmucchi' })}
								style={{ width: '100%' }}
								formatter={inputFormat}
								min={0}
							/>
						</Form.Item>
						<div style={{ display: 'flex', justifyContent: 'center' }}>
							<ButtonExtend
								style={{ marginRight: 8 }}
								htmlType={'submit'}
								type={'primary'}
								title={intl.formatMessage({ id: 'thongtinchi.bangluong.khoitao' })}
							>
								{intl.formatMessage({ id: 'thongtinchi.bangluong.khoitao' })}
							</ButtonExtend>
							<ButtonExtend onClick={() => setVisibleMucChi(false)}>
								{intl.formatMessage({ id: 'global.button.dong' })}
							</ButtonExtend>
						</div>
					</Form>
				</Modal>
			</TableBase>
			<ModalExport
				visible={visibleExport}
				modelName={modalName}
				onCancel={() => setVisibleExport(false)}
				fileName={`${intl.formatMessage({ id: 'thongtinchi.bangluong.danhsachdulieu' })}.xlsx`}
				condition={{ thang: +thang, nam: +nam }}
			/>
		</>
	);
};
export default PhuCapPage;
