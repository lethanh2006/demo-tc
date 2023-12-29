import DonutChart from '@/components/Chart/DonutChart';
import ChartHinhThuc from '@/pages/TrangChu/components/ChartHinhThuc';
import { tienVietNam } from '@/utils/utils';
import { Col, Empty, Row } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const TabTongQuanDotThu = () => {
	const { record: recDotThu } = useModel('thu.dotthu');
	const { thongKeDotThuModel, datathongKeDotThu } = useModel('thu.hoadon');

	useEffect(() => {
		if (recDotThu?._id) thongKeDotThuModel(recDotThu?._id ?? '');
	}, [recDotThu?._id]);

	return (
		<Row gutter={[12, 12]}>
			<Col span={24}>
				Tổng phải thu:
				<b>{tienVietNam(datathongKeDotThu?.totalAmountDue ?? 0)}</b>
				<br />
				Tổng đã thu:
				<b>{tienVietNam(datathongKeDotThu?.totalAmountPaid ?? 0)}</b>
			</Col>
			<Col xs={24} sm={24} md={12}>
				{datathongKeDotThu?.totalAmountDue ? (
					<DonutChart
						height={250}
						xAxis={['Đã thu', 'Chưa thu']}
						yAxis={[[datathongKeDotThu?.totalAmountPaid, datathongKeDotThu?.totalAmountRemaining ?? 0]]}
						yLabel={['Số tiền']}
						showTotal
					/>
				) : (
					<Empty description='Không có dữ liệu thống kê' style={{ margin: '32px 0' }} />
				)}
			</Col>
			{/* <Col xs={24}>
				<ChartLoaiKhoanThu idDotThu={recDotThu?._id} />
			</Col> */}

			<Col span={24}>
				<ChartHinhThuc isDotThu />
			</Col>
		</Row>
	);
};

export default TabTongQuanDotThu;
