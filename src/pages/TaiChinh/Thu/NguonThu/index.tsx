import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Popconfirm, Switch, Tooltip } from 'antd';
import { useModel } from 'umi';
import Form from './components/Form';
import { EMaNguonThuMacDinh } from '@/services/TaiChinh/Thu/constant';

const TaiChinhNguonThu = () => {
	const { getModel, page, limit, handleEdit, deleteModel, kichHoatNguonThuModel, tatKichHoatNguonThuModel } =
		useModel('thu.nguonthu');
	const nguonThuMacDinh = Object.values(EMaNguonThuMacDinh);

	const handleKichHoat = (record: NguonThu.Record) => {
		kichHoatNguonThuModel(record?._id, getModel);
	};

	const handleTatKichHoat = (record: NguonThu.Record) => {
		tatKichHoatNguonThuModel(record?._id, getModel);
	};

	const columns: IColumn<NguonThu.Record>[] = [
		{
			title: 'Mã nguồn thu',
			dataIndex: 'ma',
			align: 'center',
			width: 120,
			filterType: 'string',
		},
		{
			title: 'Tên nguồn thu',
			dataIndex: 'name',
			width: 200,
			filterType: 'string',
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
					disabled={nguonThuMacDinh.includes(record.ma as EMaNguonThuMacDinh)}
					onChange={() => (!record?.kichHoat ? handleKichHoat(record) : handleTatKichHoat(record))}
				/>
			),
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (record: NguonThu.Record) => (
				<>
					<Tooltip title='Chỉnh sửa'>
						<Button onClick={() => handleEdit(record)} type='link' icon={<EditOutlined />} />
					</Tooltip>
					<Tooltip title='Xóa'>
						<Popconfirm
							disabled={record?.kichHoat || nguonThuMacDinh.includes(record.ma as EMaNguonThuMacDinh)}
							onConfirm={() => deleteModel(record._id, getModel)}
							title='Bạn có chắc chắn muốn xóa nguồn thu này?'
							placement='topLeft'
						>
							<Button
								danger
								type='link'
								disabled={record?.kichHoat || nguonThuMacDinh.includes(record.ma as EMaNguonThuMacDinh)}
								icon={<DeleteOutlined />}
							/>
						</Popconfirm>
					</Tooltip>
				</>
			),
		},
	];

	return (
		<TableBase
			columns={columns}
			dependencies={[page, limit]}
			buttons={{ export: true, import: true }}
			modelName='thu.nguonthu'
			title='Nguồn thu'
			Form={Form}
		/>
	);
};

export default TaiChinhNguonThu;
