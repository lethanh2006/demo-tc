import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';
import { DeleteOutlined } from '@ant-design/icons';
import { Popconfirm } from 'antd';
import { useIntl, useModel } from 'umi';
import Form from './Form';

const UuDaiDotThuPage = () => {
	const intl = useIntl();
	const { getModel, page, limit, deleteModel } = useModel('thu.dotuudai');
	const { record: recDotThu } = useModel('thu.dotthu');

	const getData = () => recDotThu?._id && getModel({ idDotThu: recDotThu._id });

	const columns: IColumn<DotThu.IUuDaiDot>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinthu.dotthu.uudaima' }),
			dataIndex: 'maUuDai',
			width: 120,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.dotthu.uudaiten' }),
			dataIndex: ['uuDai', 'ten'],
			width: 200,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.dotthu.uudailoaiapdung' }),
			dataIndex: ['uuDai', 'maKhoanThuApDung'],
			width: 150,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.dotthu.uudaigiatri' }),
			dataIndex: ['uuDai', 'phanTramUuDai'],
			align: 'center',
			width: 80,
			render: (val) => val && `${val}%`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.dotthu.thaotac' }),
			align: 'center',
			width: 60,
			fixed: 'right',
			render: (val, rec) => (
				<Popconfirm
					onConfirm={() => deleteModel(rec._id, getData)}
					title={intl.formatMessage({ id: 'thongtinthu.dotthu.uudailoaiboconfirm' })}
					placement='topLeft'
				>
					<ButtonExtend
						tooltip={intl.formatMessage({ id: 'thongtinthu.dotthu.uudailoaibo' })}
						danger
						type='link'
						icon={<DeleteOutlined />}
					/>
				</Popconfirm>
			),
		},
	];

	return (
		<>
			<TableBase
				columns={columns}
				params={{ idDotThu: recDotThu?._id }}
				dependencies={[page, limit, recDotThu?._id]}
				modelName='thu.dotuudai'
				title={intl.formatMessage({ id: 'thongtinthu.dotthu.uudaititle' })}
				Form={Form}
				formProps={{ getData }}
				hideCard
				rowSelection
				deleteMany
			/>
		</>
	);
};

export default UuDaiDotThuPage;
