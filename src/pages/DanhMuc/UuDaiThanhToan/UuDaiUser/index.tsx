import TableBase from '@/components/Table';
import type { IColumn } from '@/components/Table/typing';
import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDaiThanhToan/typing';
import moment from 'moment';
import { useModel } from 'umi';

const UuDaiUserPage = () => {
	const { page, limit } = useModel('danhmuc.uudaiuser');

	const columns: IColumn<UuDaiThanhToan.IUuDaiUser>[] = [
		{
			title: 'Mã SV',
			dataIndex: 'userCode',
			width: 120,
			align: 'center',
		},
		{
			title: 'Họ tên',
			dataIndex: 'userFullname',
			width: 180,
		},
		{
			title: 'Ưu đãi',
			dataIndex: ['uuDai', 'ten'],
			filterType: 'string',
			width: 150,
		},
		{
			title: 'Thời gian áp dụng',
			align: 'center',
			width: 120,
			render: (val, rec) =>
				`${rec.uuDai?.thoiGianBatDau ? moment(rec.uuDai?.thoiGianBatDau).format('DD/MM/YYYY') : ''} - ${
					rec.uuDai?.thoiGianKetThuc ? moment(rec.uuDai?.thoiGianKetThuc).format('DD/MM/YYYY') : ''
				}`,
		},
		{
			title: 'Loại khoản thu áp dụng',
			dataIndex: ['uuDai', 'maKhoanThuApDung'],
			width: 140,
			render: (val, rec) => rec.uuDai?.khoanThuApDung?.name ?? val,
		},
		{
			title: 'Giá trị ưu đãi',
			dataIndex: ['uuDai', 'phanTramUuDai'],
			align: 'center',
			width: 80,
			render: (val) => val && `${val}%`,
		},
		{
			title: 'Ngày nhận',
			dataIndex: 'createdAt',
			align: 'center',
			width: 120,
			render: (val) => val && moment(val).format('DD/MM/YYYY'),
		},
	];

	return (
		<TableBase
			buttons={{ create: false }}
			columns={columns}
			dependencies={[page, limit]}
			modelName='danhmuc.uudaiuser'
			title='Sinh viên hưởng ưu đãi'
		/>
	);
};

export default UuDaiUserPage;
