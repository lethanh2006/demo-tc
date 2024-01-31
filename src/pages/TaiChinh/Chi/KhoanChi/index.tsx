import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import type { KhoanChi } from '@/services/TaiChinh/Chi/KhoanChi/typings';
import { EDinhKy } from '@/services/TaiChinh/constant';
import { DeleteOutlined, EditOutlined, MenuOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Divider, Modal, Popconfirm, Popover } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import MucChiPage from '../MucChi';
import SelectNguonChi from '../TaiChinhNguonChi/components/SelectnguonChi';
import Form from './components/Form';

const KhoanChiPage = () => {
	const { setEdit, setVisibleForm, setRecord, getModel, record, page, limit, deleteModel } = useModel('chi.khoanchi');
	const [visibleModal, setVisibleModal] = useState<boolean>(false);

	const handleEdit = (rec: KhoanChi.IRecord) => {
		setRecord(rec);
		setVisibleForm(true);
		setEdit(true);
	};

	const columns: IColumn<KhoanChi.IRecord>[] = [
		{
			title: 'Mã',
			dataIndex: 'ma',
			align: 'center',
			width: 80,
			filterType: 'string',
		},
		{
			title: 'Tên khoản chi',
			dataIndex: 'ten',
			width: 150,
			filterType: 'string',
		},
		{
			title: 'Nguồn chi',
			dataIndex: 'maNguonChi',
			width: 150,
			render: (val, rec) => rec.nguonChi?.ten,
			filterType: 'customselect',
			filterCustomSelect: <SelectNguonChi hasCreate={false} multiple />,
		},
		{
			title: 'Định kỳ',
			dataIndex: 'dinhKy',
			width: 80,
			filterType: 'select',
			filterData: Object.values(EDinhKy),
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 60,
			fixed: 'right',
			render: (val, rec) => (
				<Popover
					placement='left'
					content={
						<>
							<ButtonExtend
								tooltip='Thêm mức chi'
								onClick={() => {
									setRecord(rec);
									setVisibleModal(true);
								}}
								shape={'circle'}
								icon={<PlusOutlined />}
							/>
							<Divider type='vertical' />

							<ButtonExtend
								tooltip='Chỉnh sửa'
								type={'primary'}
								shape={'circle'}
								icon={<EditOutlined />}
								onClick={() => handleEdit(rec)}
							/>
							<Divider type='vertical' />

							<Popconfirm onConfirm={() => deleteModel(rec._id, getModel)} title='Bạn có chắc chắn muốn khoản chi này?'>
								<ButtonExtend tooltip='Xóa' shape={'circle'} icon={<DeleteOutlined />} danger />
							</Popconfirm>
						</>
					}
				>
					<Button type='link' icon={<MenuOutlined />} />
				</Popover>
			),
		},
	];

	return (
		<>
			<TableBase
				columns={columns}
				dependencies={[page, limit]}
				modelName='chi.khoanchi'
				title='Khoản chi'
				Form={Form}
				widthDrawer={600}
			/>

			<Modal
				visible={visibleModal}
				onCancel={() => setVisibleModal(false)}
				footer={null}
				bodyStyle={{ padding: 0 }}
				width={1000}
			>
				<MucChiPage maKhoanChi={record?.ma} />
			</Modal>
		</>
	);
};

export default KhoanChiPage;
