import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import { maNguonThuCoDinh } from '@/services/TaiChinh/Thu/constant';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Popconfirm, Switch, Tooltip } from 'antd';
import { useIntl, useModel } from 'umi';
import Form from './components/Form';

const TaiChinhNguonThu = () => {
	const { getModel, page, limit, handleEdit, deleteModel, kichHoatNguonThuModel, tatKichHoatNguonThuModel } =
		useModel('thu.nguonthu');
	const intl = useIntl();

	const handleKichHoat = (record: NguonThu.IRecord) => {
		kichHoatNguonThuModel(record?._id, getModel);
	};

	const handleTatKichHoat = (record: NguonThu.IRecord) => {
		tatKichHoatNguonThuModel(record?._id, getModel);
	};

	const columns: IColumn<NguonThu.IRecord>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinthu.nguonthu.manguonthu' }),
			dataIndex: 'ma',
			width: 120,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.nguonthu.tennguonthu' }),
			dataIndex: 'name',
			width: 200,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.nguonthu.trangthai' }),
			dataIndex: 'kichHoat',
			align: 'center',
			width: 100,
			render: (val, record) => (
				<Switch
					checked={record?.kichHoat}
					size='small'
					disabled={maNguonThuCoDinh.includes(record.ma)}
					onChange={() => (!record?.kichHoat ? handleKichHoat(record) : handleTatKichHoat(record))}
				/>
			),
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.nguonthu.thaotac' }),
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (record: NguonThu.IRecord) => (
				<>
					<Tooltip title={intl.formatMessage({ id: 'global.button.chinhsua' })}>
						<Button onClick={() => handleEdit(record)} type='link' icon={<EditOutlined />} />
					</Tooltip>
					<Tooltip title={intl.formatMessage({ id: 'global.button.xoa' })}>
						<Popconfirm
							disabled={record?.kichHoat || maNguonThuCoDinh.includes(record.ma)}
							onConfirm={() => deleteModel(record._id, getModel)}
							title={intl.formatMessage({ id: 'thongtinthu.nguonthu.xoaconfirm' })}
							placement='topLeft'
						>
							<Button
								danger
								type='link'
								disabled={record?.kichHoat || maNguonThuCoDinh.includes(record.ma)}
								icon={<DeleteOutlined />}
							/>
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
			buttons={{ export: true, import: true }}
			modelName='thu.nguonthu'
			title={intl.formatMessage({ id: 'thongtinthu.nguonthu.title' })}
			Form={Form}
		/>
	);
};

export default TaiChinhNguonThu;
