import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { EOperatorType } from '@/components/Table/constant';
import { type IColumn } from '@/components/Table/typing';
import SelectLinhVucChiTiet from '@/pages/DanhMuc/LinhVuc/SelectLinhVucChiTiet';
import SelectLinhVucChung from '@/pages/DanhMuc/LinhVuc/SelectLinhVucChung';
import SelectDonVi from '@/pages/ToChucNhanSu/DonVi/Select';
import SelectAllNhanSu from '@/pages/ToChucNhanSu/NhanSu/SelectAllNhanSu';
import {
	colorTrangThaiLanhDaoDuyetKHN,
	colorTrangThaiPhongTaiChinhKHN,
	ETrangThaiLanhDaoDuyetKHN,
	ETrangThaiPhongTaiChinhKHN,
	mapNameTrangThaiLanhDaoDuyetKHN,
	mapNameTrangThaiPhongTaiChinhKHN,
} from '@/services/KeHoachNam/constants';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { CheckOutlined, MenuOutlined, RollbackOutlined, UserOutlined } from '@ant-design/icons';
import { Card, Checkbox, Popover, Space, Tag } from 'antd';
import { useState } from 'react';
import { useIntl, useModel } from 'umi';
import SelectDotKeHoachNam from '../DotKeHoachNam/Select';
import ModalGuiChuyenVien from '../KeHoachHoatDong/components/ModalChuyenVien';
import Form from './components/Form';
import ConfirmDuyetKeHoachNam from './components/ModalDuyet';
import StatKeHoachNam from './components/Stat';

