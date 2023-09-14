import { Col, Row } from 'antd';
import CardThongKeChi from './components/CardThongKeChi';
import CardThongKeThu from './components/CardThongKeThu';
import './components/style.less';
import CardSoLuongGiaoDich from './components/CardSoLuongGiaoDich';

const TrangChu = () => {
	return (
		<>
			<Row gutter={[18, 18]}>
				<Col span={24}>
					<CardThongKeThu />
				</Col>
				<Col span={24}>
					<CardThongKeChi />
				</Col>

				<Col span={24}>
					<CardSoLuongGiaoDich />
				</Col>
			</Row>
		</>
	);
};

export default TrangChu;
