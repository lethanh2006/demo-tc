import ExpandText from '@/components/ExpandText';
import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { Tag } from 'antd';

const FormItemDonViPhoiHop = (props: { data: KeHoachNam.TDonViPhoiHop[] }) => {
	const { data } = props;

	const columns: IColumn<KeHoachNam.TDonViPhoiHop>[] = [
		{
			title: 'Mã đơn vị',
			dataIndex: 'maDonVi',
			align: 'center',
			width: 100,
		},
		{
			title: 'Tên đơn vị',
			dataIndex: 'tenDonVi',
			width: 180,
		},
		{
			title: 'Ghi chú',
			dataIndex: 'ghiChuDonViPhoiHop',
			width: 200,
			render: (val) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: 'Trạng thái',
			dataIndex: 'xacNhan',
			width: 120,
			align: 'center',
			render: (val) => (val ? <Tag color='green'>Đã xác nhận</Tag> : <Tag color='red'>Chưa xác nhận</Tag>),
		},
	];

	return (
		<>
			<TableStaticData
				data={data ?? []}
				columns={columns}
				size='small'
				hasTotal
				addStt
				otherProps={{ pagination: false, scroll: { y: 400 } }}
			/>
		</>
	);
};

export default FormItemDonViPhoiHop;