const KeHoachNamPage = () => {
	const intl = useIntl();
	const { record: recDotKeHoachNam, setRecord: setRecDotKeKhoachNam, danhSach } = useModel('kehoachnam.dotkehoachnam');
	const { getModel, page, limit, setRecord, handleView } = useModel('kehoachnam.kehoachnam');
	const { setVisibleGuiChuyenVien } = useModel('kehoachnam.kehoachhoatdong');
	const [visibleDuyet, setVisibleDuyet] = useState<boolean>(false);
	const [trangThaiDuyet, setTrangThaiDuyet] = useState<ETrangThaiPhongTaiChinhKHN>();

	const getData = () =>
		getModel(
			{
				idDotXayDungKeHoachNam: recDotKeHoachNam?._id,
			},
			[
				{
					active: true,
					field: 'keHoachNamPhongBan',
					values: [true as any],
					operator: EOperatorType.NOT_EQUAL,
				},
				{
					active: true,
					field: 'yeuCauNguonKinhPhi',
					values: [false as any],
					operator: EOperatorType.NOT_EQUAL,
				},
			],
			{
				thuTuHoatDong: 1,
			},
		);

	const onCell = (rec: KeHoachNam.IRecord) => ({
		onClick: () => handleView(rec),
		style: { cursor: 'pointer' },
	});

	const columns: IColumn<any>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.mahoatdong' }),
			dataIndex: 'maHoatDong',
			width: 120,
			filterType: 'string',
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.linhvucchung' }),
			dataIndex: 'maLinhVucChung',
			width: 120,
			render: (val, rec) => rec?.linhVucChung?.ten,
			filterType: 'customselect',
			filterCustomSelect: <SelectLinhVucChung multiple selectMa />,
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.linhvucchitiet' }),
			dataIndex: 'maLinhVucChiTiet',
			width: 180,
			render: (val, rec) => rec?.linhVucChiTiet?.ten,
			filterType: 'customselect',
			filterCustomSelect: <SelectLinhVucChiTiet multiple selectMa />,
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.tenkehoachchuyenmon' }),
			dataIndex: 'noiDung',
			width: 180,
			filterType: 'string',
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.canboxuly' }),
			dataIndex: 'thongTinChuyenVienDuyet.ssoId',
			align: 'center',
			width: 150,
			render: (val, rec) => rec?.thongTinChuyenVienDuyet?.hoTen ?? '--',
			filterType: 'customselect',
			filterCustomSelect: <SelectAllNhanSu condition={{ maDonViChinh: '08' }} multiple />,
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.thoigian' }),
			dataIndex: 'tuThang',
			align: 'center',
			width: 120,
			render: (val, rec) => (
				<>
					{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.thang' })} {val}-{rec.denThang}
				</>
			),
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.donvidauMoi' }),
			dataIndex: 'donViDauMoi.maDonVi',
			width: 150,
			render: (val, rec) => rec?.donViDauMoi?.tenDonVi,
			filterType: 'customselect',
			filterCustomSelect: <SelectDonVi multiple />,
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.donviphoihop' }),
			dataIndex: 'donViPhoiHop',
			width: 150,
			render: (val, rec) => (
				<ExpandText>
					{[val?.map((e: any) => e?.tenDonVi)?.join(', '), rec?.donViPhoiHopKhac]
						?.filter((e) => typeof e === 'string' && !!e?.trim())
						?.join(', ')}
				</ExpandText>
			),
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.nguonkinhphi' }),
			dataIndex: 'yeuCauNguonKinhPhi',
			align: 'center',
			width: 100,
			render: (val, rec) => <Checkbox checked={!!val} />,
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.yeucauchitiet' }),
			dataIndex: 'danhSachYeuCau',
			width: 250,
			render: (val, rec) => (
				<ExpandText>
					{rec?.danhSachYeuCau?.map((item: any) => (
						<>
							- {item.noiDung} <br />
						</>
					))}
				</ExpandText>
			),
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.dinhkem' }),
			dataIndex: 'url',
			align: 'center',
			width: 120,
			render: (val, rec) =>
				val && (
					<a href={val} target='_blank' rel='noreferrer'>
						{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.xemtep' })}
					</a>
				),
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.ghichunoibo' }),
			dataIndex: 'ghiChu',
			width: 180,
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.trangthaikehoach' }),
			dataIndex: 'lanhDaoDuyet',
			align: 'center',
			width: 130,
			render: (val, rec) => (
				<Tag
					style={{ whiteSpace: 'normal', wordWrap: 'break-word', textAlign: 'center' }}
					color={colorTrangThaiLanhDaoDuyetKHN[val as ETrangThaiLanhDaoDuyetKHN]}
				>
					{mapNameTrangThaiLanhDaoDuyetKHN[val as ETrangThaiLanhDaoDuyetKHN]}
				</Tag>
			),
			fixed: 'right',
			filterType: 'select',
			filterData: Object.values(ETrangThaiLanhDaoDuyetKHN).map((item) => ({
				value: item,
				label: mapNameTrangThaiLanhDaoDuyetKHN[item],
			})),
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.trangthaidutoan' }),
			dataIndex: 'phongKeToanDuyet',
			align: 'center',
			width: 130,
			render: (val, rec) => (
				<Tag
					style={{ whiteSpace: 'normal', wordWrap: 'break-word', textAlign: 'center' }}
					color={colorTrangThaiPhongTaiChinhKHN[val as ETrangThaiPhongTaiChinhKHN]}
				>
					{mapNameTrangThaiPhongTaiChinhKHN[val as ETrangThaiPhongTaiChinhKHN]}
				</Tag>
			),
			fixed: 'right',
			filterType: 'select',
			filterData: Object.values(ETrangThaiPhongTaiChinhKHN)?.map((item) => ({
				value: item,
				label: mapNameTrangThaiPhongTaiChinhKHN[item],
			})),
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.thaotac' }),
			align: 'center',
			width: 60,
			fixed: 'right',
			render: (record: KeHoachNam.IRecord) => {
				const isDuyet = record?.phongKeToanDuyet === ETrangThaiPhongTaiChinhKHN.CHO_PHONG_TAI_CHINH_DUYET;

				const isYKien = isDuyet || record?.phongKeToanDuyet === ETrangThaiPhongTaiChinhKHN.YEU_CAU_CHINH_SUA;

				return (
					<Popover
						placement='left'
						content={
							<>
								<ButtonExtend
									onClick={() => {
										setRecord(record);
										setVisibleDuyet(true);
										setTrangThaiDuyet(ETrangThaiPhongTaiChinhKHN.DA_DUYET);
									}}
									tooltip={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.duyet' })}
									disabled={!isDuyet}
									type='link'
									icon={<CheckOutlined />}
									className='text-success'
								/>
								<ButtonExtend
									onClick={() => {
										setRecord(record);
										setVisibleDuyet(true);
										setTrangThaiDuyet(ETrangThaiPhongTaiChinhKHN.YEU_CAU_CHINH_SUA);
									}}
									tooltip={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.yeucauchinhsua' })}
									disabled={!isYKien}
									type='link'
									danger
									icon={<RollbackOutlined />}
								/>

								<ButtonExtend
									tooltip={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.phancongxuly' })}
									onClick={() => {
										setRecord(record);
										setVisibleGuiChuyenVien(true);
									}}
									type='link'
									icon={<UserOutlined />}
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
		<Card title={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.kehoachnam.title' })}>
			<Space wrap style={{ marginBottom: 12 }}>
				<SelectDotKeHoachNam
					isSetRecord
					style={{ width: 250 }}
					value={recDotKeHoachNam?._id}
					onChange={(val) => setRecDotKeKhoachNam(danhSach.find((item) => item._id === val))}
				/>

				<span>
					{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.trangthaibgd' })}:{' '}
					{recDotKeHoachNam?.banGiamDocDuyet ? (
						<Tag color='green'>{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.daduyet' })}</Tag>
					) : (
						<Tag color='blue'>{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.chuaduyet' })}</Tag>
					)}
				</span>
			</Space>

			<div style={{ marginBottom: 12 }}>
				<StatKeHoachNam />
			</div>

			<TableBase
				getData={getData}
				columns={columns}
				params={{ idDotXayDungKeHoachNam: recDotKeHoachNam?._id }}
				dependencies={[page, limit, recDotKeHoachNam?._id]}
				modelName='kehoachnam.kehoachnam'
				title={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.kehoachnam.title' })}
				Form={Form}
				formProps={{ getData }}
				widthDrawer={1000}
				buttons={{ create: false }}
				hideCard
				destroyModal
			/>

			<ModalGuiChuyenVien isKeHoachNam onOk={() => getData()} />

			<ConfirmDuyetKeHoachNam
				visibleForm={visibleDuyet}
				setVisibleForm={setVisibleDuyet}
				onOk={() => getData()}
				trangThai={trangThaiDuyet}
			/>
		</Card>
	);
};

export default KeHoachNamPage;
