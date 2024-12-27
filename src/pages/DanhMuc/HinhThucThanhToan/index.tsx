import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import type { HinhThucThanhToan } from '@/services/DanhMuc/HinhThucThanhToan/typing';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Popconfirm, Switch } from 'antd';
import { useModel } from 'umi';
import Form from './components/Form';

const HinhThucThanhToanPage = () => {
	const { page, limit, deleteModel, handleEdit, putModel } = useModel('danhmuc.hinhthucthanhtoan');

	const onChangeActive = (rec: HinhThucThanhToan.IRecord, isMacDinh: boolean) => {
		if (rec._id) putModel(rec._id, { ...rec, isMacDinh });
	};

	const columns: IColumn<HinhThucThanhToan.IRecord>[] = [
		{
			title: 'Tên ngân hàng',
			dataIndex: 'maNganHang',
			width: 170,
			filterType: 'string',
		},
		{
			title: 'Tên tài khoản',
			dataIndex: 'tenNganHang',
			width: 170,
			filterType: 'string',
		},
		{
			title: 'Loại thanh toán',
			dataIndex: 'loaiKenhThanhToan',
			align: 'center',
			width: 100,
		},
		{
			title: 'Mặc định',
			dataIndex: 'isMacDinh',
			align: 'center',
			width: 80,
			render: (val, rec) => <Switch checked={!!val} size='small' onChange={(active) => onChangeActive(rec, active)} />,
		},
		{
			title: 'Hướng dẫn TT',
			dataIndex: 'huongDanThanhToan',
			align: 'center',
			width: 120,
			render: (val, rec) =>
				val && (
					<a href={val} target='_blank' rel='noreferrer'>
						Xem chi tiết
					</a>
				),
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend tooltip='Chỉnh sửa' onClick={() => handleEdit(rec)} type='link' icon={<EditOutlined />} />
					<Popconfirm
						disabled={rec.isMacDinh}
						onConfirm={() => deleteModel(rec._id)}
						title='Bạn có chắc chắn muốn xóa hình thức này?'
						placement='topRight'
					>
						<ButtonExtend disabled={rec.isMacDinh} tooltip='Xóa' danger type='link' icon={<DeleteOutlined />} />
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
				modelName='danhmuc.hinhthucthanhtoan'
				title='Hình thức thanh toán'
				Form={Form}
				widthDrawer={800}
			/>
		</>
	);
};

export default HinhThucThanhToanPage;
