import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import { CheckOutlined, MessageOutlined } from '@ant-design/icons';
import { Space } from 'antd';
import { useModel } from 'umi';
import SelectDotKeHoachNam from '../DotKeHoachNam/Select';
import CardFormKeHoachHoatDong from './components/CardForm';

const KeHoachHoatDongPage = () => {
	const { record: recDotKeHoachNam, setRecord: setRecDotKeKhoachNam, danhSach } = useModel('kehoachnam.dotkehoachnam');
	const { getModel, page, limit, handleView } = useModel('kehoachnam.kehoachhoatdong');

	const getData = () => getModel({ dotKeHoachNamId: recDotKeHoachNam?._id });

	const onCell = (record: KeHoachNam.IKeHoachHoatDong) => ({
		onClick: () => handleView(record),
		style: { cursor: 'pointer' },
	});

	const columns: IColumn<KeHoachNam.IKeHoachHoatDong>[] = [
		{
			title: 'Mã hoạt động',
			dataIndex: 'keHoachNamId',
			width: 120,
			render: (val, rec) => rec.keHoachNam?.maHoatDong,
			// render: (val, rec) =>
			// 	[
			// 		recDotKeHoachNam?.nam,
			// 		rec?.maLinhVucChung,
			// 		rec?.donViDauMoi?.maDonVi,
			// 		`${rec?.thuTuHoatDong}`.padStart(3, '0'),
			// 	].join(''),
			onCell,
		},
		{
			title: 'Tên hoạt động',
			dataIndex: 'keHoachNamId',
			width: 150,
			render: (val, rec) => rec.keHoachNam?.noiDung,
		},
		{
			title: 'Tên kế hoạch',
			dataIndex: 'ten',
			width: 150,
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
		},
		// {
		// 	title: 'Nội dung',
		// 	dataIndex: 'mucTieuYeuCau',
		// 	width: 180,
		// 	render: (val, rec) => <ExpandText>{val}</ExpandText>,
		// 	filterType: 'string',
		// 	onCell,
		// },

		{
			title: 'Đơn vị đầu mối',
			dataIndex: 'keHoachNamId',
			width: 150,
			render: (val, rec) => rec?.keHoachNam?.donViDauMoi?.tenDonVi,
			// filterType: 'customselect',
			// filterCustomSelect: <SelectDonVi multiple />,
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
			render: (val, rec) => (
				<>
					Tháng {rec.keHoachNam?.tuThang}-{rec.keHoachNam?.denThang}
				</>
			),
			onCell,
		},
		{
			title: 'Trạng thái',
			dataIndex: 'trangThai',
			width: 90,
			onCell,
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 120,
			fixed: 'right',
			render: (record) => (
				<>
					<ButtonExtend onClick={() => {}} type='link' icon={<CheckOutlined />} className='text-success' />
					<ButtonExtend onClick={() => {}} type='link' icon={<MessageOutlined />} />
				</>
			),
		},
	];

	return (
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
	);
};

export default KeHoachHoatDongPage;
