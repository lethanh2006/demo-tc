import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import type { ELoaiThanhToan } from '@/services/TaiChinh/constant';
import { MapKeyLoaiThanhToan } from '@/services/TaiChinh/constant';
import { inputFormat } from '@/utils/utils';
import moment from 'moment';
import { useModel } from 'umi';

const GiaoDichPage = (props: { dotThu?: string }) => {
	const { getModel, page, limit, condition } = useModel('giaodich');

	const getData = () => {
		getModel({ dotThu: props?.dotThu });
	};

	const columns: IColumn<any>[] = [
		{
			title: 'Mã thanh toán',
			dataIndex: 'identityCode',
			width: 80,
			align: 'center',
      filterType: 'string',
		},
		{
			title: 'Họ tên',
			dataIndex: ['customerInfo', 'name'],
			width: 120,
			align: 'center',
      filterType: 'string',
		},
		{
			title: 'số CCCD',
			dataIndex: ['customerInfo', 'cmtCccd'],
			width: 120,
			align: 'center',
      filterType: 'string',
		},
		{
			title: 'Địa chỉ',
			dataIndex: ['customerInfo', 'address'],
			width: 220,
			align: 'center',
		},
		{
			title: 'Số tiền',
			dataIndex: ['paidHistory', 'amountPaid'],
			width: 80,
			align: 'center',
			render: (val) => `${inputFormat(val)} VNĐ`,
		},
		{
			title: 'Thời gian',
			dataIndex: ['paidHistory', 'transactionDate'],
			width: 120,
			align: 'center',
			render: (val) => moment(val).format('HH:mm DD/MM/YYYY'),
		},
		{ title: 'Người thực hiện', dataIndex: ['paidHistory', 'nguoiThucHien', 'hoTen'], width: 120, align: 'center' },
		{
			title: 'Hình thức',
			dataIndex: ['paidHistory', 'paymentType'],
			width: 120,
			align: 'center',
			render: (val: ELoaiThanhToan) => MapKeyLoaiThanhToan?.[val] ?? '',
		},
	];

	return (
		<TableBase
			hideCard={props.dotThu ? true : false}
			buttons={{ create: false }}
			columns={columns}
			getData={getData}
			dependencies={[page, limit, condition, props.dotThu]}
			modelName='giaodich'
			title={'Lịch sử thanh toán'}
		/>
	);
};

export default GiaoDichPage;
