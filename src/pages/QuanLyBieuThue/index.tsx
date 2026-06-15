import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { IColumn } from '@/components/Table/typing';
import FormThemMoi from '@/pages/QuanLyBieuThue/components/Form';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Popconfirm, Popover } from 'antd';
import { useIntl, useModel } from 'umi';
import TableBacThue from './components/FormItemBacThue';

const Bangluong = () => {
	const intl = useIntl();
	const { getModel, handleEdit, deleteModel } = useModel('quanlybacthue.quanlybacthue');

	const columns: IColumn<QuanLyBieuThue.IRecord>[] = [
		{
			title: intl.formatMessage({ id: 'bieuthue.field.nam' }),
			dataIndex: 'nam',
			width: 60,
			sortable: true,
		},
		{
			title: intl.formatMessage({ id: 'bieuthue.field.giamtru' }),
			width: 120,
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
			render: (record: QuanLyBieuThue.IRecord) => (
				<>
					<ButtonExtend
						tooltip={intl.formatMessage({ id: 'global.button.chinhsua' })}
						onClick={() => handleEdit(record)}
						type='link'
						icon={<EditOutlined />}
					/>

					<Popconfirm
						onConfirm={() => deleteModel(record._id, getModel)}
						title={intl.formatMessage({ id: 'bangluong.confirm.delete' })}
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
				Form={FormThemMoi}
				title={intl.formatMessage({ id: 'bieuthue.title' })}
				modelName={'quanlybacthue.quanlybacthue'}
				columns={columns}
			/>
		</>
	);
};
export default Bangluong;
