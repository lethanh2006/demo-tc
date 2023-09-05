import DonutChart from '@/components/Chart/DonutChart';
import { Card } from 'antd';

const CardThongKeChi = () => {
	return (
		<Card title='Thống kê chi' bodyStyle={{ height: '100%' }}>
			<DonutChart
				showTotal
				xAxis={['Lương', 'Khen thưởng', 'Khoa học - Công nghệ']}
				yAxis={[[242200000, 24300000, 45700000]]}
				yLabel={['Số tiền']}
				height={300}
				width={500}
			/>
		</Card>
	);
};

export default CardThongKeChi;
