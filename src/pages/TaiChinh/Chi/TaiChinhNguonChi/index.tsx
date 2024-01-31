import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Popconfirm, Switch } from 'antd';
import { useModel } from 'umi';
import Form from './components/Form';

const TaiChinhNguonChi = () => {
	const { handleEdit, getModel, page, limit, deleteModel, kichHoatNguonChiModel, tatKichHoatNguonChiModel } =
		useModel('chi.nguonchi');

	const handleKichHoat = (record: NguonChi.IRecord) => {
		kichHoatNguonChiModel(record?._id, getModel);
	};

	const handleTatKichHoat = (record: NguonChi.IRecord) => {
		tatKichHoatNguonChiModel(record?._id, getModel);
	};

	const columns: IColumn<NguonChi.IRecord>[] = [
		{
			title: 'Mã',
			dataIndex: 'ma',
			align: 'center',
			width: 80,
			filterType: 'string',
		},
		{
			title: 'Tên nguồn chi',
			dataIndex: 'ten',
			width: 150,
			filterType: 'string',
		},
		{
			title: 'Trạng thái',
			dataIndex: 'kichHoat',
			align: 'center',
			width: 60,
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
			width: 60,
			fixed: 'right',
			render: (record: NguonChi.IRecord) => (
				<>
					<ButtonExtend
						tooltip='Chỉnh sửa'
						icon={<EditOutlined />}
						onClick={() => handleEdit(record)}
						type='link'
						disabled={record?.kichHoat}
					/>
					<Popconfirm
						disabled={record?.kichHoat}
						onConfirm={() => deleteModel(record._id)}
						title='Bạn có chắc chắn muốn xóa nguồn chi này?'
						placement='topLeft'
					>
						<ButtonExtend tooltip='Xóa' icon={<DeleteOutlined />} danger type='link' disabled={record?.kichHoat} />
					</Popconfirm>
				</>
			),
		},
	];

	return (
		<TableBase
			columns={columns}
			dependencies={[page, limit]}
			modelName='chi.nguonchi'
			title='Nguồn chi'
			Form={Form}
			widthDrawer={600}
		/>
	);
};

export default TaiChinhNguonChi;
