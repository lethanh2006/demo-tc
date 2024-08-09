import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { inputFormat } from '@/utils/utils';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Popconfirm } from 'antd';
import { useModel } from 'umi';
import FormMucChi from './components/Form';

const DanhSachMucChiPage = () => {
	const { record: recChi } = useModel('kehoachnam.chikehoachhoatdong');
	const { getModel, handleEdit, page, limit, deleteModel } = useModel('kehoachnam.danhsachchi');

	const getData = () => {
		getModel({ chiKeHoachHoatDongId: recChi?._id });
	};

	const columns: IColumn<KeHoachNam.IDanhSachChi>[] = [
		{
			title: 'Mức chi',
			dataIndex: 'mucChi',
			width: 150,
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
			filterType: 'string',
		},
		{
			title: 'Trình độ',
			dataIndex: 'trinhDo',
			width: 150,
			filterType: 'string',
		},
		{
			title: 'Hình thức',
			dataIndex: 'hinhThuc',
			width: 150,
			filterType: 'string',
		},
		{
			title: 'Tính chất',
			dataIndex: 'tinhChat',
			width: 120,
			filterType: 'string',
		},
		{
			title: 'Đối tượng',
			dataIndex: 'doiTuong',
			width: 150,
			filterType: 'string',
		},
		{
			title: 'Đơn vị',
			dataIndex: 'donVi',
			width: 150,
			filterType: 'string',
		},
		{
			title: 'Định mức',
			dataIndex: 'dinhMuc',
			align: 'center',
			width: 120,
			render: (val, rec) => val && `${inputFormat(val)} VNĐ`,
			filterType: 'number',
			sortable: true,
		},
		{
			title: 'Ghi chú',
			dataIndex: 'ghiChu',
			width: 220,
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend tooltip='Chỉnh sửa' type='link' onClick={() => handleEdit(rec)} icon={<EditOutlined />} />
					<Popconfirm
						onConfirm={() => deleteModel(rec._id, getData)}
						title='Bạn có chắc chắn muốn xóa công việc này?'
						placement='topRight'
					>
						<ButtonExtend tooltip='Xóa' danger type='link' icon={<DeleteOutlined />} />
					</Popconfirm>
				</>
			),
		},
	];

	return (
		<>
			<TableBase
				getData={getData}
				columns={columns}
				params={{ chiKeHoachHoatDongId: recChi?._id }}
				dependencies={[page, limit, recChi?._id]}
				modelName='kehoachnam.danhsachchi'
				title='Mức chi'
				Form={FormMucChi}
				formProps={{ getData }}
				widthDrawer={800}
				hideCard
				// buttons={{ import: true, export: true }}
			/>
		</>
	);
};

export default DanhSachMucChiPage;
