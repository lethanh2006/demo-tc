import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { EOperatorType } from '@/components/Table/constant';
import { type IColumn } from '@/components/Table/typing';
import SelectLinhVucChiTiet from '@/pages/DanhMuc/LinhVuc/SelectLinhVucChiTiet';
import SelectLinhVucChung from '@/pages/DanhMuc/LinhVuc/SelectLinhVucChung';
import SelectDonVi from '@/pages/ToChucNhanSu/DonVi/Select';
import SelectAllNhanSu from '@/pages/ToChucNhanSu/NhanSu/SelectAllNhanSu';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { UserOutlined } from '@ant-design/icons';
import { Card, Space } from 'antd';
import { useModel } from 'umi';
import SelectDotKeHoachNam from '../DotKeHoachNam/Select';
import ModalGuiChuyenVien from '../KeHoachHoatDong/components/ModalChuyenVien';
import Form from './components/Form';
import StatKeHoachNam from './components/Stat';

const KeHoachNamPage = () => {
	const { record: recDotKeHoachNam, setRecord: setRecDotKeKhoachNam, danhSach } = useModel('kehoachnam.dotkehoachnam');
	const { getModel, page, limit, setRecord, handleView } = useModel('kehoachnam.kehoachnam');
	const { setVisibleGuiChuyenVien } = useModel('kehoachnam.kehoachhoatdong');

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
					field: 'maNguonKinhPhi',
					values: [[] as any],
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
			title: 'Mã hoạt động',
			dataIndex: 'maHoatDong',
			width: 120,
			filterType: 'string',
			render: (val, rec) =>
				[
					recDotKeHoachNam?.nam,
					rec?.maLinhVucChung,
					rec?.donViDauMoi?.maDonVi,
					`${rec?.thuTuHoatDong}`.padStart(3, '0'),
				].join(''),
			onCell,
		},
		{
			title: 'Lĩnh vực chung',
			dataIndex: 'maLinhVucChung',
			width: 120,
			render: (val, rec) => rec?.linhVucChung?.ten,
			filterType: 'customselect',
			filterCustomSelect: <SelectLinhVucChung multiple selectMa />,
			onCell,
		},
		{
			title: 'Lĩnh vực chi tiết',
			dataIndex: 'maLinhVucChiTiet',
			width: 180,
			render: (val, rec) => rec?.linhVucChiTiet?.ten,
			filterType: 'customselect',
			filterCustomSelect: <SelectLinhVucChiTiet multiple selectMa />,
			onCell,
		},
		{
			title: 'Tên kế hoạch chuyên môn',
			dataIndex: 'noiDung',
			width: 180,
			filterType: 'string',
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: 'Cán bộ xử lý',
			dataIndex: 'thongTinChuyenVienDuyet.ssoId',
			align: 'center',
			width: 150,
			render: (val, rec) => rec?.thongTinChuyenVienDuyet?.hoTen ?? '--',
			filterType: 'customselect',
			filterCustomSelect: <SelectAllNhanSu condition={{ maDonViChinh: '08' }} multiple />,
			onCell,
		},
		{
			title: 'Thời gian',
			dataIndex: 'tuThang',
			align: 'center',
			width: 120,
			render: (val, rec) => (
				<>
					Tháng {val}-{rec.denThang}
				</>
			),
			onCell,
		},
		{
			title: 'Đơn vị đầu mối',
			dataIndex: 'donViDauMoi.maDonVi',
			width: 150,
			render: (val, rec) => rec?.donViDauMoi?.tenDonVi,
			filterType: 'customselect',
			filterCustomSelect: <SelectDonVi multiple />,
			onCell,
		},
		{
			title: 'Đơn vị phối hợp',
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
			title: 'Nguồn kinh phí',
			dataIndex: 'maNguonKinhPhi',
			width: 180,
			render: (val, rec) => <ExpandText>{rec?.nguonKinhPhi?.map((item: any) => item.ten).join(', ')}</ExpandText>,
			// filterType: 'customselect',
			// filterCustomSelect: <SelectNguonKinhPhi multiple selectMa />,
			onCell,
		},
		{
			title: 'Yêu cầu chi tiết',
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
			title: 'Đính kèm',
			dataIndex: 'url',
			align: 'center',
			width: 120,
			render: (val, rec) =>
				val && (
					<a href={val} target='_blank' rel='noreferrer'>
						Xem tệp
					</a>
				),
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 60,
			fixed: 'right',
			render: (record: KeHoachNam.IRecord) => (
				<ButtonExtend
					tooltip='Phân công xử lý'
					onClick={() => {
						setRecord(record);
						setVisibleGuiChuyenVien(true);
					}}
					type='link'
					icon={<UserOutlined />}
				/>
			),
		},
	];

	return (
		<Card title='Kế hoạch năm'>
			<Space wrap style={{ marginBottom: 12 }}>
				<SelectDotKeHoachNam
					isSetRecord
					style={{ width: 250 }}
					value={recDotKeHoachNam?._id}
					onChange={(val) => setRecDotKeKhoachNam(danhSach.find((item) => item._id === val))}
				/>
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
				title='Kế hoạch năm'
				Form={Form}
				formProps={{ getData }}
				widthDrawer={1000}
				buttons={{ create: false }}
				hideCard
				destroyModal
			/>

			<ModalGuiChuyenVien
				isKeHoachNam
				onOk={() => {
					getData();
					// thongKeTrangThaiKinhPhiModel(recDotKeHoachNam?._id ?? '');
				}}
			/>
		</Card>
	);
};

export default KeHoachNamPage;
