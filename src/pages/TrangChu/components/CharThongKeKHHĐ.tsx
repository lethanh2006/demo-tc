import DonutChart from '@/components/Chart/DonutChart';
import SelectDotKeHoachNam from '@/pages/KeHoachHoatDong/DotKeHoachNam/Select';
import { tienVietNamRutGon } from '@/utils/utils';
import { Card, Carousel, Col, Row, Spin } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const CharThongKeKHHĐ = () => {
	const intl = useIntl();
	const { record: recDotKeHoachNam, setRecord: setRecDotKeKhoachNam, danhSach } = useModel('kehoachnam.dotkehoachnam');
	const { thongKeTaiChinhKHHĐModel, thongKeTaiChinhKHHĐ, loading } = useModel('kehoachnam.kehoachhoatdong');

	useEffect(() => {
		thongKeTaiChinhKHHĐModel({
			condition: { dotKeHoachNamId: recDotKeHoachNam?._id },
		});
	}, [recDotKeHoachNam?._id]);

	return (
		<Card
			title={intl.formatMessage({ id: 'trangchu.khhd.title' })}
			className='card-thong-ke'
			style={{ height: 'auto' }}
		>
			<div style={{ marginBottom: 12 }}>
				<SelectDotKeHoachNam
					allowClear
					style={{ width: 250 }}
					value={recDotKeHoachNam?._id}
					onChange={(val) => setRecDotKeKhoachNam(danhSach.find((item) => item._id === val))}
				/>
			</div>
			<Spin spinning={loading}>
				<Carousel autoplay pauseOnDotsHover>
					<div>
						<div className='fw500'>{intl.formatMessage({ id: 'trangchu.khhd.linhvuc' })}</div>
						<div style={{ marginBottom: 8 }}>
							<DonutChart
								showTotal
								xAxis={thongKeTaiChinhKHHĐ?.danhSachLinhVuc?.map((item: any) => item?.tenLinhVuc) ?? []}
								yAxis={[thongKeTaiChinhKHHĐ?.danhSachLinhVuc?.map((item: any) => item?.tongTien) ?? []]}
								yLabel={[intl.formatMessage({ id: 'trangchu.thongke.sotien' })]}
								height={300}
								otherOptions={{ legend: { position: 'right' } }}
								formatY={tienVietNamRutGon}
							/>
						</div>
					</div>

					<div>
						<div className='fw500'>{intl.formatMessage({ id: 'trangchu.khhd.nguonkinhphi' })}</div>
						<div style={{ marginBottom: 8 }}>
							<DonutChart
								showTotal
								xAxis={thongKeTaiChinhKHHĐ?.danhSachNguonKinhPhi?.map((item: any) => item?.ten) ?? []}
								yAxis={[thongKeTaiChinhKHHĐ?.danhSachNguonKinhPhi?.map((item: any) => item?.soTien) ?? []]}
								yLabel={[intl.formatMessage({ id: 'trangchu.thongke.sotien' })]}
								height={300}
								otherOptions={{ legend: { position: 'right' } }}
								formatY={tienVietNamRutGon}
							/>
						</div>
					</div>

					<div>
						<Row gutter={[12, 12]} style={{ marginBottom: 8 }}>
							<Col span={24} md={12}>
								<div className='fw500'>{intl.formatMessage({ id: 'trangchu.khhd.trangthai' })}</div>
								<DonutChart
									showTotal
									xAxis={[
										intl.formatMessage({ id: 'trangchu.khhd.choduyet' }),
										intl.formatMessage({ id: 'trangchu.khhd.daduyet' }),
										intl.formatMessage({ id: 'trangchu.khhd.duthao' }),
										intl.formatMessage({ id: 'trangchu.khhd.yeucauchinhsua' }),
									]}
									yAxis={[
										[
											thongKeTaiChinhKHHĐ?.choDuyet ?? 0,
											thongKeTaiChinhKHHĐ?.daDuyet ?? 0,
											thongKeTaiChinhKHHĐ?.duThao ?? 0,
											thongKeTaiChinhKHHĐ?.yeuCauChinhSua ?? 0,
										],
									]}
									yLabel={[intl.formatMessage({ id: 'trangchu.thongke.sotien' })]}
									height={300}
									otherOptions={{ legend: { position: 'right' } }}
									formatY={tienVietNamRutGon}
								/>
							</Col>

							<Col span={24} md={12}>
								<div className='fw500'>{intl.formatMessage({ id: 'trangchu.khhd.doituong' })}</div>
								<DonutChart
									showTotal
									xAxis={[
										intl.formatMessage({ id: 'trangchu.khhd.canbo' }),
										intl.formatMessage({ id: 'trangchu.khhd.giangvien' }),
										intl.formatMessage({ id: 'trangchu.khhd.sinhvien' }),
										intl.formatMessage({ id: 'trangchu.khhd.khac' }),
									]}
									yAxis={[
										[
											thongKeTaiChinhKHHĐ?.thongKeTheoDoiTuong?.chiCanBo ?? 0,
											thongKeTaiChinhKHHĐ?.thongKeTheoDoiTuong?.chiGiangVien ?? 0,
											thongKeTaiChinhKHHĐ?.thongKeTheoDoiTuong?.chiSinhVien ?? 0,
											thongKeTaiChinhKHHĐ?.thongKeTheoDoiTuong?.chiKhac ?? 0,
										],
									]}
									yLabel={[intl.formatMessage({ id: 'trangchu.thongke.sotien' })]}
									height={300}
									otherOptions={{ legend: { position: 'right' } }}
									formatY={tienVietNamRutGon}
								/>
							</Col>
						</Row>
					</div>
				</Carousel>
			</Spin>
		</Card>
	);
};

export default CharThongKeKHHĐ;
