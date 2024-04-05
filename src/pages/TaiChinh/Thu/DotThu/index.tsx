import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import { currencyFormat } from '@/utils/utils';
import { DeleteOutlined, EditOutlined, PieChartOutlined } from '@ant-design/icons';
import { Popconfirm, Switch, Tag } from 'antd';
import moment from 'moment';
import { useState } from 'react';
import { useModel } from 'umi';
import Form from './components/Form';
import ModalThongKeDotThu from './components/ModalThongKeDotThu';

const TaiChinhDotThu = () => {
	const { setRecord, getModel, page, limit, deleteModel, kichHoatDotThuModel, tatKichHoatDotThuModel, handleEdit } =
		useModel('thu.dotthu');
	const [visibleModal, setVisibleModal] = useState<boolean>(false);

	const handleKichHoat = (record: DotThu.IRecord) => kichHoatDotThuModel(record?._id, getModel);

	const handleTatKichHoat = (record: DotThu.IRecord) => tatKichHoatDotThuModel(record?._id, getModel);

	const handleReport = (record: DotThu.IRecord) => {
		setRecord(record);
		setVisibleModal(true);
	};

	const onCell = (rec: DotThu.IRecord) => ({
		onClick: () => handleReport(rec),
		style: { cursor: 'pointer' },
	});

	const columns: IColumn<DotThu.IRecord>[] = [
		{
			title: 'Tên đợt thu',
			dataIndex: 'tenDot',
			width: 180,
			filterType: 'string',
			onCell,
		},
		{
			title: 'Nguồn thu',
			dataIndex: 'danhSachNguonThu',
			render: (val: NguonThu.IRecord[]) => val?.map((item) => item.name)?.join(', '),
			width: 140,
			onCell,
		},
		{
			title: 'Loại khoản thu',
			dataIndex: 'danhSachKhoanThu',
			render: (val: KhoanThu.IRecord[]) => (
				<ExpandText>
					{val?.map((item) => (
						<div key={item._id}>- {item.name}</div>
					))}
				</ExpandText>
			),
			width: 180,
			onCell,
		},
		{
			title: 'Mức thu',
			dataIndex: 'danhSachMucThu',
			width: 180,
			render: (val: MucThu.IRecord[]) => (
				<ExpandText>
					{val?.map((item) => (
						<div key={item._id}>
							- {item.name} ({currencyFormat(item.unitAmount)} {item.currency})
						</div>
					))}
				</ExpandText>
			),
			onCell,
		},
		{
			title: 'Thời gian',
			width: 150,
			align: 'center',
			render: (val, rec) =>
				rec.thoiGianBatDau ? (
					[
						moment(rec.thoiGianBatDau).format('HH:mm DD/MM/YYYY'),
						moment(rec.thoiGianKetThuc).format('HH:mm DD/MM/YYYY'),
					].join(' - ')
				) : (
					<i style={{ color: 'red' }}>Chưa có thời gian</i>
				),
			onCell,
		},
		{
			title: 'Trạng thái',
			width: 150,
			render: (val, rec) =>
				rec.thoiGianBatDau && rec.thoiGianKetThuc ? (
					moment().isAfter(moment(rec.thoiGianKetThuc)) ? (
						<Tag color='orange'>Đã kết thúc</Tag>
					) : moment().isBefore(moment(rec.thoiGianBatDau)) ? (
						<Tag color='yellow'>Chưa bắt đầu</Tag>
					) : rec.kichHoat ? (
						<Tag color='green'>Đang diễn ra</Tag>
					) : (
						<Tag color='blue'>Đang trong thời gian</Tag>
					)
				) : null,
			align: 'center',
			onCell,
		},
		{
			title: 'Kích hoạt',
			dataIndex: 'kichHoat',
			align: 'center',
			width: 80,
			render: (val, record) => (
				<Switch
					checked={record?.kichHoat}
					size='small'
					onChange={() => (!record?.kichHoat ? handleKichHoat(record) : handleTatKichHoat(record))}
				/>
			),
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 120,
			fixed: 'right',
			render: (record: DotThu.IRecord) => (
				<>
					<ButtonExtend
						tooltip='Thống kê'
						type='link'
						className='text-success'
						onClick={() => handleReport(record)}
						icon={<PieChartOutlined />}
					/>
					<ButtonExtend
						tooltip='Chỉnh sửa'
						type='link'
						onClick={() => handleEdit(record)}
						// disabled={record?.kichHoat || moment().isAfter(record.thoiGianBatDau)}
						icon={<EditOutlined />}
					/>
					<Popconfirm
						disabled={record?.kichHoat || moment().isAfter(record.thoiGianBatDau)}
						onConfirm={() => deleteModel(record._id, getModel)}
						title='Bạn có chắc chắn muốn xóa đợt thu này?'
						placement='topRight'
					>
						<ButtonExtend
							tooltip='Xóa'
							danger
							type='link'
							icon={<DeleteOutlined />}
							disabled={record?.kichHoat || moment().isAfter(record.thoiGianBatDau)}
						/>
					</Popconfirm>
				</>
			),
		},
	];

	return (
		<>
			<TableBase
				columns={columns}
				dependencies={[page, limit]}
				modelName='thu.dotthu'
				title='Đợt thu'
				Form={Form}
				widthDrawer={800}
			/>

			<ModalThongKeDotThu visible={visibleModal} setVisible={setVisibleModal} />
		</>
	);
};

export default TaiChinhDotThu;
