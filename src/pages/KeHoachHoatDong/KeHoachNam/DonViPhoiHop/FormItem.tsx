import ExpandText from '@/components/ExpandText';
import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { Tag } from 'antd';
import { useIntl } from 'umi';

const FormItemDonViPhoiHop = (props: { data: KeHoachNam.TDonViPhoiHop[] }) => {
	const intl = useIntl();
	const { data } = props;

	const columns: IColumn<KeHoachNam.TDonViPhoiHop>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.madonvi' }),
			dataIndex: 'maDonVi',
			align: 'center',
			width: 100,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.tendonvi' }),
			dataIndex: 'tenDonVi',
			width: 180,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.ghichu' }),
			dataIndex: 'ghiChuDonViPhoiHop',
			width: 200,
			render: (val) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.trangthai' }),
			dataIndex: 'xacNhan',
			width: 120,
			align: 'center',
			render: (val) =>
				val ? (
					<Tag color='green'>{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.daxacnhan' })}</Tag>
				) : (
					<Tag color='red'>{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.chuaxacnhan' })}</Tag>
				),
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
