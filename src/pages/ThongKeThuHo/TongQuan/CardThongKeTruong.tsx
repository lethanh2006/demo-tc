import BarChart from '@/components/Chart/BarChart';
import { getThongKe } from '@/services/DoiSoatThanhToan';
import { Card, Empty } from 'antd';
import { useEffect, useState } from 'react';

const CardThongKeTruong = () => {
	const [data, setData] = useState<DoiSoatThanhToan.IRecord[]>();
	const [loading, setLoading] = useState(false);

	const fetchData = async () => {
		setLoading(true);
		await getThongKe({ type: 'TRUONG_DH' })
			.then((response) => {
				setData(response.data?.data ?? []);
			})
			.finally(() => setLoading(false));
	};

	useEffect(() => {
		fetchData();
	}, []);

	return (
		<Card title='Thống kê theo trường' loading={loading}>
			{data?.length ? (
				<BarChart
					xAxis={data?.map((item) => item.code) ?? []}
					yAxis={[
						data?.map((item) => item.soLuongDaNop) ?? [],
						data?.map((item) => item.soLuongPhaiNop - item.soLuongDaNop) ?? [],
					]}
					yLabel={['Đã thu', 'Chưa thu']}
					showTotal
					height={320}
					otherOptions={{ chart: { stacked: true }, colors: ['var(--ant-success-color)', 'var(--ant-error-color)'] }}
				/>
			) : (
				<Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description='Không có dữ liệu' />
			)}
		</Card>
	);
};

export default CardThongKeTruong;
