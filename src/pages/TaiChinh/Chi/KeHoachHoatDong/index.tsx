import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Popconfirm } from 'antd';
import { useModel } from 'umi';
import ModalChiKHHD from './components/ModalForm';

const KeHoachHoatDongChi = () => {
	const { handleEdit, page, limit, deleteModel } = useModel('kehoachnam.chikehoachhoatdong');

	const columns: IColumn<KeHoachNam.IChiKeHoachHoatDong>[] = [
		{
			title: 'Tên hoạt động',
			dataIndex: 'tenKeHoach',
			width: 220,
			filterType: 'string',
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 60,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend tooltip='Chỉnh sửa' type='link' icon={<EditOutlined />} onClick={() => handleEdit(rec)} />

					<Popconfirm title='Bạn có chắc chắn muốn thông tin này?' onConfirm={() => deleteModel(rec._id)}>
						<ButtonExtend tooltip='Xóa' type='link' icon={<DeleteOutlined />} danger />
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
				modelName='kehoachnam.chikehoachhoatdong'
				title='Chi kế hoạch hoạt động'
				Form={ModalChiKHHD}
				widthDrawer={1000}
			/>
		</>
	);
};

export default KeHoachHoatDongChi;
