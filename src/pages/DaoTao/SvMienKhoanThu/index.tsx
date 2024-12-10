import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import type { IColumn } from '@/components/Table/typing';
import type { SvMienKhoanThu } from '@/services/DaoTao/SvMienKhoanThu/typing';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Popconfirm } from 'antd';
import { useModel } from 'umi';
import FilterHocKy from '../HocKy/Filter';
import Form from './components/Form';
import ExpandText from '@/components/ExpandText';

const SvMienKhoanThuPage = () => {
	const { page, limit, deleteModel, getModel, handleEdit } = useModel('daotao.svmienkhoanthu');
	const { record: recHocKy } = useModel('daotao.hocky');

	const getData = () => recHocKy?.ma && getModel({ maHocKy: recHocKy.ma });

	const columns: IColumn<SvMienKhoanThu.IRecord>[] = [
		{
			title: 'Mã SV',
			dataIndex: ['sinhVien', 'ma'],
			align: 'center',
			width: 120,
			filterType: 'string',
		},
		{
			title: 'Họ tên',
			dataIndex: ['sinhVien', 'ten'],
			width: 170,
			filterType: 'string',
		},
		{
			title: 'Loại khoản thu được hoãn nộp',
			dataIndex: 'dsMaKhoanThu',
			width: 170,
			render: (val: string[]) => val?.join(', '),
		},
		{
			title: 'Ghi chú',
			dataIndex: 'ghiChu',
			width: 170,
			filterType: 'string',
			render: (val) => val && <ExpandText>{val}</ExpandText>,
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 60,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend tooltip='Chỉnh sửa' onClick={() => handleEdit(rec)} type='link' icon={<EditOutlined />} />
					<Popconfirm
						onConfirm={() => deleteModel(rec._id, getData)}
						title='Bạn có chắc chắn muốn xóa thông tin này?'
						placement='topRight'
					>
						<ButtonExtend tooltip='Xóa' danger type='link' icon={<DeleteOutlined />} />
					</Popconfirm>
				</>
			),
		},
	];

	return (
		<TableBase
			columns={columns}
			dependencies={[page, limit, recHocKy?.ma]}
			getData={getData}
			formProps={{ getData }}
			params={{ maHocKy: recHocKy?.ma }}
			modelName='daotao.svmienkhoanthu'
			title='Sinh viên được hoãn nộp tiền'
			Form={Form}
			buttons={{ import: true, export: true }}
		>
			<div style={{ marginBottom: 12 }}>
				<div style={{ marginBottom: 12 }}>
					Sinh viên được xét hoãn nộp một số loại khoản thu (VD: Học phí...), khi thực hiện xét tư cách dự thi trong học
					kỳ.
				</div>

				<FilterHocKy isSetHocKy />
			</div>
		</TableBase>
	);
};

export default SvMienKhoanThuPage;
