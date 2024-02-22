import ExpandText from '@/components/ExpandText';
import ButtonExtend from '@/components/Table/ButtonExtend';
import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { DeleteOutlined, EditOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { Modal, Popconfirm } from 'antd';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import FormToChucCongViec from './Form';

const FormItemToChucCongViec = (props: {
	value?: any[];
	onChange?: (data: any[]) => void;
	getData?: () => void;
	disabled?: boolean;
}) => {
	const { record: recKeHoachHoatDong } = useModel('kehoachnam.kehoachhoatdong');
	const { handleEdit, setVisibleForm, visibleForm, getModel, danhSach, setEdit, deleteModel } =
		useModel('kehoachnam.tochuccongviec');
	const { value = [], onChange, getData: getDataExternal, disabled } = props;
	const [recCongViec, setRecCongViec] = useState<any>();

	const getData = () => getModel({ keHoachHoatDongNamId: recKeHoachHoatDong?._id });

	useEffect(() => {
		if (recKeHoachHoatDong?._id) getData();
	}, [recKeHoachHoatDong?._id]);

	const onDelete = (index: number) => {
		const data = [...value];
		data.splice(index, 1);
		if (onChange) onChange(data);
	};

	const onAdd = (rec: any) => {
		if (!recCongViec?.index) {
			const data = [...value, rec];
			if (onChange) onChange(data);
			setVisibleForm(false);
		} else {
			const data = [...value];
			data.splice(recCongViec?.index - 1, 1, rec);
			if (onChange) onChange(data);
			setVisibleForm(false);
		}
	};

	const columns: IColumn<KeHoachNam.IToChucCongViec & { index: number }>[] = [
		{
			title: 'Tên công việc',
			dataIndex: 'ten',
			width: 120,
		},
		{
			title: 'Đơn vị đầu mối',
			dataIndex: 'donViDauMoi',
			width: 150,
			render: (val, rec) => rec.donViDauMoi?.tenDonVi,
		},
		{
			title: 'Cá nhân phụ trách',
			dataIndex: 'caNhanPhuTrach',
			width: 150,
			render: (val, rec) => rec.caNhanPhuTrach?.ten,
		},
		{
			title: 'Thời gian hoàn thành',
			dataIndex: 'thoiGianBatDau',
			width: 120,
			render: (val, rec) => val && moment(val).format('DD/MM/YYYY'),
		},
		{
			title: 'Yêu cầu, kết quả chính cần đạt',
			dataIndex: 'yeuCauCanDat',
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
						onClick={() => (setRecCongViec(rec), handleEdit(rec))}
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
			<div className='fw500' style={{ marginTop: 8, marginBottom: 8 }}>
				Tổ chức các công việc cụ thể
			</div>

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
				title='Thêm mới công việc'
				visible={visibleForm}
				width={600}
				footer={null}
				onCancel={() => (setVisibleForm(false), setRecCongViec(''))}
			>
				<FormToChucCongViec
					onOk={onAdd}
					recCongViec={recCongViec}
					setRecCongViec={setRecCongViec}
					getData={() => {
						getData();
						if (getDataExternal) getDataExternal();
					}}
				/>
			</Modal>
		</>
	);
};

export default FormItemToChucCongViec;
