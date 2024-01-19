import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import SelectKhoanThu from '@/pages/TaiChinh/Thu/KhoanThu/components/SelectKhoanThu';
import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDaiThanhToan/typing';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Popconfirm, Switch } from 'antd';
import { useModel } from 'umi';
import Form from './components/Form';
import moment from 'moment';

const UuDaiThanhToanPage = () => {
	const { page, limit, deleteModel, handleEdit, putModel } = useModel('danhmuc.uudai');

	const onChangeActive = (rec: UuDaiThanhToan.IRecord, active: boolean) => {
		if (rec._id) putModel(rec._id, { active });
	};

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
			title: 'Loại khoản thu áp dụng',
			dataIndex: 'maKhoanThuApDung',
			width: 150,
			filterType: 'customselect',
			filterCustomSelect: <SelectKhoanThu multiple selectMa />,
			render: (val, rec) => rec.khoanThuApDung?.name ?? val,
		},
		{
			title: 'Giá trị ưu đãi',
			dataIndex: 'phanTramUuDai',
			align: 'center',
			width: 80,
			filterType: 'number',
			sortable: true,
			render: (val) => val && `${val}%`,
		},
		// {
		// 	title: 'Mức phí áp dụng',
		// 	dataIndex: 'mucPhiApDung',
		// 	width: 120,
		// 	align: 'right',
		// 	filterType: 'number',
		// 	sortable: true,
		// 	render: (val, rec) => val && `${inputFormat(val)} VND`,
		// },
		{
			title: 'Thời gian bắt đầu',
			dataIndex: 'thoiGianBatDau',
			align: 'center',
			width: 100,
			filterType: 'date',
			sortable: true,
			render: (val, rec) => val && moment(val).format('DD/MM/YYYY'),
		},
		{
			title: 'Thời gian kết thúc',
			dataIndex: 'thoiGianKetThuc',
			align: 'center',
			width: 100,
			filterType: 'date',
			sortable: true,
			render: (val, rec) => val && moment(val).format('DD/MM/YYYY'),
		},
		{
			title: 'Mô tả',
			dataIndex: 'moTa',
			width: 220,
			render: (val) => val && <ExpandText>{val}</ExpandText>,
		},
		{
			title: 'Trạng thái',
			dataIndex: 'active',
			align: 'center',
			width: 80,
			render: (val, rec) => <Switch checked={!!val} size='small' onChange={(active) => onChangeActive(rec, active)} />,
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
						tooltip='Chỉnh sửa'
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
						<ButtonExtend disabled={rec.active} tooltip='Xóa' danger type='link' icon={<DeleteOutlined />} />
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
