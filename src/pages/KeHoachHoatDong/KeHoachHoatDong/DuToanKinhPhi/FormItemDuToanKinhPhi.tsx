import ExpandText from '@/components/ExpandText';
import ButtonExtend from '@/components/Table/ButtonExtend';
import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { inputFormat } from '@/utils/utils';
import { DeleteOutlined, EditOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { Modal, Popconfirm } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import FormToChucCongViec from './Form';

const FormItemDuToanKinhPhi = (props: {
	value?: KeHoachNam.IDuToanKinhPhi[];
	onChange?: (data: KeHoachNam.IDuToanKinhPhi[]) => void;
	getData?: () => void;
	disabled?: boolean;
}) => {
	const { record: recKeHoachHoatDong } = useModel('kehoachnam.kehoachhoatdong');
	const { handleEdit, setVisibleForm, visibleForm, getModel, danhSach, setEdit, deleteModel } =
		useModel('kehoachnam.dutoankinhphi');
	const { value = [], onChange, getData: getDataExternal, disabled } = props;
	const [recKinhPhi, setRecKinhPhi] = useState<any>();

	const getData = () => getModel({ keHoachHoatDongNamId: recKeHoachHoatDong?._id });

	useEffect(() => {
		if (recKeHoachHoatDong?._id) getData();
	}, [recKeHoachHoatDong?._id]);

	const onDelete = (index: number) => {
		const data = [...value];
		data.splice(index, 1);
		if (onChange) onChange(data);
	};

	const onAdd = (rec: KeHoachNam.IDuToanKinhPhi) => {
		if (!recKinhPhi?.index) {
			const data = [...value, rec];
			if (onChange) onChange(data);
			setVisibleForm(false);
		} else {
			const data = [...value];
			data.splice(recKinhPhi?.index - 1, 1, rec);
			if (onChange) onChange(data);
			setVisibleForm(false);
		}
	};

	const columns: IColumn<KeHoachNam.IDuToanKinhPhi & { index: number }>[] = [
		{
			title: 'Hoạt động',
			dataIndex: 'hoatDong',
			width: 180,
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: 'DV',
			dataIndex: 'donViTinh',
			align: 'center',
			width: 60,
		},
		{
			title: 'Số lượng',
			dataIndex: 'soLuong',
			align: 'center',
			width: 80,
		},
		{
			title: 'Định mức',
			dataIndex: 'dinhMuc',
			align: 'center',
			width: 80,
			render: (val, rec) => inputFormat(val),
		},
		{
			title: 'Thành tiền',
			align: 'center',
			width: 120,
			render: (val, rec) => <>{inputFormat(rec.dinhMuc * rec.soLuong)} VNĐ</>,
		},
		{
			title: 'Ghi chú',
			dataIndex: 'ghiChu',
			width: 150,
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend
						tooltip='Chỉnh sửa'
						type='link'
						onClick={() => (setRecKinhPhi(rec), handleEdit(rec))}
						icon={<EditOutlined />}
					/>
					<Popconfirm
						onConfirm={() =>
							recKeHoachHoatDong?._id
								? deleteModel(rec?._id, getData).then(() => {
										if (getDataExternal) getDataExternal();
								  })
								: onDelete(rec.index - 1)
						}
						title='Bạn có chắc chắn muốn xóa công việc này?'
						placement='topRight'
					>
						<ButtonExtend tooltip='Xóa' danger type='link' icon={<DeleteOutlined />} />
					</Popconfirm>
				</>
			),
			hide: disabled,
		},
	];

	return (
		<>
			<TableStaticData
				data={recKeHoachHoatDong?._id ? danhSach : value}
				columns={columns}
				size='small'
				addStt
				otherProps={{ pagination: false }}
				hasTotal
			>
				{!disabled ? (
					<ButtonExtend
						icon={<PlusCircleOutlined />}
						onClick={() => {
							setVisibleForm(true);
							setEdit(false);
						}}
						size='small'
						type='primary'
					>
						Thêm mới
					</ButtonExtend>
				) : null}
			</TableStaticData>

			<Modal
				title='Thêm mới dự toán kinh phí'
				visible={visibleForm}
				width={600}
				footer={null}
				onCancel={() => (setVisibleForm(false), setRecKinhPhi(''))}
			>
				<FormToChucCongViec
					onOk={onAdd}
					recKinhPhi={recKinhPhi}
					setRecKinhPhi={setRecKinhPhi}
					getData={() => {
						getData();
						if (getDataExternal) getDataExternal();
					}}
				/>
			</Modal>
		</>
	);
};

export default FormItemDuToanKinhPhi;
