import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import SelectKhoanThu from '@/pages/TaiChinh/Thu/KhoanThu/components/SelectKhoanThu';
import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDaiThanhToan/typing';
import { ELoaiUuDaiThanhToan, loaiUuDaiThanhToan } from '@/services/DanhMuc/constant';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Popconfirm, Switch } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';
import Form from './components/Form';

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
			title: 'Giá trị ưu đãi',
			dataIndex: 'phanTramUuDai',
			align: 'center',
			width: 80,
			filterType: 'number',
			sortable: true,
			render: (val) => val && `${val}%`,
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
