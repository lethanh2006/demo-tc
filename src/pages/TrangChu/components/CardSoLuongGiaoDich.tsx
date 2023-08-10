import LineChart from '@/components/Chart/LineChart';
import { Card } from 'antd';

const CardSoLuongGiaoDich = () => {
	return (
		<Card title='Số lượng giao dịch' bodyStyle={{ height: '100%' }}>
			<LineChart
				yAxis={[[35, 64, 43, 75, 86, 35, 56, 42, 102, 149, 98]]}
				yLabel={['Số lượng']}
				xAxis={['01/8', '02/8', '03/8', '04/8', '05/8', '06/8', '07/8', '08/8', '09/8', '10/8', '11/8']}
				formatY={(val) => val.toString()}
			/>
		</Card>
	);
};

export default CardSoLuongGiaoDich;
