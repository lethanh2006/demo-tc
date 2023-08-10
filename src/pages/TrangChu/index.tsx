import { Col, Row } from 'antd';
import CardThongKeChi from './components/CardThongKeChi';
import CardThongKeThu from './components/CardThongKeThu';
import './components/style.less';
import CardSoLuongGiaoDich from './components/CardSoLuongGiaoDich';

const TrangChu = () => {
	return (
		<>
			<Row gutter={[18, 18]}>
				<Col span={24} md={12}>
					<CardThongKeThu />
				</Col>
				<Col span={24} md={12}>
					<CardThongKeChi />
				</Col>

				<Col span={24}>
					<CardSoLuongGiaoDich />
				</Col>
			</Row>
		</>
		// <Card bodyStyle={{ height: '100%' }}>
		//   <div className="home-welcome">
		//     <h1 className="title">PHÂN HỆ TÀI CHÍNH</h1>
		//     <h2 className="sub-title">
		//       HỆ THỐNG PHẦN MỀM CHỈ ĐẠO, ĐIỀU HÀNH - HỌC VIỆN PHỤ NỮ VIỆT NAM
		//     </h2>
		//   </div>
		// </Card>
	);
};

export default TrangChu;
