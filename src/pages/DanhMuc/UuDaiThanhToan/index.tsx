import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import SelectNamHoc from '@/pages/DaoTao/NamHoc/Select';
import SelectKhoanThu from '@/pages/TaiChinh/Thu/KhoanThu/components/Select';
import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDai/typing';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Card, Popconfirm, Switch } from 'antd';
import { useModel } from 'umi';
import Form from './components/Form';

const UuDaiThanhToanPage = () => {
	const { getModel, page, limit, deleteModel, handleEdit, putModel } = useModel('danhmuc.uudai');
	const { record: recNamHoc, setRecord: setNamHoc, danhSach: danhSachNamHoc } = useModel('daotao.namhoc');

	const getData = () => {
		if (recNamHoc?.ma) getModel({ maNamHoc: recNamHoc?.ma });
	};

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
		<Card title='Ưu đãi thanh toán'>
			<div style={{ marginBottom: 12 }}>
				<SelectNamHoc
					selectMa
					isSetRecord
					style={{ width: 250 }}
					value={recNamHoc?.ma}
					onChange={(val) => setNamHoc(danhSachNamHoc.find((item) => item.ma === val))}
				/>
			</div>
			<TableBase
				getData={getData}
				columns={columns}
				dependencies={[page, limit, recNamHoc?._id]}
				modelName='danhmuc.uudai'
				title='Ưu đãi thanh toán'
				Form={Form}
				formProps={{ getData }}
				rowSelection
				deleteMany
				widthDrawer={800}
				buttons={{ import: true, export: true }}
				hideCard
			/>
		</Card>
	);
};

export default UuDaiThanhToanPage;
