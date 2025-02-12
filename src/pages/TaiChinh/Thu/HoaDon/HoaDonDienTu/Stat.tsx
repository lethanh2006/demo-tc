import { inputFormat } from '@/utils/utils';
import { Card, Col, Row, Spin } from 'antd';
import moment from 'moment';
import { useEffect } from 'react';
import { useModel } from 'umi';
import './style.less';

const StatHoaDonDienTu = (props: { currentDate: string }) => {
	const { record: recDotThu } = useModel('thu.dotthu');
	const { dataThongKe, loadingThongKe, thongKeHoaDonModel } = useModel('thu.hoadon');
	const { currentDate } = props;

	useEffect(() => {
		if (currentDate)
			thongKeHoaDonModel({ idDotThu: recDotThu?._id, ngayHienTai: moment(currentDate).startOf('D').toISOString() });
	}, [recDotThu?._id, currentDate]);

	return (
		<Spin spinning={loadingThongKe}>
			<Row gutter={[12, 12]} style={{ marginBottom: 12 }}>
				<Col span={12} md={6}>
					<Card className='card-stat-small'>
						<span className='num'>{dataThongKe?.tongBill ?? 0}</span>
						<span>Phiếu thu đã hoàn thành</span>
					</Card>
				</Col>
				<Col span={12} md={6}>
					<Card className='card-stat-small'>
						<span className='num text-success'>{dataThongKe?.tongDaPhatHanh ?? 0}</span>
						<span>Đã phát hành HĐĐT</span>
					</Card>
				</Col>
				<Col span={24} md={12}>
					<Card className='card-stat-small'>
						<span className='num text-error'>{inputFormat(dataThongKe?.tongTienChenhLech ?? 0)}</span>
						<span>Tổng chênh lệch giao dịch</span>
					</Card>
				</Col>

				<Col span={24} md={12}>
					<Card className='ket-qua-card'>
						<div className='ket-qua-content'>
							<div className='title'>Xuất hóa đơn trực tiếp</div>
							<Row gutter={[8, 0]}>
								<Col span={24} xxl={12}>
									<div className='row'>
										<span className='sum-text'>{inputFormat(dataThongKe?.tongTienXuatHoaDonTrucTiep ?? 0)}</span>
										Tổng tiền hóa đơn
									</div>
								</Col>
								<Col span={24} xxl={12}>
									<div className='row'>
										<span className='sum-text text-success'>
											{inputFormat(dataThongKe?.tongTienHoaDonTrucTiepDaXuat ?? 0)}
										</span>
										Tổng tiền hóa đơn đã xuất
									</div>
								</Col>
							</Row>
						</div>
					</Card>
				</Col>

				<Col span={24} md={12}>
					<Card className='ket-qua-card'>
						<div className='ket-qua-content'>
							<div className='title'>Xuất nháp hóa đơn</div>
							<Row gutter={[8, 0]}>
								<Col span={24} xxl={12}>
									<div className='row'>
										<span className='sum-text'>{inputFormat(dataThongKe?.tongTienXuatHoaDonNhap ?? 0)}</span>
										Tổng tiền hóa đơn
									</div>
								</Col>
								<Col span={24} xxl={12}>
									<div className='row'>
										<span className='sum-text text-success'>
											{inputFormat(dataThongKe?.tongTienHoaDonNhapDaXuat ?? 0)}
										</span>
										Tổng tiền hóa đơn đã xuất
									</div>
								</Col>
							</Row>
						</div>
					</Card>
				</Col>
			</Row>
		</Spin>
	);
};

export default StatHoaDonDienTu;
