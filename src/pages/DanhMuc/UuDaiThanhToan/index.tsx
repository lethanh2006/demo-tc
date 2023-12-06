import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDaiThanhToan/typing';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Popconfirm } from 'antd';
import { useModel } from 'umi';
import Form from './components/Form';
import ExpandText from '@/components/ExpandText';
import { ELoaiUuDaiThanhToan, loaiUuDaiThanhToan } from '@/services/DanhMuc/constant';
import SelectKhoanThu from '@/pages/TaiChinh/Thu/KhoanThu/components/SelectKhoanThu';
import { inputFormat } from '@/utils/utils';

const UuDaiThanhToanPage = () => {
	const { page, limit, deleteModel, handleEdit } = useModel('danhmuc.uudai');

	const columns: IColumn<UuDaiThanhToan.IRecord>[] = [
		{
			title: 'Mã',
			dataIndex: 'ma',
			width: 120,
			filterType: 'string',
			sortable: true,
		},
		{
			title: 'Tên ưu đãi',
			dataIndex: 'ten',
			width: 170,
			filterType: 'string',
			sortable: true,
		},
		{
			title: 'Mô tả',
			dataIndex: 'moTa',
			width: 250,
			render: (val) => val && <ExpandText>{val}</ExpandText>,
		},
		{
			title: 'Loại ưu đãi',
			dataIndex: 'loai',
			width: 150,
			filterType: 'select',
			filterData: Object.values(ELoaiUuDaiThanhToan).map((item) => ({ value: item, label: loaiUuDaiThanhToan[item] })),
			render: (val: ELoaiUuDaiThanhToan) => loaiUuDaiThanhToan?.[val],
		},
		{
			title: 'Loại khoản thu áp dụng',
			dataIndex: 'maKhoanThuApDung',
			width: 150,
			filterType: 'customselect',
			filterCustomSelect: <SelectKhoanThu multiple selectMa />,
			render: (val, rec) => rec.khoanThuApDung?.name ?? val,
		},
		{
			title: 'Mức phí áp dụng',
			dataIndex: 'mucPhiApDung',
			width: 120,
			align: 'right',
			filterType: 'number',
			sortable: true,
			render: (val, rec) => val && `${inputFormat(val)} VND`,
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
						onConfirm={() => deleteModel(rec._id)}
						title='Bạn có chắc chắn muốn xóa ngôn ngữ này?'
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
				columns={columns}
				dependencies={[page, limit]}
				modelName='danhmuc.uudai'
				title='Ưu đãi thanh toán'
				Form={Form}
				rowSelection
				deleteMany
				widthDrawer={800}
				buttons={{ import: true, export: true }}
			/>
		</>
	);
};

export default UuDaiThanhToanPage;
