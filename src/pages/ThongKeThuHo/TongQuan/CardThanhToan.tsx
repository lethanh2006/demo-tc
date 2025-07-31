import { getThongKe } from '@/services/DoiSoatThanhToan';
import { tienVietNam } from '@/utils/utils';
import { Card, Col, Row } from 'antd';
import { useEffect, useState } from 'react';
import styles from '../styles.less';
import DonutChart from '@/components/Chart/DonutChart';

const CardThanhToan = () => {
	const [data, setData] = useState<{ daThu: number; phaiThu: number }>({ daThu: 0, phaiThu: 0 });
	const [loading, setLoading] = useState(false);
	const donGia = 20000;

	const fetchData = async () => {
		setLoading(true);
		await getThongKe({ type: 'THANH_TOAN' })
			.then((response) =>
				setData({
					daThu: response.data?.data?.[0]?.soLuongDaNop ?? 0,
					phaiThu: response.data?.data?.[0]?.soLuongPhaiNop ?? 0,
				}),
			)
			.finally(() => setLoading(false));
	};

	useEffect(() => {
		fetchData();
	}, []);

	return (
		<Card title='Thống kê thanh toán' loading={loading}>
			<Row gutter={[18, 12]}>
				<Col span={24} md={12} xxl={8} className={styles.col_count}>
					Số lượng nguyện vọng <br />
					<span className={`${styles.currency} text-primary`}>
						{new Intl.NumberFormat('vi-VN').format(data.phaiThu / donGia)}
					</span>
				</Col>
				<Col span={24} md={12} xxl={8} className={styles.col_count}>
					Số tiền đã thu <br />
					<span className={`${styles.currency} text-success`}>{tienVietNam(data.daThu)}</span>
				</Col>
				<Col span={24} xxl={8} className={styles.col_count}>
					Số tiền cần phải thu <br />
					<span className={`${styles.currency} text-success`}>{tienVietNam(data.phaiThu)}</span>
				</Col>

				<Col span={24} className={styles.col_count}>
					<DonutChart
						xAxis={['Đã thu', 'Chưa thu']}
						yAxis={[[data.daThu, data.phaiThu - data.daThu]]}
						colors={['var(--ant-success-color)', 'var(--ant-error-color)']}
						height={200}
					/>
				</Col>
			</Row>
		</Card>
	);
};

export default CardThanhToan;
