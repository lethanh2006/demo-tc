import ExpandText from '@/components/ExpandText';
import ButtonExtend from '@/components/Table/ButtonExtend';
import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
import { DeleteOutlined, EditOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { Modal, Popconfirm } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import FormYeuCauKeHoachNam from './Form';

const FormItemYeuCauKeHoachNam = (props: { value?: any; onChange?: (data: any) => void; disabled?: boolean }) => {
	const { value = [], onChange, disabled } = props;
	const { record: recKeHoachNam } = useModel('kehoachnam.kehoachnam');
	const { visibleForm, setVisibleForm, handleEdit, getModel, danhSach, deleteModel, setEdit, setRecord, loading } =
		useModel('kehoachnam.yeucaukehoachnam');
	const [recYeuCau, setRecYeuCau] = useState<any>();

	const getData = () => getModel({ idKeHoachNam: recKeHoachNam?._id });

	useEffect(() => {
		if (recKeHoachNam?._id) getData();
	}, [recKeHoachNam?._id]);

	const onDelete = (index: number) => {
		const data = [...value];
		data.splice(index, 1);
		if (onChange) onChange(data);
	};

	const onAdd = (rec: any) => {
		if (!recYeuCau?.index) {
			const data = [...value, rec];
			if (onChange) onChange(data);
			setVisibleForm(false);
		} else {
			const data = [...value];
			data.splice(recYeuCau?.index - 1, 1, rec);
			if (onChange) onChange(data);
			setVisibleForm(false);
		}
	};

	const columns: IColumn<any & { index: number }>[] = [
		{
			title: 'Nội dung',
			dataIndex: 'noiDung',
			width: 250,
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: 'Kết quả cần đạt',
			dataIndex: 'ketQuaCanDat',
			width: 230,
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
						disabled={disabled}
						tooltip='Chỉnh sửa'
						type='link'
						onClick={() => (setRecYeuCau(rec), handleEdit(rec))}
						icon={<EditOutlined />}
					/>
					<Popconfirm
						onConfirm={() => (recKeHoachNam?._id ? deleteModel(rec?._id, getData) : onDelete(rec.index - 1))}
						title='Bạn có chắc chắn muốn xóa yêu cầu này?'
						placement='topRight'
					>
						<ButtonExtend disabled={disabled} tooltip='Xóa' danger type='link' icon={<DeleteOutlined />} />
					</Popconfirm>
				</>
			),
		},
	];

	return (
		<>
			<div className='fw500' style={{ marginTop: 8, marginBottom: 8 }}>
				Yêu cầu, đầu ra chủ yếu (KPIs)
			</div>

			<TableStaticData
				loading={loading}
				data={recKeHoachNam?._id ? danhSach : value}
				columns={columns}
				size='small'
				addStt
				otherProps={{ pagination: false }}
			>
				<ButtonExtend
					disabled={disabled}
					type='primary'
					icon={<PlusCircleOutlined />}
					onClick={() => {
						setVisibleForm(true);
						setEdit(false);
						setRecord(undefined);
					}}
					size='small'
				>
					Thêm mới
				</ButtonExtend>
			</TableStaticData>

			<Modal
				title='Thêm mới yêu cầu'
				visible={visibleForm}
				width={600}
				footer={null}
				onCancel={() => setVisibleForm(false)}
			>
				<FormYeuCauKeHoachNam
					onOk={onAdd}
					recYeuCau={recYeuCau}
					setRecYeuCau={setRecYeuCau}
					getData={() => {
						getData();
					}}
				/>
			</Modal>
		</>
	);
};

export default FormItemYeuCauKeHoachNam;
