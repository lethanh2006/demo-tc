import { inputFormat } from '@/utils/utils';
import { Card, Col, Row, Spin } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';
import './style.less';

const StatHoaDonDienTu = () => {
	const { record: recDotThu } = useModel('thu.dotthu');
	const { dataThongKe, loadingThongKe, thongKeHoaDonModel, typeHoaDienDienTu, currentDate } = useModel('thu.hoadon');
	const intl = useIntl();

	useEffect(() => {
		if (currentDate) thongKeHoaDonModel({ idDotThu: recDotThu?._id }, currentDate);
	}, [recDotThu?._id, currentDate, typeHoaDienDienTu]);

	return (
		<Spin spinning={loadingThongKe}>
			<Row gutter={[12, 12]} style={{ marginBottom: 12 }}>
				<Col span={12} md={6}>
					<Card className='card-stat-small'>
						<span className='num'>{inputFormat(dataThongKe?.tongBill ?? 0)}</span>
						<span>
							{intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.stat.phieu_thu_da_hoan_thanh' })}
						</span>
					</Card>
				</Col>
				<Col span={12} md={6}>
					<Card className='card-stat-small'>
						<span className='num text-success'>{inputFormat(dataThongKe?.tongDaPhatHanh ?? 0)}</span>
						<span>{intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.stat.da_phat_hanh_hd' })}</span>
					</Card>
				</Col>
				<Col span={24} md={12}>
					<Card className='card-stat-small'>
						<span className='num text-error'>{inputFormat(dataThongKe?.tongTienChenhLech ?? 0)}</span>
						<span>{intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.stat.tong_chenh_lech' })}</span>
					</Card>
				</Col>

				<Col span={24} md={12}>
					<Card className='ket-qua-card'>
						<div className='ket-qua-content'>
							<div className='title'>
								{intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.stat.xuat_hd_truc_tiep' })}
							</div>
							<Row gutter={[8, 0]}>
								<Col span={24} xxl={12}>
									<div className='row'>
										<span className='sum-text'>{inputFormat(dataThongKe?.tongTienXuatHoaDonTrucTiep ?? 0)}</span>
										{intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.stat.tong_tien_hd' })}
									</div>
								</Col>
								<Col span={24} xxl={12}>
									<div className='row'>
										<span className='sum-text text-success'>
											{inputFormat(dataThongKe?.tongTienHoaDonTrucTiepDaXuat ?? 0)}
										</span>
										{intl.formatMessage({
											id: 'thongtinthu.hoadon.hoadondientu.stat.tong_tien_hd_da_xuat',
										})}
									</div>
								</Col>
							</Row>
						</div>
					</Card>
				</Col>

				<Col span={24} md={12}>
					<Card className='ket-qua-card'>
						<div className='ket-qua-content'>
							<div className='title'>
								{intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.stat.xuat_nhap_hd' })}
							</div>
							<Row gutter={[8, 0]}>
								<Col span={24} xxl={12}>
									<div className='row'>
										<span className='sum-text'>{inputFormat(dataThongKe?.tongTienXuatHoaDonNhap ?? 0)}</span>
										{intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.stat.tong_tien_hd' })}
									</div>
								</Col>
								<Col span={24} xxl={12}>
									<div className='row'>
										<span className='sum-text text-success'>
											{inputFormat(dataThongKe?.tongTienHoaDonNhapDaXuat ?? 0)}
										</span>
										{intl.formatMessage({
											id: 'thongtinthu.hoadon.hoadondientu.stat.tong_tien_hd_da_xuat',
										})}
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
