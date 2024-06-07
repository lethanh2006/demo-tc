import { IColumn } from '@/components/Table/typing';
import { Dropdown, Form, InputNumber, Menu, Modal, Popconfirm } from 'antd';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { EditOutlined, ExportOutlined, PlayCircleOutlined } from '@ant-design/icons';
import { history, useModel } from 'umi';
import TableBase from '@/components/Table';
import { useState } from 'react';
import {inputFormat, inputFormatLamTron} from '@/utils/utils';
import ExpandText from '@/components/ExpandText';
import { ELoaiPhuCap } from '@/services/ToChucNhanSu/BangLuong/constants';
import SelectDonVi from '@/pages/ToChucNhanSu/DonVi/Select';
import rules from '@/utils/rules';
import ModalExport from '@/components/Table/Export';
import { ETrangThaiDuyetLuong } from '@/services/DanhMuc/LoaiBangLuong/constants';
import FormWaiting from '@/components/Loading/FormWaiting';
import { handleExportMauNganHang } from '@/services/ToChucNhanSu/BangLuong/PhuCap/phucap';
import fileDownload from 'js-file-download';
import moment from 'moment';

interface IProps {
	modalName: any;
	idDonVi?: string;
	type?: ELoaiPhuCap;
	Form?: any;
	dataPhake?: any[];
}

