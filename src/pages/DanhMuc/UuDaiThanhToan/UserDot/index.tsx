import TableBase from '@/components/Table';
import type { IColumn } from '@/components/Table/typing';
import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDai/typing';
import { useModel } from 'umi';
import SelectUuDai from '../components/Select';
import { inputFormat } from '@/utils/utils';
import _ from 'lodash';

const UuDaiUserDotThuPage = () => {
	const { page, limit, getModel } = useModel('danhmuc.uudaiuserdot');
	const { record: recDotThu } = useModel('thu.dotthu');

	const getData = () => recDotThu?._id && getModel({ idDotThu: recDotThu._id });

	const columns: IColumn<UuDaiThanhToan.IUuDaiUserDotThu>[] = [
		{
			title: 'Mã SV',
			dataIndex: 'userCode',
			width: 120,
			align: 'center',
			filterType: 'string',
		},
		{
			title: 'Họ tên',
			dataIndex: 'userFullname',
			width: 160,
			filterType: 'string',
		},
		{
			title: 'Ưu đãi',
			dataIndex: 'maUuDai',
			width: 200,
			filterType: 'customselect',
			filterCustomSelect: <SelectUuDai multiple selectMa />,
			render: (val, rec) => `${val} - ${rec.uuDai?.ten ?? ''}`,
		},
		{
			title: 'Loại khoản thu',
			dataIndex: ['uuDai', 'maKhoanThuApDung'],
			width: 120,
			render: (val, rec) => rec.uuDai?.khoanThuApDung?.name ?? val,
		},
		{
			title: 'Giá trị',
			dataIndex: ['uuDai', 'phanTramUuDai'],
			align: 'center',
			width: 80,
			render: (val) => val && `${val}%`,
		},
		{
			title: 'Số tiền',
			align: 'right',
			width: 120,
			render: (val, rec) => `${inputFormat(_.sumBy(rec.uUB, (i) => i.amount ?? 0))} VND`,
		},
	];

	return (
		<TableBase
			columns={columns}
			getData={getData}
			dependencies={[page, limit, recDotThu?._id]}
			params={{ idDotThu: recDotThu?._id }}
			modelName='danhmuc.uudaiuserdot'
			title='Sinh viên hưởng ưu đãi trong đợt thu'
			hideCard
			buttons={{ create: false, export: true }}
		/>
	);
};

export default UuDaiUserDotThuPage;
