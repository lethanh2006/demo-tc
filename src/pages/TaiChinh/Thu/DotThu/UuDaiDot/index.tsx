import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';
import { DeleteOutlined } from '@ant-design/icons';
import { Popconfirm } from 'antd';
import { useModel } from 'umi';
import Form from './Form';

const UuDaiDotThuPage = () => {
	const { getModel, page, limit, deleteModel } = useModel('thu.dotuudai');
	const { record: recDotThu } = useModel('thu.dotthu');

	const getData = () => recDotThu?._id && getModel({ idDotThu: recDotThu._id });

	const columns: IColumn<DotThu.IUuDaiDot>[] = [
		{
			title: 'Mã ưu đãi',
			dataIndex: 'maUuDai',
			width: 120,
			filterType: 'string',
		},
		{
			title: 'Tên ưu đãi',
			dataIndex: ['uuDai', 'ten'],
			width: 200,
		},
		{
			title: 'Loại khoản thu áp dụng',
			dataIndex: ['uuDai', 'maKhoanThuApDung'],
			width: 150,
		},
		{
			title: 'Giá trị ưu đãi',
			dataIndex: ['uuDai', 'phanTramUuDai'],
			align: 'center',
			width: 80,
			render: (val) => val && `${val}%`,
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 60,
			fixed: 'right',
			render: (val, rec) => (
				<Popconfirm
					onConfirm={() => deleteModel(rec._id, getData)}
					title='Bạn có chắc chắn muốn bỏ ưu đãi này khỏi đợt thu?'
					placement='topLeft'
				>
					<ButtonExtend tooltip='Loại bỏ' danger type='link' icon={<DeleteOutlined />} />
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
				title='Ưu đãi đợt thu'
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
