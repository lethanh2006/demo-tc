import TableBase from '@/components/Table';
import { IColumn } from '@/components/Table/typing';
import { DMBangLuong } from '@/services/DanhMuc/LoaiBangLuong/typing';
import FormThemMoi from '@/pages/DanhMuc/BangLuong/components/Form';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Checkbox, Popconfirm, Switch } from 'antd';
import { useModel } from 'umi';

const Bangluong = () => {
	const { handleEdit, deleteModel, handleChangeStatus, handleView } = useModel('danhmuc.loaibangluong');

	const onCell = (rec: DMBangLuong.IRecord) => ({
		onClick: () => {
			handleView(rec);
		},
		style: { cursor: 'pointer' },
	});

	const columns: IColumn<DMBangLuong.IRecord>[] = [
		{
			title: 'Mã',
			dataIndex: 'ma',
			width: 80,
			filterType: 'string',
			onCell,
		},
		{
			title: 'Tên phụ cấp',
			dataIndex: 'tenPhuCap',
			width: 120,
			filterType: 'string',
			onCell,
		},
		{
			title: 'Loại phụ cấp',
			dataIndex: 'tenLoaiPhuCap',
			width: 120,
			filterType: 'string',
			onCell,
		},
		{
			title: 'Khấu trừ',
			dataIndex: 'khauTru',
			width: 60,
      align:'center',
			onCell,
			render: (val) => <Checkbox checked={val} />,
		},
		{
			title: 'Trạng thái',
			dataIndex: 'active',
			width: 80,
			align: 'center',
			render: (val, recordVal) => {
				return <Switch checked={val} onChange={(value) => handleChangeStatus(recordVal?._id, value)} />;
			},
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend
						disabled={rec.active}
						tooltip={rec?.active ? 'Trạng thái đang kích hoạt không được sửa bản ghi' : 'Chỉnh sửa'}
						onClick={() => handleEdit(rec)}
						type='link'
						icon={<EditOutlined />}
					/>
					<Popconfirm
						disabled={rec.active}
						onConfirm={() => deleteModel(rec._id)}
						title='Bạn có chắc chắn muốn xóa ưu đãi này?'
						placement='topRight'
					>
						<ButtonExtend
							disabled={rec.active}
							tooltip={rec?.active ? 'Trạng thái đang kích hoạt không được xoá bản ghi' : 'Xoá'}
							danger
							type='link'
							icon={<DeleteOutlined />}
						/>
					</Popconfirm>
				</>
			),
		},
	];
	return (
		<>
			<TableBase
				widthDrawer={1000}
				Form={FormThemMoi}
				title={'Danh mục lương'}
				modelName={'danhmuc.loaibangluong'}
				columns={columns}
			/>
		</>
	);
};
export default Bangluong;
