import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import { ELoaiThanhToan } from '@/services/TaiChinh/constant';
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
			title: 'Mã TT',
			dataIndex: 'identityCode',
			width: 80,
			align: 'center',
			filterType: 'string',
		},
		{
			title: 'Họ và tên',
			dataIndex: 'customerInfo.name',
			// dataIndex: ['customerInfo','name'],
			width: 120,
			filterType: 'string',
			// filterData:['customerInfo','name'],
			render: (val, recordVal) => recordVal?.customerInfo?.name,
		},
		{
			title: 'CCCD',
			dataIndex: 'customerInfo.cmtCccd',
			width: 120,
			filterType: 'string',
			render: (val, recordVal) => recordVal?.customerInfo?.cmtCccd,
		},
		{
			title: 'Địa chỉ',
			dataIndex: ['customerInfo', 'address'],
			width: 220,
		},
		{
			title: 'Số tiền',
			dataIndex: 'paidHistory.amountPaid',
			width: 150,
			// sortable:true,
			filterType: 'number',
			render: (val, recordVal) => `${inputFormat(recordVal?.paidHistory?.amountPaid)} VNĐ`,
		},
		{
			title: 'Thời gian',
			dataIndex: 'paidHistory.transactionDate',
			width: 120,
			align: 'center',
			// sortable: true,
			filterType: 'datetime',
			render: (val, recordVal) =>
				recordVal?.paidHistory?.transactionDate
					? moment(recordVal?.paidHistory?.transactionDate).format('HH:mm DD/MM/YYYY')
					: 'Không có dữ liệu',
		},
		{ title: 'Người thực hiện', dataIndex: ['paidHistory', 'nguoiThucHien', 'hoTen'], width: 120 },
		{
			title: 'Hình thức',
			dataIndex: 'paidHistory.paymentType',
			width: 120,
			filterType: 'select',
			filterData: Object.values(ELoaiThanhToan)?.map((val) => ({ label: MapKeyLoaiThanhToan?.[val], value: val })),
			render: (val: ELoaiThanhToan, recordVal) =>
				MapKeyLoaiThanhToan?.[recordVal?.paidHistory?.paymentType as ELoaiThanhToan] ?? '',
		},
	];

	return (
		<TableBase
			hideCard={!!props.dotThu}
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
