import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import { DeleteOutlined, EditOutlined, MenuOutlined, PieChartOutlined, PrinterOutlined } from '@ant-design/icons';
import { Button, Divider, Popconfirm, Popover, Switch, Tooltip } from 'antd';
import moment from 'moment';
import { useState } from 'react';
import { useModel } from 'umi';
import Form from './components/Form';
import ModalThongKeDotThu from './components/ModalThongKeDotThu';
import { currencyFormat, getFilenameHeader } from '@/utils/utils';
import ExpandText from '@/components/ExpandText';
import { exportDotThu } from '@/services/TaiChinh/Thu/DotThu/dotthu';
import fileDownload from 'js-file-download';
import SelectKhoanChi from "@/pages/TaiChinh/Chi/KhoanChi/components/SelectKhoanChi";
import SelectnguonThu from "@/pages/TaiChinh/Thu/TaiChinhNguonThu/components/SelectnguonThu";

const TaiChinhDotThu = () => {
	const {
		setEdit,
		setVisibleForm,
		setRecord,
		getModel,
		page,
		limit,
		deleteModel,
		kichHoatDotThuModel,
		tatKichHoatDotThuModel,
	} = useModel('dotthu');
	const [visibleModal, setVisibleModal] = useState<boolean>(false);

	const handleKichHoat = (record: DotThu.Record) => kichHoatDotThuModel(record?._id, getModel);

	const handleTatKichHoat = (record: DotThu.Record) => tatKichHoatDotThuModel(record?._id, getModel);

	const handleEdit = (record: DotThu.Record) => {
		setRecord(record);
		setVisibleForm(true);
		setEdit(true);
	};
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
			align: 'center',
			render: (val: NguonThu.Record[]) => val?.map((item) => item.name)?.join(', '),
			width: 100,
      filterType:'customselect',
      filterCustomSelect: <SelectnguonThu hasCreate={false} multiple />,
		},
		{
			title: 'Loại khoản thu',
			dataIndex: 'danhSachKhoanThu',
			render: (val: KhoanThu.Record[]) => val?.map((item) => <div key={item._id}>- {item.name}</div>),
			width: 220,
		},
		{
			title: 'Mức thu',
			dataIndex: 'danhSachMucThu',
			// align: 'center',
			render: (val: MucThu.Record[]) => {
				return (
					<ExpandText>
						{val?.map((item) => (
							<div key={item._id}>
								- {item.name} ({currencyFormat(item.unitAmount)} {item.currency})
							</div>
						))}
					</ExpandText>
				);
			},
		},
		{
			title: 'Thời gian',
			width: 220,
			align: 'center',
			render: (val, rec) =>
				[moment(rec.thoiGianBatDau).format('DD/MM/YYYY'), moment(rec.thoiGianKetThuc).format('DD/MM/YYYY')].join(' - '),
		},
		{
			title: 'Trạng thái',
			dataIndex: 'kichHoat',
			align: 'center',
			width: 100,
			render: (val, record) => (
				<Switch
					checked={record?.kichHoat}
					size='small'
					onChange={
						!record?.kichHoat
							? () => {
									handleKichHoat(record);
							  }
							: () => {
									handleTatKichHoat(record);
							  }
					}
				/>
			),
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 80,
			fixed: 'right',
			render: (record: DotThu.Record) => (
				<Popover
					content={
						<>
							<Tooltip title='Thống kê'>
                <Button
                  shape='circle'
                  onClick={() => handleReport(record)}
                  icon={<PieChartOutlined />}
                />
							</Tooltip>
							<Divider type='vertical' />
							<Tooltip title='Chỉnh sửa'>
								<Button
									shape='circle'
                  type={'primary'}
									onClick={() => handleEdit(record)}
									// disabled={record?.kichHoat || moment().isAfter(record.thoiGianBatDau)}
									icon={<EditOutlined />}
								/>
							</Tooltip>
							<Divider type='vertical' />
							<Tooltip title='Xóa'>
								<Popconfirm
									disabled={record?.kichHoat || moment().isAfter(record.thoiGianBatDau)}
									onConfirm={() => deleteModel(record._id, getModel)}
									title='Bạn có chắc chắn muốn xóa đợt thu này?'
									placement='topLeft'
								>
									<Button
										danger
										shape='circle'
										icon={<DeleteOutlined />}
										disabled={record?.kichHoat || moment().isAfter(record.thoiGianBatDau)}
									/>
								</Popconfirm>
							</Tooltip>
							<Divider type='vertical' />
							<Tooltip title='In thông tin thu'>
								<Button
									// type='link'
									shape='circle'
									onClick={() => handleExport(record)}
									// disabled={record?.kichHoat || moment().isAfter(record.thoiGianBatDau)}
									icon={<PrinterOutlined />}
								/>
							</Tooltip>
						</>
					}
					placement='left'
				>
					<Button type={'link'} icon={<MenuOutlined />}></Button>
				</Popover>
			),
		},
	];

	return (
		<>
			<TableBase
				otherProps={{ scroll: { x: 1500 } }}
				columns={columns}
				dependencies={[page, limit]}
				modelName='dotthu'
				title='Đợt thu'
				Form={Form}
			/>
			<ModalThongKeDotThu visible={visibleModal} setVisible={setVisibleModal} />
		</>
	);
};

export default TaiChinhDotThu;
