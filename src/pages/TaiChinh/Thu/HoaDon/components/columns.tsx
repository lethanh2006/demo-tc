import ExpandText from '@/components/ExpandText';
import { type IColumn } from '@/components/Table/typing';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import { EMaTrangThaiThanhToan, EMauTrangThaiThanhToanTable, ETrangThaiThanhToan } from '@/services/TaiChinh/constant';
import { inputFormat } from '@/utils/utils';
import { Tag } from 'antd';

const columns: IColumn<HoaDon.IRecord>[] = [
	{
		title: 'Mã TT',
		dataIndex: 'identityCode',
		align: 'center',
		filterType: 'string',
		width: 120,
	},
	{
		title: 'Mã sinh viên',
		width: 120,
		dataIndex: 'userCode',
		align: 'center',
		filterType: 'string',
	},
	{
		title: 'Họ tên',
		width: 180,
		dataIndex: 'userFullname',
		filterType: 'string',
	},
	{
		title: 'Đợt thu',
		dataIndex: 'idDotThu',
		width: 180,
		render: (val, rec) => rec.dotThu?.tenDot,
	},
	{
		title: 'Khoản thu',
		width: 300,
		render: (val, rec) => (
			<ExpandText>
				{rec?.billItems?.map((item) => (
					<div key={item._id}>- {item?.tenKhoanThu}</div>
				))}
			</ExpandText>
		),
	},
	// {
	// 	title: 'Email',
	// 	width: 150,
	// 	dataIndex: 'userEmail',
	// 	filterType: 'string',
	// },
	{
		title: 'Trạng thái',
		dataIndex: 'status',
		align: 'center',
		width: 150,
		render: (val: EMaTrangThaiThanhToan) =>
			val && <Tag color={EMauTrangThaiThanhToanTable?.[val]}>{ETrangThaiThanhToan?.[val] ?? ''}</Tag>,
		filterType: 'select',
		filterData: Object.values(EMaTrangThaiThanhToan).map((item) => ({ label: ETrangThaiThanhToan[item], value: item })),
	},
	{
		title: 'Số tiền phải thu',
		width: 150,
		align: 'right',
		render: (val, rec) => {
			const totalAmountDue = rec?.billItems
				?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
				?.reduce((acc, item) => acc + (item.amountDue || 0), 0);
			return `${inputFormat(totalAmountDue ?? 0)} VNĐ`;
		},
	},
	{
		title: 'Số tiền đã thu',
		width: 150,
		align: 'right',
		render: (val, rec) => {
			const totalAmountDue = rec?.billItems
				?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
				?.reduce((acc, item) => acc + (item.amountPaid || 0), 0);
			return `${inputFormat(totalAmountDue ?? 0)} VNĐ`;
		},
	},
];

export default columns;
