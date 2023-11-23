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
import { Button, Divider, Popconfirm, Popover, Switch } from 'antd';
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
			width: 150,
			filterType: 'string',
		},
		{
			title: 'Nguồn thu',
			dataIndex: 'danhSachNguonThu',
			render: (val: NguonThu.Record[]) => val?.map((item) => item.name)?.join(', '),
			width: 120,
		},
		{
			title: 'Loại khoản thu',
			dataIndex: 'danhSachKhoanThu',
			render: (val: KhoanThu.Record[]) => val?.map((item) => <div key={item._id}>- {item.name}</div>),
			width: 200,
		},
		{
			title: 'Mức thu',
			dataIndex: 'danhSachMucThu',
			width: 350,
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
			width: 140,
			align: 'center',
			render: (val, rec) =>
				[moment(rec.thoiGianBatDau).format('DD/MM/YYYY'), moment(rec.thoiGianKetThuc).format('DD/MM/YYYY')].join(' - '),
		},
		{
			title: 'Trạng thái',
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
			width: 60,
			fixed: 'right',
			render: (record: DotThu.Record) => (
				<Popover
					content={
						<>
							<ButtonExtend
								tooltip='Thống kê'
								shape='circle'
								onClick={() => handleReport(record)}
								icon={<PieChartOutlined />}
							/>
							<Divider type='vertical' />
							<ButtonExtend
								tooltip='In thông tin thu'
								shape='circle'
								onClick={() => handleExport(record)}
								// disabled={record?.kichHoat || moment().isAfter(record.thoiGianBatDau)}
								icon={<PrinterOutlined />}
							/>
							<Divider type='vertical' />
							<ButtonExtend
								tooltip='Chỉnh sửa'
								shape='circle'
								type='primary'
								onClick={() => handleEdit(record)}
								// disabled={record?.kichHoat || moment().isAfter(record.thoiGianBatDau)}
								icon={<EditOutlined />}
							/>
							<Divider type='vertical' />
							<Popconfirm
								disabled={record?.kichHoat || moment().isAfter(record.thoiGianBatDau)}
								onConfirm={() => deleteModel(record._id, getModel)}
								title='Bạn có chắc chắn muốn xóa đợt thu này?'
								placement='topLeft'
							>
								<ButtonExtend
									tooltip='Xóa'
									danger
									shape='circle'
									icon={<DeleteOutlined />}
									disabled={record?.kichHoat || moment().isAfter(record.thoiGianBatDau)}
								/>
							</Popconfirm>
						</>
					}
					placement='left'
				>
					<Button type='link' icon={<MenuOutlined />} />
				</Popover>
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
