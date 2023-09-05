import ColumnChart from '@/components/Chart/ColumnChart';
import DonutChart from '@/components/Chart/DonutChart';
import { getThongKeKhoanThu } from '@/services/TaiChinh/Thu/ChiTietThu';
import { Card, Col, Row } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import ThongKeThuTheoHinhThucThanhToan from './ThongKeThuTheoHinhThucThanhToan';
import ThongKeThuTheoKhoanThu from './ThongKeThuTheoKhoanThu';

const CardThongKeThu = () => {
	const [thongKe, setThongKe] = useState<{ _id: string; totalPaid: number }[]>([]);
	useEffect(() => {
		getThongKeKhoanThu().then((res) => setThongKe(res.data?.data?.filter((item: any) => item._id)));
	}, []);

	return (
		<Card title='Thống kê thu' bodyStyle={{ height: '100%' }}>
			<Row>
				<Col xs={24} sm={24} md={12}>
					<DonutChart
						showTotal
						xAxis={thongKe.map((item) => item?._id ?? '')}
						yAxis={[thongKe.map((item) => item.totalPaid)]}
						yLabel={['Số tiền']}
						height={500}
						width={500}
					/>
				</Col>
				<Col xs={24} sm={24} md={12}>
					<ThongKeThuTheoHinhThucThanhToan />
				</Col>
				<Col span={24}>
					<ThongKeThuTheoKhoanThu />
				</Col>
			</Row>
		</Card>
	);
};

export default CardThongKeThu;
