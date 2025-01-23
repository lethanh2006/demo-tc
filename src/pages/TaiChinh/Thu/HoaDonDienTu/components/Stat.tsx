import { Card, Col, Row, Spin } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const StatHoaDonDienTu = (props: { segmented: string; condition: any; getData: () => void }) => {
	const { segmented, condition, getData } = props;
	const { filters, dataThongKeHoaDonDienTu, loadingThongKe, setCondition } = useModel('thu.giaodich');

	useEffect(() => {
		getData();
	}, [JSON.stringify(condition), JSON.stringify(filters)]);

	return (
		<Spin spinning={loadingThongKe}>
			<Row gutter={[12, 12]} style={{ marginBottom: 12 }}>
				{segmented === '1' ? (
					<>
						<Col
							span={24}
							md={8}
							style={{ cursor: 'pointer' }}
							onClick={() => {
								setCondition((prevCondition: any) => {
									const { hoanThanhXuatNhapHD, ...rest } = prevCondition;
									return rest;
								});
							}}
						>
							<Card className='card-stat-small'>
								<span className='num' style={{ color: 'blue' }}>
									{dataThongKeHoaDonDienTu?.tongSo ?? 0}
								</span>
								<span>Tổng số</span>
							</Card>
						</Col>
						<Col
							span={24}
							md={8}
							style={{ cursor: 'pointer' }}
							onClick={() => setCondition({ ...condition, hoanThanhXuatNhapHD: true })}
						>
							<Card className='card-stat-small'>
								<span className='num' style={{ color: 'green' }}>
									{dataThongKeHoaDonDienTu?.soLuongDaChot ?? 0}
								</span>
								<span>Đã chốt</span>
							</Card>
						</Col>
						<Col
							span={24}
							md={8}
							style={{ cursor: 'pointer' }}
							onClick={() => setCondition({ ...condition, hoanThanhXuatNhapHD: false })}
						>
							<Card className='card-stat-small'>
								<span className='num' style={{ color: 'red' }}>
									{(dataThongKeHoaDonDienTu?.tongSo ?? 0) - (dataThongKeHoaDonDienTu?.soLuongDaChot ?? 0)}
								</span>
								<span>Chưa chốt</span>
							</Card>
						</Col>
					</>
				) : segmented === '2' ? (
					<Col span={24} md={12}>
						<Card className='card-stat-small'>
							<span className='num' style={{ color: 'green' }}>
								{dataThongKeHoaDonDienTu?.soLuongDaXuatNhap ?? 0}
							</span>
							<span>Đã xuất nháp</span>
						</Card>
					</Col>
				) : segmented === '3' ? (
					<>
						<Col span={24} md={8}>
							<Card
								className='card-stat-small'
								style={{ cursor: 'pointer' }}
								onClick={() => setCondition({ ...condition, hoanThanhXuatHD: false })}
							>
								<span className='num' style={{ color: 'blue' }}>
									{dataThongKeHoaDonDienTu?.soLuongChoPhatHanh ?? 0}
								</span>
								<span>Chờ phát hành</span>
							</Card>
						</Col>
						<Col span={24} md={8}>
							<Card
								className='card-stat-small'
								style={{ cursor: 'pointer' }}
								onClick={() => setCondition({ ...condition, hoanThanhXuatHD: true })}
							>
								<span className='num' style={{ color: 'green' }}>
									{dataThongKeHoaDonDienTu?.soLuongDaPhatHanh ?? 0}
								</span>
								<span>Đã phát hành</span>
							</Card>
						</Col>
						<Col span={24} md={8}>
							<Card
								className='card-stat-small'
								style={{ cursor: 'pointer' }}
								onClick={() => setCondition({ ...condition, huyXuatHD: true })}
							>
								<span className='num' style={{ color: 'red' }}>
									{dataThongKeHoaDonDienTu?.soLuongHuyPhatHanh ?? 0}
								</span>
								<span>Hủy phát hành</span>
							</Card>
						</Col>
					</>
				) : null}
			</Row>
		</Spin>
	);
};

export default StatHoaDonDienTu;
