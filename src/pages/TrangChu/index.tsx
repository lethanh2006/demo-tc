import { Col, Row } from 'antd';
import CardThongKeChi from './components/CardThongKeChi';
import ChartHinhThuc from './components/ChartHinhThuc';
import ChartLoaiKhoanThu from './components/ChartLoaiKhoanThu';
import './components/style.less';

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
			</Row>
		</>
	);
};

export default TrangChuPage;
