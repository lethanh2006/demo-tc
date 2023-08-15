import DonutChart from '@/components/Chart/DonutChart';
import { getThongKeKhoanThu } from '@/services/TaiChinh/Thu/ChiTietThu';
import { Card } from 'antd';
import { useEffect, useState } from 'react';

const CardThongKeThu = () => {
	const [thongKe, setThongKe] = useState<{ _id: string; totalPaid: number }[]>([]);

	useEffect(() => {
		getThongKeKhoanThu().then((res) => setThongKe(res.data?.data?.filter((item: any) => item._id)));
	}, []);

	return (
		<Card title='Thống kê thu' bodyStyle={{ height: '100%' }}>
			<DonutChart
				xAxis={thongKe.map((item) => item?._id ?? '')}
				yAxis={[thongKe.map((item) => item.totalPaid)]}
				yLabel={['Số tiền']}
				height={300}
				width={500}
			/>
		</Card>
	);
};

export default CardThongKeThu;
