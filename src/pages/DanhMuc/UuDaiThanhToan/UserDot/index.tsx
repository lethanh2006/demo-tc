import TableBase from '@/components/Table';
import type { IColumn } from '@/components/Table/typing';
import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDai/typing';
import { inputFormat } from '@/utils/utils';
import _ from 'lodash';
import { useIntl, useModel } from 'umi';
import SelectUuDai from '../components/Select';

const UuDaiUserDotThuPage = () => {
	const intl = useIntl();
	const { page, limit, getModel } = useModel('danhmuc.uudaiuserdot');
	const { record: recDotThu } = useModel('thu.dotthu');

	const getData = () => recDotThu?._id && getModel({ idDotThu: recDotThu._id });

	const columns: IColumn<UuDaiThanhToan.IUuDaiUserDotThu>[] = [
		{
			title: intl.formatMessage({ id: 'danhmuc.uudai.user.ma_sv' }),
			dataIndex: 'userCode',
			width: 120,
			align: 'center',
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'danhmuc.uudai.user.ho_ten' }),
			dataIndex: 'userFullname',
			width: 160,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'danhmuc.uudai.user.uu_dai' }),
			dataIndex: 'maUuDai',
			width: 200,
			filterType: 'customselect',
			filterCustomSelect: <SelectUuDai multiple selectMa />,
			render: (val, rec) => `${val} - ${rec.uuDai?.ten ?? ''}`,
		},
		{
			title: intl.formatMessage({ id: 'danhmuc.uudai.loai_khoan_thu' }),
			dataIndex: ['uuDai', 'maKhoanThuApDung'],
			width: 120,
			render: (val, rec) => rec.uuDai?.khoanThuApDung?.name ?? val,
		},
		{
			title: intl.formatMessage({ id: 'danhmuc.uudai.gia_tri_uu_dai' }),
			dataIndex: ['uuDai', 'phanTramUuDai'],
			align: 'center',
			width: 80,
			render: (val) => val && `${val}%`,
		},
		{
			title: intl.formatMessage({ id: 'danhmuc.uudai.user.so_tien' }),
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
			title={intl.formatMessage({ id: 'danhmuc.uudai.user.trong_dot_thu' })}
			hideCard
			buttons={{ create: false, export: true }}
		/>
	);
};

export default UuDaiUserDotThuPage;
