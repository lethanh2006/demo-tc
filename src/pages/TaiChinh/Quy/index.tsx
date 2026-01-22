import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import { inputFormat } from '@/utils/utils';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Popconfirm, Tooltip } from 'antd';
import { useIntl, useModel } from 'umi';
import Form from './components/Form';

const QuyTaiChinhPage = () => {
	const { setEdit, setVisibleForm, setRecord, getModel, page, limit, deleteModel } = useModel('quytaichinh');
	const intl = useIntl();

	const handleEdit = (record: QuyTaiChinh.Record) => {
		setRecord(record);
		setVisibleForm(true);
		setEdit(true);
	};

	const columns: IColumn<QuyTaiChinh.Record>[] = [
		{
			title: intl.formatMessage({ id: 'quy.ma' }),
			dataIndex: 'maKhoanTrichLapQuy',
			align: 'center',
			width: 120,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'quy.ten' }),
			dataIndex: 'tenKhoanTrichQuy',
			width: 150,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'quy.nam' }),
			dataIndex: 'namTaiChinh',
			align: 'center',
			width: 80,
		},
		{
			title: intl.formatMessage({ id: 'quy.soTien' }),
			dataIndex: 'soTienQuy',
			width: 80,
			render: (val, recordVal) => `${inputFormat(recordVal?.soTienQuy)} VNĐ`,
		},
		{
			title: intl.formatMessage({ id: 'quy.thaotac' }),
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (record: QuyTaiChinh.Record) => (
				<>
					<Tooltip title={intl.formatMessage({ id: 'global.button.chinhsua' })}>
						<Button onClick={() => handleEdit(record)} type='link' icon={<EditOutlined />} />
					</Tooltip>
					<Tooltip title={intl.formatMessage({ id: 'global.button.dong' })}>
						<Popconfirm
							onConfirm={() => deleteModel(record._id, getModel)}
							title={intl.formatMessage({ id: 'quy.confirm.delete' })}
							placement='topLeft'
						>
							<Button danger type='link' icon={<DeleteOutlined />} />
						</Popconfirm>
					</Tooltip>
				</>
			),
		},
	];

	return (
		<TableBase
			columns={columns}
			dependencies={[page, limit]}
			modelName='quytaichinh'
			title={intl.formatMessage({ id: 'quy.header' })}
			Form={Form}
			widthDrawer={600}
		/>
	);
};

export default QuyTaiChinhPage;
