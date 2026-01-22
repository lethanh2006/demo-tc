import TableBase from '@/components/Table';
import type { IColumn } from '@/components/Table/typing';
import FormTag from '@/pages/QuyTrinhDong/QuanLyTag/components/Form';
import type { QuyTrinh } from '@/services/QuyTrinhDong/typings';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Popconfirm, Tooltip } from 'antd';
import { useIntl, useModel } from 'umi';

const QuanLyTag = () => {
	const intl = useIntl();
	const { getModel, page, limit, condition, deleteModel, setRecord, setEdit, setVisibleForm } =
		useModel('quytrinh.quanlytag');
	const columns: IColumn<Tag.IRecord>[] = [
		{
			title: intl.formatMessage({ id: 'quytrinhdong.tennhan' }),
			dataIndex: 'ten',
			width: 150,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'quytrinhdong.thaotac' }),
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (recordVal: QuyTrinh.IRecord) => (
				<>
					<Tooltip title={intl.formatMessage({ id: 'global.button.chinhsua' })}>
						<Button
							onClick={() => {
								setRecord(recordVal);
								setEdit(true);
								setVisibleForm(true);
							}}
							type='link'
							icon={<EditOutlined />}
						/>
					</Tooltip>
					<Tooltip title={intl.formatMessage({ id: 'global.button.xoa' })}>
						<Popconfirm
							onConfirm={() => deleteModel(recordVal._id ?? '', getModel)}
							title={intl.formatMessage({ id: 'quytrinhdong.xacnhanxoa' })}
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
		<>
			<TableBase
				title={intl.formatMessage({ id: 'quytrinhdong.quanlynhan' })}
				modelName={'quytrinh.quanlytag'}
				columns={columns}
				dependencies={[page, limit, condition]}
				Form={FormTag}
				getData={getModel}
				widthDrawer={600}
				destroyModal
			/>
		</>
	);
};
export default QuanLyTag;
