import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { EOperatorType } from '@/components/Table/constant';
import { type IColumn } from '@/components/Table/typing';
import SelectDonVi from '@/pages/ToChucNhanSu/DonVi/Select';
import SelectAllNhanSu from '@/pages/ToChucNhanSu/NhanSu/SelectAllNhanSu';
import { exportKeHoachHoatDong } from '@/services/KeHoachNam';
import {
	ELoaiPhongBan,
	ETrangThaiKeHoachHoatDong,
	colorTrangThaiKeHoachHoatDong,
	mapTrangThaiKeHoachHoatDong,
} from '@/services/KeHoachNam/constants';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import {
	CheckOutlined,
	DownloadOutlined,
	EditOutlined,
	MenuOutlined,
	MessageOutlined,
	RollbackOutlined,
	SendOutlined,
	UnorderedListOutlined,
} from '@ant-design/icons';
import { Modal, Popover, Space, Tag } from 'antd';
import fileDownload from 'js-file-download';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import SelectDotKeHoachNam from '../DotKeHoachNam/Select';
import YKienNoiBoDuToanPage from './DuToanKinhPhi/YKienNoiBoDuToan';
import CardFormKeHoachHoatDong from './components/CardForm';
import ConfirmDuyetKeHoachHoatDong from './components/ModalDuyet';
import ModalGuiLanhDaoDuyet from './components/ModalGuiLanhDao';
import ModalYKienHeHoachHoatDong from './components/ModalYKien';
import StatKeHoachHoatDong from './components/Stat';

