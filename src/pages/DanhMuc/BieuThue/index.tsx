import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { IColumn } from '@/components/Table/typing';
import FormDanhMucBieuThue from '@/pages/DanhMuc/BieuThue/components/FormBieuThue';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Popconfirm, Popover } from 'antd';
import { useIntl, useModel } from 'umi';
import TableBacThue from './components/TableBacThue';

const DanhMucBieuThue = () => {
	const intl = useIntl();
	const { edit, getModel, handleEdit, deleteModel } = useModel('danhmuc.bieuthue');

	const columns: IColumn<DanhMucBieuThue.IRecord>[] = [
		{
			title: intl.formatMessage({ id: 'bieuthue.field.nam' }),
			dataIndex: 'nam',
			width: 100,
			sortable: true,
		},
		{
			title: intl.formatMessage({ id: 'bieuthue.field.giamtru' }),
			width: 200,
			children: [
				{
					title: intl.formatMessage({ id: 'bieuthue.field.giamtru.banthan' }),
					dataIndex: 'dinhMucGiamTruCaNhan',
					width: 100,
				},
				{
					title: intl.formatMessage({ id: 'bieuthue.field.giamtru.phuthuoc' }),
					dataIndex: 'dinhMucGiamTruNguoiPhuThuoc',
					width: 100,
				},
			],
		},
		{
			title: intl.formatMessage({ id: 'bieuthue.field.bacthue' }),
			width: 80,
			dataIndex: 'bacThue',
			render: (_, record) => (
				<Popover
					trigger='hover'
					placement='left'
					content={<TableBacThue data={record.bacThue} readOnly />}
					title={intl.formatMessage({ id: 'bieuthue.title.detail' })}
					styles={{
						body: {
							width: 350,
							padding: 8,
						},
					}}
				>
					<Button type='link'>{record?.bacThue?.length || 0} bậc</Button>
				</Popover>
			),
		},
		{
			title: intl.formatMessage({ id: 'bieuthue.field.thaotac' }),
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (record: DanhMucBieuThue.IRecord) => (
				<>
					<ButtonExtend
						tooltip={intl.formatMessage({ id: 'global.button.chinhsua' })}
						onClick={() => handleEdit(record)}
						type='link'
						icon={<EditOutlined />}
					/>

					<Popconfirm
						onConfirm={() => {
							deleteModel(record._id, getModel);
							console.log(record._id);
						}}
						title={intl.formatMessage({ id: 'bieuthue.confirm.delete' })}
						placement='topRight'
					>
						<ButtonExtend
							tooltip={intl.formatMessage({ id: 'global.button.xoa' })}
							danger
							type='link'
							icon={<DeleteOutlined />}
						/>
					</Popconfirm>
				</>
			),
		},
	];
	return (
		<>
			<TableBase
				widthDrawer={1000}
				Form={FormDanhMucBieuThue}
				title={intl.formatMessage({ id: 'bieuthue.title' })}
				modelName={'danhmuc.bieuthue'}
				modalTitle={
					edit
						? intl.formatMessage({ id: 'bieuthue.chinhsuabieuthue' })
						: intl.formatMessage({ id: 'bieuthue.themmoibieuthue' })
				}
				columns={columns}
			/>
		</>
	);
};
export default DanhMucBieuThue;
