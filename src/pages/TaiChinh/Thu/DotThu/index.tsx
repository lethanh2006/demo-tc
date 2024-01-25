import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import { exportDotThu } from '@/services/TaiChinh/Thu/DotThu/dotthu';
import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import { currencyFormat } from '@/utils/utils';
import { DeleteOutlined, EditOutlined, MenuOutlined, PieChartOutlined, PrinterOutlined } from '@ant-design/icons';
import { Button, Popconfirm, Popover, Switch, Tag } from 'antd';
import fileDownload from 'js-file-download';
import moment from 'moment';
import { useState } from 'react';
import { useModel } from 'umi';
import Form from './components/Form';
import ModalThongKeDotThu from './components/ModalThongKeDotThu';

const TaiChinhDotThu = () => {
	const { setRecord, getModel, page, limit, deleteModel, kichHoatDotThuModel, tatKichHoatDotThuModel, handleEdit } =
		useModel('thu.dotthu');
	const [visibleModal, setVisibleModal] = useState<boolean>(false);

	const handleKichHoat = (record: DotThu.Record) => kichHoatDotThuModel(record?._id, getModel);

	const handleTatKichHoat = (record: DotThu.Record) => tatKichHoatDotThuModel(record?._id, getModel);

	const handleExport = async (record: DotThu.Record) => {
		try {
			const res = await exportDotThu(record?._id);
			if (res) {
				fileDownload(res?.data, `TongHopThongTinThu_${moment().format('DDMMYYYY')}.xlsx`);
			}
		} catch (e) {}
	};

	const handleReport = (record: DotThu.Record) => {
		setRecord(record);
		setVisibleModal(true);
	};

	const columns: IColumn<DotThu.Record>[] = [
		{
			title: 'Tên đợt thu',
			dataIndex: 'tenDot',
			width: 180,
			filterType: 'string',
		},
		{
			title: 'Nguồn thu',
			dataIndex: 'danhSachNguonThu',
			render: (val: NguonThu.Record[]) => val?.map((item) => item.name)?.join(', '),
			width: 140,
		},
		{
			title: 'Loại khoản thu',
			dataIndex: 'danhSachKhoanThu',
			render: (val: KhoanThu.Record[]) => val?.map((item) => <div key={item._id}>- {item.name}</div>),
			width: 180,
		},
		{
			title: 'Mức thu',
			dataIndex: 'danhSachMucThu',
			width: 220,
			render: (val: MucThu.Record[]) => (
				<ExpandText>
					{val?.map((item) => (
						<div key={item._id}>
							- {item.name} ({currencyFormat(item.unitAmount)} {item.currency})
						</div>
					))}
				</ExpandText>
			),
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
		},
		{
			title: 'Trạng thái',
			width: 150,
			render: (val, rec) =>
				moment().isAfter(moment(rec.thoiGianKetThuc)) ? (
					<Tag color='orange'>Đã kết thúc</Tag>
				) : moment().isBefore(moment(rec.thoiGianBatDau)) ? (
					<Tag color='yellow'>Chưa bắt đầu</Tag>
				) : rec.kichHoat ? (
					<Tag color='green'>Đang diễn ra</Tag>
				) : (
					<Tag color='blue'>Đang trong thời gian</Tag>
				),
			align: 'center',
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
			render: (record: DotThu.Record) => (
				<>
					<Popover
						content={
							<>
								<ButtonExtend
									tooltip='Thống kê'
									type='link'
									className='text-success'
									onClick={() => handleReport(record)}
									icon={<PieChartOutlined />}
								/>
								<ButtonExtend
									tooltip='In thông tin thu'
									type='link'
									className='text-warning'
									onClick={() => handleExport(record)}
									// disabled={record?.kichHoat || moment().isAfter(record.thoiGianBatDau)}
									icon={<PrinterOutlined />}
								/>
							</>
						}
						placement='top'
					>
						<Button type='link' icon={<MenuOutlined />} />
					</Popover>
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
				widthDrawer={600}
			/>

			<ModalThongKeDotThu visible={visibleModal} setVisible={setVisibleModal} />
		</>
	);
};

export default TaiChinhDotThu;
