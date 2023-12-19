import DonutChart from '@/components/Chart/DonutChart';
import { Card, Col, Row } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';
import ThongKeThuTheoHinhThucThanhToan from './ThongKeThuTheoHinhThucThanhToan';
import ThongKeThuTheoKhoanThu from './ThongKeThuTheoKhoanThu';

const CardThongKeThu = () => {
	const { thongKeTheoKhoanThuModel, dataThongKeTheoKhoanThu } = useModel('thu.chitietthu');
	useEffect(() => {
		thongKeTheoKhoanThuModel();
	}, []);

	return (
		<Card title='Thống kê thu' bodyStyle={{ height: '100%' }}>
			<Row>
				<Col xs={24} sm={24} md={12}>
					<DonutChart
						showTotal
						xAxis={dataThongKeTheoKhoanThu.map((item) => item?.khoanThu?.name ?? item.maKhoanThu)}
						yAxis={[dataThongKeTheoKhoanThu.map((item) => item.totalAmountDue)]}
						yLabel={['Số tiền']}
						height={300}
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