const PhuCapPage = (props: IProps) => {
	const { modalName, Form: FormThemMoi, type, idDonVi } = props;
	const modal = useModel(modalName);
	const { getModel, handleEdit, handleView, handleInitData, page, limit, condition, handleExportMau09Model } = modal;
	const { dataBangLuong } = useModel('tochucnhansu.bangluong');
	const [visibleExport, setVisibleExport] = useState(false);
	const [visibleMucChi, setVisibleMucChi] = useState<boolean>(false);
	const query = history?.location?.query;
	const trangThaiBangLuong =
		dataBangLuong?.duyetLanHai?.find((item) => item?.buoc === dataBangLuong?.buocHienTai)?.trangThaiDuyet ??
		ETrangThaiDuyetLuong.CHO_XY_LY;

	const disableThaoTac =
		!dataBangLuong?.quyenThaoTacDotHai ||
		![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
			trangThaiBangLuong as ETrangThaiDuyetLuong,
		);

	const getData = () => {
		// getModel({ thang: dataThang, nam: dataNam, idDonVi: idDonVi });
		//@ts-ignore
		if (query) getModel({ thang: +query?.thang, nam: +query?.nam, idDonVi: idDonVi });
	};

	const onCell = (rec: PhuCapAnTrua.IRecord) => ({
		onClick: () => {
			handleView(rec);
		},
		style: { cursor: 'pointer' },
	});

	const columns: IColumn<PhuCapAnTrua.IRecord>[] = [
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
			filterType: 'customselect',
			onCell,
			filterCustomSelect: <SelectDonVi selectId multiple />,
			render: (val, recordVal) => recordVal?.tenDonVi,
		},

		//Phu cap an trua
		{
			title: 'Tổng tiền',
			dataIndex: 'thanhTien',
			width: 120,
			hide: type !== ELoaiPhuCap.AN_TRUA,
			align: 'right',
			sortable: true,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Định mức',
			dataIndex: 'dinhMuc',
			width: 120,
			align: 'right',
			hide: type !== ELoaiPhuCap.AN_TRUA,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Mức phụ cấp',
			dataIndex: 'mucPhuCap',
			width: 120,
			hide: type !== ELoaiPhuCap.AN_TRUA,
			sortable: true,
			align: 'center',
			onCell,
			render: (val) => `${val ? val : ''}`,
		},
		{
			title: 'Ngày làm thực tế',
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
			title: 'Tổng tiền',
			dataIndex: 'thanhTien',
			width: 120,
			hide: type !== ELoaiPhuCap.TANG_THEM,
			align: 'right',
			sortable: true,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Mức tạm ứng tiền phụ cấp tăng thêm',
			dataIndex: 'mucChi',
			width: 120,
			align: 'right',
			hide: type !== ELoaiPhuCap.TANG_THEM,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Tỷ lệ hưởng',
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
			title: 'Tổng tiền',
			dataIndex: 'thanhTien',
			width: 120,
			hide: type !== ELoaiPhuCap.HOC_VIEN,
			align: 'right',
			sortable: true,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},

		{
			title: 'Phụ cấp Học viện',
			dataIndex: 'tyLe',
			width: 150,
			hide: type !== ELoaiPhuCap.HOC_VIEN,
			sortable: true,
			align: 'center',
			onCell,
			render: (val) => `${val}%`,
		},
		{
			title: 'Số tháng được hưởng',
			dataIndex: 'soThangDuocHuong',
			width: 150,
			align: 'center',
			hide: type !== ELoaiPhuCap.HOC_VIEN,
			onCell,
			render: (val) => inputFormatLamTron(val ?? 0),
		},

		//quy che khoan

		{
			title: 'Tổng tiền',
			dataIndex: 'thanhTien',
			width: 120,
			hide: type !== ELoaiPhuCap.QUY_CHE,
			align: 'right',
			sortable: true,
			onCell,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},

		{
			title: 'Ghi chú',
			dataIndex: 'ghiChu',
			width: 150,
			onCell,
			render: (val) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: 'Thao tác',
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
								? 'Bảng lương đã được duyệt hoặc không có quyền thao tác'
								: 'Chỉnh sửa'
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
				FormWaiting('Hệ thống đang xuất mẫu');
				const res = await handleExportMauNganHang(
					'phu-cap-an-trua-v2',
					+(query?.thang ?? 0),
					+(query?.nam ?? moment().year()),
				);
				if (res) {
					fileDownload(res?.data, `Mẫu co_ban_bang_luong.xlsx`);
				}
				return;
			}
			if (type === ELoaiPhuCap.HOC_VIEN) {
				FormWaiting('Hệ thống đang xuất mẫu');
				const res = await handleExportMauNganHang(
					'phu-cap-hoc-vien-v2',
					+(query?.thang ?? 0),
					+(query?.nam ?? moment().year()),
				);
				if (res) {
					fileDownload(res?.data, `Mẫu co_ban_bang_luong.xlsx`);
				}
				return;
			}
      if (type === ELoaiPhuCap.QUY_CHE) {
        FormWaiting('Hệ thống đang xuất mẫu');
        const res = await handleExportMauNganHang(
          'phu-cap-quy-che-khoan-v2',
          +(query?.thang ?? 0),
          +(query?.nam ?? moment().year()),
        );
        if (res) {
          fileDownload(res?.data, `Mẫu co_ban_bang_luong.xlsx`);
        }
        return;
      }	if (type === ELoaiPhuCap.TANG_THEM) {
        FormWaiting('Hệ thống đang xuất mẫu');
        const res = await handleExportMauNganHang(
          'phu-cap-tang-them-v2',
          +(query?.thang ?? 0),
          +(query?.nam ?? moment().year()),
        );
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
				dependencies={[page, limit, condition, query]}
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
											label: 'Mẫu 09',
											key: '1',
											icon: <ExportOutlined />,
											onClick: () => {
												handleExportMau09Model(+query?.thang, +query?.nam);
											},
										},
										{
											label: 'Mẫu cơ bản',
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
								Xuất dữ liệu
							</ButtonExtend>
						</Dropdown>

						<Popconfirm
							disabled={
								!dataBangLuong?.quyenSuaDotHai ||
								![ETrangThaiDuyetLuong.CHO_XY_LY, ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA].includes(
									trangThaiBangLuong as ETrangThaiDuyetLuong,
								)
							}
							title={'Trong quá trình khởi tạo có thể dữ liệu đã khởi tạo trước bị xoá, bạn muốn khởi tạo lại?'}
							onConfirm={() => {
								if ([ELoaiPhuCap.TANG_THEM].includes(type as ELoaiPhuCap)) {
									setVisibleMucChi(true);
								} else {
									// @ts-ignore
									handleInitData(+query?.thang, +query?.nam, getData);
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
								tooltip={disableThaoTac ? 'Bảng lương đã được duyệt hoặc không có quyền thao tác' : 'Khởi tạo'}
							>
								Khởi tạo
							</ButtonExtend>
						</Popconfirm>
					</>,
				]}
			>
				<Modal
					destroyOnClose
					title={'Nhập mức chi'}
					visible={visibleMucChi}
					onCancel={() => setVisibleMucChi(false)}
					footer={null}
				>
					<Form
						onFinish={(values) => {
							// @ts-ignore
							handleInitData(+query?.thang, +query?.nam, getData, values?.mucChi);
							setVisibleMucChi(false);
						}}
						layout={'vertical'}
					>
						<Form.Item name={'mucChi'} label={'Mức chi'} rules={[...rules.required]}>
							<InputNumber placeholder={'Nhập mức chi'} style={{ width: '100%' }} formatter={inputFormat} min={0} />
						</Form.Item>
						<div style={{ display: 'flex', justifyContent: 'center' }}>
							<ButtonExtend style={{ marginRight: 8 }} htmlType={'submit'} type={'primary'} title={'Khởi tạo'}>
								Khởi tạo
							</ButtonExtend>
							<ButtonExtend onClick={() => setVisibleMucChi(false)}>Đóng</ButtonExtend>
						</div>
					</Form>
				</Modal>
			</TableBase>
			<ModalExport
				visible={visibleExport}
				modelName={modalName}
				onCancel={() => setVisibleExport(false)}
				fileName={`Danh sách ${'dữ liệu'}.xlsx`}
				condition={{ thang: +query?.thang, nam: +query?.nam }}
			/>
		</>
	);
};
export default PhuCapPage;
