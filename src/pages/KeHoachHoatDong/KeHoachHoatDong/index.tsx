import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import { ELoaiPhongBan, ETrangThaiKeHoachHoatDong } from '@/services/KeHoachNam/constants';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { CheckOutlined, EditOutlined, MenuOutlined, MessageOutlined, RollbackOutlined } from '@ant-design/icons';
import { Popover, Select, Space, Tag } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import SelectDotKeHoachNam from '../DotKeHoachNam/Select';
import CardFormKeHoachHoatDong from './components/CardForm';
import ConfirmDuyetKeHoachHoatDong from './components/ModalDuyet';
import ModalYKienHeHoachHoatDong from './components/ModalYKien';

const KeHoachHoatDongPage = () => {
	const { record: recDotKeHoachNam, setRecord: setRecDotKeKhoachNam, danhSach } = useModel('kehoachnam.dotkehoachnam');
	const { getModel, page, limit, handleView, handleEdit, setRecord } = useModel('kehoachnam.kehoachhoatdong');
	const [visibleDuyet, setVisibleDuyet] = useState<boolean>(false);
	const [trangThaiDuyet, setTrangThaiDuyet] = useState<ETrangThaiKeHoachHoatDong>();
	const [visibleYKien, setVisibleYKien] = useState<boolean>(false);

	const getData = () =>
		getModel(undefined, undefined, undefined, undefined, undefined, `dot/${recDotKeHoachNam?._id}/phong-tai-chinh`);

	const onCell = (record: KeHoachNam.IKeHoachHoatDong) => ({
		onClick: () => handleView(record),
		style: { cursor: 'pointer' },
	});

	const columns: IColumn<KeHoachNam.IKeHoachHoatDong>[] = [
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
			title: 'Đơn vị đầu mối',
			dataIndex: 'keHoachNamId',
			width: 150,
			render: (val, rec) => rec?.keHoachNam?.donViDauMoi?.tenDonVi,
			onCell,
		},
		{
			title: 'Đơn vị phối hợp',
			dataIndex: 'keHoachNamId',
			width: 150,
			render: (val, rec) => (
				<ExpandText>
					{[rec.keHoachNam?.donViPhoiHop?.map((e: any) => e?.tenDonVi)?.join(', '), rec?.keHoachNam?.donViPhoiHopKhac]
						?.filter((e) => typeof e === 'string' && !!e?.trim())
						?.join(', ')}
				</ExpandText>
			),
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
			render: (val, rec) =>
				val ? (
					<Tag color='green'>Lãnh đạo duyệt</Tag>
				) : rec?.trangThai === ETrangThaiKeHoachHoatDong.DU_THAO ? (
					<>
						<Tag color='yellow'>Dự thảo</Tag> <br />
						{rec?.thongTinYKienYeuCauChinhSua?.[rec?.thongTinYKienYeuCauChinhSua?.length - 1]?.loaiPhongBan ===
						ELoaiPhongBan.LANH_DAO ? (
							<i style={{ fontSize: 13 }}>(Yêu cầu chỉnh sửa)</i>
						) : null}
					</>
				) : (
					<Tag color='blue'>Chờ duyệt</Tag>
				),
			fixed: 'right',
			filterType: 'customselect',
			filterCustomSelect: (
				<Select
					mode='multiple'
					placeholder='Chọn trạng thái'
					options={[
						{ value: false, label: 'Chờ duyệt' },
						{ value: true, label: 'Lãnh đạo duyệt' },
					]}
					showArrow
				/>
			),
			onCell,
		},
		{
			title: 'Trạng thái phòng TCKT',
			dataIndex: 'phongTaiChinhDuyet',
			align: 'center',
			width: 130,
			render: (val, rec) =>
				val ? (
					<Tag color='green'>Phòng TCKT duyệt</Tag>
				) : rec?.trangThai === ETrangThaiKeHoachHoatDong.DU_THAO ? (
					<>
						<Tag color='yellow'>Dự thảo</Tag> <br />
						{rec?.thongTinYKienYeuCauChinhSua?.[rec?.thongTinYKienYeuCauChinhSua?.length - 1]?.loaiPhongBan ===
						ELoaiPhongBan.PHONG_TAI_CHINH ? (
							<i style={{ fontSize: 13 }}>(Yêu cầu chỉnh sửa)</i>
						) : null}
					</>
				) : (
					<Tag color='blue'>Chờ duyệt</Tag>
				),
			fixed: 'right',
			filterType: 'customselect',
			filterCustomSelect: (
				<Select
					mode='multiple'
					placeholder='Chọn trạng thái'
					options={[
						{ value: false, label: 'Chờ duyệt' },
						{ value: true, label: 'Phòng TCKT duyệt' },
					]}
					showArrow
				/>
			),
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
									setTrangThaiDuyet(ETrangThaiKeHoachHoatDong.PHONG_TAI_CHINH_DUYET);
								}}
								disabled={record.phongTaiChinhDuyet || record?.trangThai === ETrangThaiKeHoachHoatDong.DU_THAO}
								type='link'
								icon={<CheckOutlined />}
								className='text-success'
							/>
							<ButtonExtend
								onClick={() => {
									setRecord(record);
									setVisibleDuyet(true);
									setTrangThaiDuyet(ETrangThaiKeHoachHoatDong.DU_THAO);
								}}
								tooltip='Yêu cầu chỉnh sửa'
								disabled={record.phongTaiChinhDuyet}
								type='link'
								danger
								icon={<RollbackOutlined />}
							/>
							<ButtonExtend
								disabled={record.phongTaiChinhDuyet || record?.trangThai === ETrangThaiKeHoachHoatDong.DU_THAO}
								onClick={() => handleEdit(record)}
								type='link'
								icon={<EditOutlined />}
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
		</>
	);
};

export default KeHoachHoatDongPage;
