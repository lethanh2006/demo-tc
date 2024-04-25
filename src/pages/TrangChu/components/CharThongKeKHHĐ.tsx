import ColumnChart from '@/components/Chart/ColumnChart';
import DonutChart from '@/components/Chart/DonutChart';
import SelectDotKeHoachNam from '@/pages/KeHoachHoatDong/DotKeHoachNam/Select';
import { tienVietNamRutGon } from '@/utils/utils';
import { Card, Spin } from 'antd';
import { useEffect, useState } from 'react';
import { useMediaQuery } from 'react-responsive';
import SplitPane from 'react-split-pane';
import Pane from 'react-split-pane/lib/Pane';
import { useModel } from 'umi';

const CharThongKeKHHĐ = () => {
	const isMobile = useMediaQuery({ query: '(max-width: 767px)' });
	const [paneSize, setPaneSize] = useState('50%');
	const { record: recDotKeHoachNam, setRecord: setRecDotKeKhoachNam, danhSach } = useModel('kehoachnam.dotkehoachnam');
	const { thongKeTaiChinhKHHĐModel, thongKeTaiChinhKHHĐ, loading } = useModel('kehoachnam.kehoachhoatdong');

	const handlePaneSizeChange = (size: any) => setPaneSize(size[0]);

	useEffect(() => {
		thongKeTaiChinhKHHĐModel({
			condition: { dotKeHoachNamId: recDotKeHoachNam?._id },
		});
	}, [recDotKeHoachNam?._id]);

	return (
		<Card title='Thống kê dự toán kế hoạch hoạt động' className='card-thong-ke' style={{ height: 'auto' }}>
			<div style={{ marginBottom: 12 }}>
				<SelectDotKeHoachNam
					allowClear
					style={{ width: 250 }}
					value={recDotKeHoachNam?._id}
					onChange={(val) => setRecDotKeKhoachNam(danhSach.find((item) => item._id === val))}
				/>
			</div>
			<Spin spinning={loading}>
				<SplitPane split={isMobile ? 'horizontal' : 'vertical'} onChange={handlePaneSizeChange}>
					<Pane initialSize={paneSize} minSize='40%'>
						<div className='fw500' style={{ marginBottom: 8 }}>
							Dự toán kinh phí kế hoạch
						</div>
						<DonutChart
							showTotal
							xAxis={thongKeTaiChinhKHHĐ?.danhSachLinhVuc?.map((item: any) => item?.tenLinhVuc)}
							yAxis={[thongKeTaiChinhKHHĐ?.danhSachLinhVuc?.map((item: any) => item?.tongTien)]}
							yLabel={['Số tiền']}
							height={300}
							otherOptions={{ legend: { position: 'bottom' } }}
							formatY={tienVietNamRutGon}
						/>
					</Pane>

					<Pane minSize='40%'>
						<div className='fw500' style={{ marginBottom: 8 }}>
							Trạng thái kế hoạch hoạt động
						</div>
						<ColumnChart
							height={320}
							yLabel={['Số tiền']}
							xAxis={['Chờ duyệt', 'Đã duyệt', 'Dự thảo', 'Yêu cầu chỉnh sửa']}
							yAxis={[
								[
									thongKeTaiChinhKHHĐ?.choDuyet,
									thongKeTaiChinhKHHĐ?.daDuyet,
									thongKeTaiChinhKHHĐ?.duThao,
									thongKeTaiChinhKHHĐ?.yeuCauChinhSua,
								],
							]}
							otherOptions={{
								chart: {
									stacked: true,
								},
								yaxis: {
									labels: { formatter: (val) => tienVietNamRutGon(val, '') },
								},
								plotOptions: { bar: { columnWidth: '20%' } },
								responsive: [
									{
										breakpoint: 1600,
										options: {
											plotOptions: {
												bar: {
													columnWidth: '40%',
												},
											},
										},
									},
								],
								legend: {
									show: false,
								},
							}}
						/>
					</Pane>
				</SplitPane>
			</Spin>
		</Card>
	);
};

export default CharThongKeKHHĐ;
