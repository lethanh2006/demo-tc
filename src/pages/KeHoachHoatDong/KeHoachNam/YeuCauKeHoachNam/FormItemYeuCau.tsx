import ExpandText from '@/components/ExpandText';
import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
import _ from 'lodash';
import { useModel } from 'umi';

const FormItemYeuCauKeHoachNam = (props: { data: any[] }) => {
	const { data } = props;
	const { loading } = useModel('kehoachnam.yeucaukehoachnam');

	const columns: IColumn<any & { index: number }>[] = [
		{
			title: 'Nội dung',
			dataIndex: 'noiDung',
			width: 250,
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: 'Độ ưu tiên',
			dataIndex: 'doUuTien',
			width: 80,
			align: 'center',
		},
	];

	return (
		<>
			<div className='fw500' style={{ marginTop: 8, marginBottom: 8 }}>
				Yêu cầu, đầu ra chủ yếu (KPIs)
			</div>

			<TableStaticData
				loading={loading}
				data={_.orderBy(data ?? [], 'doUuTien')}
				columns={columns}
				size='small'
				addStt
				otherProps={{ pagination: false }}
			/>
		</>
	);
};

export default FormItemYeuCauKeHoachNam;
