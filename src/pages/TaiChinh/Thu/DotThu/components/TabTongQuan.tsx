import React from 'react';
import { Row, Col } from 'antd';
import DonutChart from '@/components/Chart/DonutChart';
import ThongKeThuTheoHinhThucThanhToan from '@/pages/TrangChu/components/ThongKeThuTheoHinhThucThanhToan';

const TabTongQuanDotThu = () => {
	return (
		<></>
		// <Row gutter={[12, 12]}>
		// 	<Col span={24}>
		// 		Tổng phải thu: <b>{tienVietNam(dataTongHop?.tongPhaiThu ?? 0)}</b>
		// 		<br />
		// 		Tổng đã thu: <b>{tienVietNam(dataTongHop?.tongDaThu ?? 0)}</b>
		// 	</Col>
		// 	<Col xs={24} sm={24} md={12}>
		// 		{dataTongHop?.tongPhaiThu ? (
		// 			<DonutChart
		// 				height={300}
		// 				xAxis={['Đã thu', 'Chưa thu']}
		// 				yAxis={[[dataTongHop?.tongDaThu, dataTongHop?.tongPhaiThu - dataTongHop?.tongDaThu ?? 0]]}
		// 				yLabel={['Số tiền']}
		// 				showTotal
		// 				// colors={record?.map((item) => EMauTrangThaiThanhToan?.[item.trangThai] ?? '#007EB9')}
		// 			/>
		// 		) : (
		// 			<Empty description='Không có dữ liệu thống kê' style={{ margin: '32px 0' }} />
		// 		)}
		// 	</Col>
		// 	<Col xs={24} sm={24} md={12}>
		// 		{dataThongKeTheoHinhThucThanhToan.length ? (
		// 			<ThongKeThuTheoHinhThucThanhToan dotThu={recordDotThu?._id} />
		// 		) : (
		// 			<Empty description='Không có dữ liệu thống kê' style={{ margin: '32px 0' }} />
		// 		)}
		// 	</Col>

		// 	{filterParams.dot ? (
		// 		<Col span={24}>
		// 			<BaoCaoThuTheoNgay height={300} />
		// 		</Col>
		// 	) : null}

		// 	<Col span={24}>
		// 		<ThongKeThuTheoKhoanThu dotThu={recordDotThu?._id} />
		// 	</Col>
		// </Row>
	);
};

export default TabTongQuanDotThu;
