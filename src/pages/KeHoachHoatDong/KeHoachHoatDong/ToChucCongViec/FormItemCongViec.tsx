import ExpandText from '@/components/ExpandText';
import ButtonExtend from '@/components/Table/ButtonExtend';
import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { DeleteOutlined, EditOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { Modal, Popconfirm } from 'antd';
import moment from 'moment';
import { useEffect } from 'react';
import { useModel } from 'umi';
import FormToChucCongViec from './Form';

const FormItemToChucCongViec = (props: {
	value?: any[];
	onChange?: (data: any[]) => void;
	getData?: () => void;
	disabled?: boolean;
}) => {
	const { record: recKeHoachHoatDong } = useModel('kehoachnam.kehoachhoatdong');
	const {
		handleEdit,
		setVisibleForm,
		visibleForm,
		getAllModel,
		danhSach,
		edit,
		setEdit,
		deleteModel,
		handleView,
		record,
		setRecord,
		setIsView,
		isView,
	} = useModel('kehoachnam.tochuccongviec');
	const { value = [], onChange, getData: getDataExternal, disabled } = props;

	const getData = () => getAllModel(undefined, undefined, { keHoachHoatDongNamId: recKeHoachHoatDong?._id });

	useEffect(() => {
		if (recKeHoachHoatDong?._id) getData();
	}, [recKeHoachHoatDong?._id]);

	const onDelete = (index: number) => {
		const data = [...value];
		data.splice(index, 1);
		if (onChange) onChange(data);
	};

	const onAdd = (rec: any) => {
		if (!record?.index) {
			const data = [...value, rec];
			if (onChange) onChange(data);
			setVisibleForm(false);
		} else {
			const data = [...value];
			data.splice(record?.index - 1, 1, rec);
			if (onChange) onChange(data);
			setVisibleForm(false);
		}
	};

	const onCell = (rec: KeHoachNam.IToChucCongViec) => ({
		onClick: () => handleView(rec),
		style: { cursor: 'pointer' },
	});

	const columns: IColumn<KeHoachNam.IToChucCongViec & { index: number }>[] = [
		{
			title: 'Tên công việc',
			dataIndex: 'ten',
			width: 120,
			filterType: 'string',
			onCell,
		},
		{
			title: 'Đơn vị đầu mối',
			dataIndex: 'donViDauMoi',
			width: 150,
			render: (val, rec) => rec.donViDauMoi?.tenDonVi,
			onCell,
		},
		{
			title: 'Cá nhân phụ trách',
			dataIndex: 'caNhanPhuTrach',
			width: 150,
			render: (val, rec) => rec.caNhanPhuTrach?.ten,
			onCell,
		},
		{
			title: 'Thời gian hoàn thành',
			dataIndex: 'thoiGianKetThuc',
			width: 120,
			render: (val, rec) => val && moment(val).format('DD/MM/YYYY'),
			filterType: 'date',
			sortable: true,
			onCell,
		},
		{
			title: 'Yêu cầu, kết quả chính cần đạt',
			dataIndex: 'thongTinYeuCauCanDat',
			width: 150,
			render: (val, rec) => <ExpandText>{val?.map((item: any) => item?.yeuCauCanDat).join(', ')}</ExpandText>,
			filterType: 'string',
			onCell,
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
			<div className='fw500'>Tổ chức các công việc cụ thể</div>

			<TableStaticData
				data={recKeHoachHoatDong?._id ? danhSach : value}
				columns={columns}
				size='small'
				addStt
				otherProps={{ pagination: true }}
				hasTotal
			>
				{!disabled ? (
					<ButtonExtend
						icon={<PlusCircleOutlined />}
						onClick={() => {
							setRecord({} as KeHoachNam.IToChucCongViec);
							setEdit(false);
							setIsView(false);
							setVisibleForm(true);
						}}
						size='small'
						type='primary'
					>
						Thêm mới
					</ButtonExtend>
				) : null}
			</TableStaticData>

			<Modal
				title={`${edit ? 'Chỉnh sửa' : isView ? 'Chi tiết' : 'Thêm mới'} công việc`}
				visible={visibleForm}
				width={600}
				footer={null}
				onCancel={() => setVisibleForm(false)}
			>
				<FormToChucCongViec
					onOk={onAdd}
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
