import DonutChart from '@/components/Chart/DonutChart';
import SelectDotThu from '@/pages/TaiChinh/Thu/DotThu/components/SelectDotThu';
import { transactionPaymentLabel } from '@/services/TaiChinh/constant';
import { Card, Space, Spin } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const ChartHinhThuc = () => {
	const { loading, dataThongKe, thongKeGiaoDichdModel } = useModel('thu.giaodich');
	const { record: recDotThu, setRecord: setDotThu, danhSach: danhSachDotThu } = useModel('thu.dotthu');

	useEffect(() => {
		thongKeGiaoDichdModel({ condition: { dotThu: recDotThu?._id } });
	}, [recDotThu?._id]);

	return (
		<Card className='card-thong-ke' title='Thống kê giao dịch thu' style={{ height: '100%' }}>
			<Space style={{ marginBottom: 12 }}>
				<SelectDotThu
					hasCreate={false}
					style={{ width: 250 }}
					allowClear
					value={recDotThu?._id}
					onChange={(val: string) => setDotThu(danhSachDotThu.find((item) => item._id === val))}
				/>
			</Space>

			<Spin spinning={loading}>
				<DonutChart
					showTotal
					xAxis={dataThongKe.map((item) => transactionPaymentLabel[item.paymentType])}
					yAxis={[dataThongKe.map((item) => item?.tongThu)]}
					yLabel={['Số tiền']}
					height={300}
					otherOptions={{ legend: { position: 'bottom' } }}
				/>
			</Spin>
		</Card>
	);
};

export default ChartHinhThuc;