const KeHoachHoatDongPage = () => {
	const { record: recDotKeHoachNam, setRecord: setRecDotKeKhoachNam, danhSach } = useModel('kehoachnam.dotkehoachnam');
	const { getModel, page, limit, handleView, handleEdit, setRecord } = useModel('kehoachnam.kehoachhoatdong');
	const { thongKeTrangThaiKinhPhiModel } = useModel('kehoachnam.dutoankinhphi');
	const { getThongTinCaNhan, dataUser } = useModel('tochucnhansu.nhansu');
	const [visibleDuyet, setVisibleDuyet] = useState<boolean>(false);
	const [trangThaiDuyet, setTrangThaiDuyet] = useState<ETrangThaiKeHoachHoatDong>();
	const [visibleYKien, setVisibleYKien] = useState<boolean>(false);
	const [visibleGhiChu, setVisibleGhiChu] = useState<boolean>(false);
	const [visibleGuiDuyet, setVisibleGuiDuyet] = useState<boolean>(false);
	const filter = [
		{
			active: true,
			field: 'thongTinChuyenVienDuyet.ssoId',
			operator: EOperatorType.INCLUDE,
			values: [dataUser?.ssoId],
		},
	];

	useEffect(() => {
		getThongTinCaNhan();
	}, []);

	const getData = () =>
		recDotKeHoachNam?._id &&
		dataUser?.ssoId &&
		getModel(
			undefined,
			dataUser?.donViViTri?.capChucVu === 'Trưởng' || dataUser?.donViViTri?.capChucVu === 'Phó'
				? undefined
				: (filter as any),
			undefined,
			undefined,
			undefined,
			`dot/${recDotKeHoachNam?._id}/phong-tai-chinh`,
		);

	const onCell = (record: KeHoachNam.IKeHoachHoatDong) => ({
		onClick: () => handleView(record),
		style: { cursor: 'pointer' },
	});

	const handleExport = (rec: KeHoachNam.IKeHoachHoatDong) => {
		exportKeHoachHoatDong(rec?._id ?? '').then((res) => {
			fileDownload(res.data, `Hoạt động ${rec?.ten}.docx`);
		});
	};

	const columns: IColumn<any>[] = [
		{
			title: 'Mã hoạt động',
			dataIndex: 'keHoachNamId',
			width: 120,
			render: (val, rec) =>
				rec?.keHoachNam?.keHoachNamPhongBan ? (
					<>
						NB
						{[
							recDotKeHoachNam?.nam,
							rec?.keHoachNam?.maLinhVucChung,
							rec?.keHoachNam?.donViDauMoi?.maDonVi,
							`${rec?.keHoachNam?.thuTuHoatDong}`.padStart(3, '0'),
						].join('')}
					</>
				) : (
					rec?.keHoachNam?.maHoatDong
				),
			onCell,
		},
		{
			title: 'Tên hoạt động theo Kế hoạch năm',
			dataIndex: 'keHoachNamId',
			width: 150,
			render: (val, rec) => <ExpandText>{rec.keHoachNam?.noiDung}</ExpandText>,
			onCell,
		},
		{
			title: 'Tên hoạt động thực tế',
			dataIndex: 'ten',
			width: 150,
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
			filterType: 'string',
			onCell,
		},
		{
			title: 'Đơn vị',
			dataIndex: 'donViDauMoi.maDonVi',
			width: 150,
			render: (val, rec) => rec?.donViDauMoi?.tenDonVi,
			filterType: 'customselect',
			filterCustomSelect: <SelectDonVi multiple />,
			onCell,
		},
		{
			title: 'Chuyên viên TC',
			dataIndex: 'thongTinChuyenVienDuyet.ssoId',
			align: 'center',
			width: 150,
			render: (val, rec) => rec?.thongTinChuyenVienDuyet?.hoTen,
			filterType: 'customselect',
			filterCustomSelect: <SelectAllNhanSu condition={{ maDonViChinh: '08' }} multiple />,
		},
		{
			title: 'Thời gian',
			dataIndex: 'keHoachNamId',
			align: 'center',
			width: 120,
			render: (val, rec) =>
				rec.keHoachNam?.tuThang && rec.keHoachNam?.denThang ? (
					<>
						Tháng {rec.keHoachNam?.tuThang}-{rec.keHoachNam?.denThang}
					</>
				) : null,
			onCell,
		},
		{
			title: 'Trạng thái KHHĐ',
			dataIndex: 'lanhDaoDuyet',
			align: 'center',
			width: 130,
			render: (val, rec) => (
				<Tag color={colorTrangThaiKeHoachHoatDong[val as ETrangThaiKeHoachHoatDong]}>
					{mapTrangThaiKeHoachHoatDong[val as ETrangThaiKeHoachHoatDong]}
				</Tag>
			),
			fixed: 'right',
			filterType: 'select',
			filterData: Object.values(ETrangThaiKeHoachHoatDong).map((item) => ({
				label: mapTrangThaiKeHoachHoatDong[item],
				value: item,
			})),
			onCell,
		},
		{
			title: 'Trạng thái dự toán',
			dataIndex: 'phongTaiChinhDuyet',
			align: 'center',
			width: 130,
			render: (val, rec) => (
				<Tag color={colorTrangThaiKeHoachHoatDong[val as ETrangThaiKeHoachHoatDong]}>
					{mapTrangThaiKeHoachHoatDong[val as ETrangThaiKeHoachHoatDong]}
				</Tag>
			),
			fixed: 'right',
			filterType: 'select',
			filterData: Object.values(ETrangThaiKeHoachHoatDong).map((item) => ({
				label: mapTrangThaiKeHoachHoatDong[item],
				value: item,
			})),
			onCell,
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 60,
			fixed: 'right',
			render: (record) => {
				const isChinhSua =
					record?.phongTaiChinhDuyet === ETrangThaiKeHoachHoatDong.CHO_DUYET ||
					record?.phongTaiChinhDuyet === ETrangThaiKeHoachHoatDong.YEU_CAU_DON_VI_CHINH_SUA;

				return (
					<Popover
						placement='left'
						content={
							<>
								<ButtonExtend
									tooltip='Duyệt'
									onClick={() => {
										setRecord(record);
										setVisibleDuyet(true);
										setTrangThaiDuyet(ETrangThaiKeHoachHoatDong.DA_DUYET);
									}}
									disabled={record?.phongTaiChinhDuyet !== ETrangThaiKeHoachHoatDong.CHO_DUYET}
									type='link'
									icon={<CheckOutlined />}
									className='text-success'
								/>
								<ButtonExtend
									onClick={() => {
										setRecord(record);
										setVisibleDuyet(true);
										setTrangThaiDuyet(ETrangThaiKeHoachHoatDong.YEU_CAU_DON_VI_CHINH_SUA);
									}}
									tooltip='Yêu cầu chỉnh sửa'
									disabled={!isChinhSua}
									type='link'
									danger
									icon={<RollbackOutlined />}
								/>

								<ButtonExtend
									disabled={record?.phongTaiChinhDuyet === ETrangThaiKeHoachHoatDong.DA_DUYET}
									onClick={() => {
										setRecord(record);
										setVisibleGuiDuyet(true);
									}}
									tooltip='Gửi lãnh đạo duyệt'
									type='link'
									icon={<SendOutlined />}
								/>

								<ButtonExtend
									tooltip='Tải xuống'
									type='link'
									onClick={() => handleExport(record)}
									icon={<DownloadOutlined />}
								/>

								<ButtonExtend
									tooltip='Chỉnh sửa'
									disabled={!isChinhSua}
									onClick={() => handleEdit(record)}
									type='link'
									icon={<EditOutlined />}
								/>

								<ButtonExtend
									tooltip='Ghi chú nội bộ'
									onClick={() => {
										setRecord(record);
										setVisibleGhiChu(true);
									}}
									type='link'
									icon={<UnorderedListOutlined />}
									className='text-success'
								/>
								<ButtonExtend
									tooltip='Danh sách ý kiến'
									onClick={() => {
										setRecord(record);
										setVisibleYKien(true);
									}}
									type='link'
									icon={
										<div
											style={{
												position: 'relative',
												display: 'inline-block',
												top: -3,
											}}
										>
											<MessageOutlined />
											{record?.thongTinYKienYeuCauChinhSua?.filter(
												(item: any) =>
													item.keHoachHoatDongId === record?._id && item.loaiPhongBan === ELoaiPhongBan.PHONG_TAI_CHINH,
											).length ? (
												<div
													style={{
														fontSize: 12,
														position: 'absolute',
														top: -8,
														right: -11,
														backgroundColor: '#ff4d4f',
														color: 'white',
														borderRadius: 10,
														textAlign: 'center',
														minWidth: 17,
														height: 18,
														fontWeight: 400,
													}}
												>
													{
														record?.thongTinYKienYeuCauChinhSua?.filter(
															(item: any) =>
																item.keHoachHoatDongId === record?._id &&
																item.loaiPhongBan === ELoaiPhongBan.PHONG_TAI_CHINH,
														).length
													}
												</div>
											) : null}
										</div>
									}
								/>
							</>
						}
					>
						<ButtonExtend type='link' icon={<MenuOutlined />} />
					</Popover>
				);
			},
		},
	];

	return (
		<>
			<TableBase
				getData={getData}
				columns={columns}
				params={{ idDotXayDungKeHoachNam: recDotKeHoachNam?._id }}
				dependencies={[page, limit, recDotKeHoachNam?._id, dataUser?.ssoId]}
				Form={CardFormKeHoachHoatDong}
				formProps={{ getData }}
				widthDrawer={1000}
				buttons={{ create: false }}
				modelName='kehoachnam.kehoachhoatdong'
				title='Kế hoạch hoạt động'
			>
				<>
					<Space wrap style={{ marginBottom: 12 }}>
						<SelectDotKeHoachNam
							isSetRecord
							style={{ width: 250 }}
							value={recDotKeHoachNam?._id}
							onChange={(val) => setRecDotKeKhoachNam(danhSach.find((item) => item._id === val))}
						/>
					</Space>
					{dataUser?.donViViTri?.capChucVu === 'Trưởng' || dataUser?.donViViTri?.capChucVu === 'Phó' ? (
						<StatKeHoachHoatDong />
					) : null}
				</>
			</TableBase>
			<ConfirmDuyetKeHoachHoatDong
				visibleForm={visibleDuyet}
				setVisibleForm={setVisibleDuyet}
				trangThai={trangThaiDuyet}
				onOk={() => {
					getData();
					thongKeTrangThaiKinhPhiModel(recDotKeHoachNam?._id ?? '');
				}}
			/>

			<ModalYKienHeHoachHoatDong visibleForm={visibleYKien} setVisibleForm={setVisibleYKien} />

			<Modal
				visible={visibleGhiChu}
				onCancel={() => setVisibleGhiChu(false)}
				title='Ghi chú nội bộ'
				footer={null}
				width={800}
				destroyOnClose
			>
				<YKienNoiBoDuToanPage />
			</Modal>
			<ModalGuiLanhDaoDuyet
				visibleForm={visibleGuiDuyet}
				setVisibleForm={setVisibleGuiDuyet}
				onOk={() => {
					getData();
					thongKeTrangThaiKinhPhiModel(recDotKeHoachNam?._id ?? '');
				}}
			/>
		</>
	);
};

export default KeHoachHoatDongPage;
