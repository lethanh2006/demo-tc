import { Card, Col, Row } from 'antd';
import CardThongKeChi from './components/CardThongKeChi';
import ChartHinhThuc from './components/ChartHinhThuc';
import ChartLoaiKhoanThu from './components/ChartLoaiKhoanThu';
import './components/style.less';
import ColumnChart from '@/components/Chart/ColumnChart';
import { QuyMacDinh } from '@/services/TaiChinh/constant';

const TrangChuPage = () => {
	return (
		<>
			<Row gutter={[16, 16]}>
				<Col span={24}>
					<ChartLoaiKhoanThu />
				</Col>
				<Col span={24}>
					<ChartHinhThuc />
				</Col>

				<Col span={24}>
					<CardThongKeChi />
				</Col>

				<Col span={24}>
					<Card title='Thống kê quỹ'>
						<ColumnChart
							xAxis={Object.values(QuyMacDinh)}
							yAxis={[Object.values(QuyMacDinh).map((item) => Math.round(Math.random() * 1e9))]}
							yLabel={['Số tiền còn lại']}
							height={450}
						/>
					</Card>
				</Col>
			</Row>
		</>
	);
};

export default TrangChuPage;
