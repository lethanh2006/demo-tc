import ColumnChart from '@/components/Chart/ColumnChart';
import DonutChart from '@/components/Chart/DonutChart';
import { Card, Carousel } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const ChartLoaiKhoanThu = () => {
	const { dataThongKe, thongKeDashboardModel, loading } = useModel('thu.hoadonchitiet');

	useEffect(() => {
		thongKeDashboardModel();
	}, []);

	return (
		<Card
			className='card-thong-ke'
			loading={loading}
			title='Thống kê thu theo loại khoản thu'
			style={{ height: '100%' }}
		>
			<Carousel autoplay pauseOnDotsHover>
				<div>
					<div style={{ marginBottom: 8 }}>
						<div className='fw500' style={{ marginBottom: 8 }}>
							Tổng quan
						</div>
						<DonutChart
							showTotal
							xAxis={dataThongKe.map((item) => item?.khoanThu?.name ?? item.maKhoanThu)}
							yAxis={[dataThongKe.map((item) => item.totalAmountDue)]}
							yLabel={['Số tiền']}
							height={300}
						/>
					</div>
				</div>

				<div>
					<div style={{ marginBottom: 8 }}>
						<div className='fw500' style={{ marginBottom: 8 }}>
							Thống kê chi tiết
						</div>
						<ColumnChart
							height={300}
							yLabel={['Số tiền']}
							xAxis={dataThongKe?.filter((item) => item.maKhoanThu)?.map((item) => item.maKhoanThu)}
							series={[
								{
									name: 'Phải thu',
									data: dataThongKe
										.filter((item) => item.maKhoanThu)
										.map((item) => ({
											x: item?.khoanThu?.name ?? item.maKhoanThu,
											y: item.totalAmountDue,
											goals: [
												{
													name: 'Đã thu',
													value: item.totalAmountPaid,
													strokeHeight: 5,
													strokeColor: '#0ed10a',
												},
											],
										})),
								},
							]}
						/>
					</div>
				</div>
			</Carousel>
		</Card>
	);
};

export default ChartLoaiKhoanThu;
