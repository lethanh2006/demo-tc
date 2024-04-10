import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import {
	ELoaiPhongBan,
	ETrangThaiLanhDaoDuyet,
	ETrangThaiPhongTaiChinhDuyet,
	colorTrangThaiLanhDaoDuyet,
	colorTrangThaiPhongTaiChinhDuyet,
	mapTrangThaiLanhDaoDuyet,
	mapTrangThaiPhongTaiChinhDuyet,
} from '@/services/KeHoachNam/constants';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import {
	CheckOutlined,
	DownloadOutlined,
	EditOutlined,
	MenuOutlined,
	MessageOutlined,
	RollbackOutlined,
	UnorderedListOutlined,
} from '@ant-design/icons';
import { Popover, Space, Tag } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import SelectDotKeHoachNam from '../DotKeHoachNam/Select';
import CardFormKeHoachHoatDong from './components/CardForm';
import ConfirmDuyetKeHoachHoatDong from './components/ModalDuyet';
import ModalGhiChu from './components/ModalGhiChu';
import ModalYKienHeHoachHoatDong from './components/ModalYKien';
import fileDownload from 'js-file-download';
import { exportKeHoachHoatDong } from '@/services/KeHoachNam';
import SelectDonVi from '@/pages/ToChucNhanSu/DonVi/Select';

const KeHoachHoatDongPage = () => {
	const { record: recDotKeHoachNam, setRecord: setRecDotKeKhoachNam, danhSach } = useModel('kehoachnam.dotkehoachnam');
	const { getModel, page, limit, handleView, handleEdit, setRecord } = useModel('kehoachnam.kehoachhoatdong');
	const [visibleDuyet, setVisibleDuyet] = useState<boolean>(false);
	const [trangThaiDuyet, setTrangThaiDuyet] = useState<ETrangThaiPhongTaiChinhDuyet>();
	const [visibleYKien, setVisibleYKien] = useState<boolean>(false);
	const [visibleGhiChu, setVisibleGhiChu] = useState<boolean>(false);

	const getData = () =>
		getModel(undefined, undefined, undefined, undefined, undefined, `dot/${recDotKeHoachNam?._id}/phong-tai-chinh`);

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
			render: (val, rec) => rec.keHoachNam?.noiDung,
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
			dataIndex: 'donViDauMoi.maDonvi',
			width: 150,
			render: (val, rec) => rec?.donViDauMoi?.tenDonVi,
			filterType: 'customselect',
			filterCustomSelect: <SelectDonVi multiple />,
			onCell,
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
			title: 'Trạng thái lãnh đạo',
			dataIndex: 'lanhDaoDuyet',
			align: 'center',
			width: 130,
			render: (val, rec) => (
				<Tag color={colorTrangThaiLanhDaoDuyet[val as ETrangThaiLanhDaoDuyet]}>
					{mapTrangThaiLanhDaoDuyet[val as ETrangThaiLanhDaoDuyet]}
				</Tag>
			),
			fixed: 'right',
			filterType: 'select',
			filterData: Object.values(ETrangThaiLanhDaoDuyet).map((item) => ({
				label: mapTrangThaiLanhDaoDuyet[item],
				value: item,
			})),
			onCell,
		},
		{
			title: 'Trạng thái phòng TCKT',
			dataIndex: 'phongTaiChinhDuyet',
			align: 'center',
			width: 130,
			render: (val, rec) => (
				<Tag color={colorTrangThaiPhongTaiChinhDuyet[val as ETrangThaiPhongTaiChinhDuyet]}>
					{mapTrangThaiPhongTaiChinhDuyet[val as ETrangThaiPhongTaiChinhDuyet]}
				</Tag>
			),
			fixed: 'right',
			filterType: 'select',
			filterData: Object.values(ETrangThaiPhongTaiChinhDuyet).map((item) => ({
				label: mapTrangThaiPhongTaiChinhDuyet[item],
				value: item,
			})),
			onCell,
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 60,
			fixed: 'right',
			render: (record) => (
				<Popover
					placement='left'
					content={
						<>
							<ButtonExtend
								tooltip='Duyệt'
								onClick={() => {
									setRecord(record);
									setVisibleDuyet(true);
									setTrangThaiDuyet(ETrangThaiPhongTaiChinhDuyet.DA_DUYET);
								}}
								disabled={
									record?.phongTaiChinhDuyet === ETrangThaiPhongTaiChinhDuyet.DU_THAO ||
									record?.phongTaiChinhDuyet === ETrangThaiPhongTaiChinhDuyet.DA_DUYET
								}
								type='link'
								icon={<CheckOutlined />}
								className='text-success'
							/>
							<ButtonExtend
								onClick={() => {
									setRecord(record);
									setVisibleDuyet(true);
									setTrangThaiDuyet(ETrangThaiPhongTaiChinhDuyet.YEU_CAU_CHINH_SUA);
								}}
								tooltip='Yêu cầu chỉnh sửa'
								disabled={
									record?.phongTaiChinhDuyet === ETrangThaiPhongTaiChinhDuyet.DU_THAO ||
									record?.phongTaiChinhDuyet === ETrangThaiPhongTaiChinhDuyet.DA_DUYET
								}
								type='link'
								danger
								icon={<RollbackOutlined />}
							/>

							<ButtonExtend
								tooltip='Tải xuống'
								type='link'
								onClick={() => handleExport(record)}
								icon={<DownloadOutlined />}
							/>

							<ButtonExtend
								disabled={
									record?.phongTaiChinhDuyet === ETrangThaiPhongTaiChinhDuyet.DU_THAO ||
									record?.phongTaiChinhDuyet === ETrangThaiPhongTaiChinhDuyet.DA_DUYET
								}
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
			),
		},
	];

	return (
		<>
			<TableBase
				getData={getData}
				columns={columns}
				params={{ idDotXayDungKeHoachNam: recDotKeHoachNam?._id }}
				dependencies={[page, limit, recDotKeHoachNam?._id]}
				Form={CardFormKeHoachHoatDong}
				formProps={{ getData }}
				widthDrawer={1000}
				buttons={{ create: false }}
				modelName='kehoachnam.kehoachhoatdong'
				title='Kế hoạch hoạt động'
			>
				<Space wrap style={{ marginBottom: 12 }}>
					<SelectDotKeHoachNam
						isSetRecord
						style={{ width: 250 }}
						value={recDotKeHoachNam?._id}
						onChange={(val) => setRecDotKeKhoachNam(danhSach.find((item) => item._id === val))}
					/>
				</Space>
			</TableBase>
			<ConfirmDuyetKeHoachHoatDong
				visibleForm={visibleDuyet}
				setVisibleForm={setVisibleDuyet}
				trangThai={trangThaiDuyet}
				onOk={() => getData()}
			/>

			<ModalYKienHeHoachHoatDong visibleForm={visibleYKien} setVisibleForm={setVisibleYKien} />
			<ModalGhiChu visibleForm={visibleGhiChu} setVisibleForm={setVisibleGhiChu} getData={getData} />
		</>
	);
};

export default KeHoachHoatDongPage;
