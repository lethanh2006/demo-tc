import ColumnChart from '@/components/Chart/ColumnChart';
import DonutChart from '@/components/Chart/DonutChart';
import SelectNguonThu from '@/pages/TaiChinh/Thu/NguonThu/components/Select';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import { tienVietNamRutGon } from '@/utils/utils';
import { Card, Empty, Space, Spin } from 'antd';
import { useEffect, useState } from 'react';
import { useMediaQuery } from 'react-responsive';
import SplitPane from 'react-split-pane';
import Pane from 'react-split-pane/lib/Pane';
import { useModel } from 'umi';

const ChartLoaiKhoanThu = (
	props: HoaDon.TCondition & {
		hideDetail?: boolean;
	},
) => {
	const { dataThongKe, thongKeDashboardModel, loading } = useModel('thu.hoadonchitiet');
	const { record: recNguonThu, setRecord: setNguonThu, danhSach: danhSachNguonThu } = useModel('thu.nguonthu');
	const { getAllModel: getKhoanThu, loading: loadingKhoanThu } = useModel('thu.khoanthu');
	const isMobile = useMediaQuery({ query: '(max-width: 767px)' });
	const [paneSize, setPaneSize] = useState('35%');
	const [danhSachMaKhoanThu, setDanhSachMaKhoanThu] = useState<string[]>([]);
	const { idDotThu, userMaKhoaSinhVien, userMaNganh } = props;

	const handlePaneSizeChange = (size: any) => setPaneSize(size[0]);

	useEffect(() => {
		thongKeDashboardModel({ idDotThu, userMaKhoaSinhVien, userMaNganh });
	}, [idDotThu, userMaKhoaSinhVien, userMaNganh]);

	useEffect(() => {
		getKhoanThu(false, undefined, { maNguonThu: recNguonThu?.ma }).then((res) =>
			setDanhSachMaKhoanThu(res.map((item) => item.ma)),
		);
	}, [recNguonThu?.ma]);

	// Ở màn thống kê đợt thu
	if (props.hideDetail)
		return (
			<Spin spinning={loading}>
				{dataThongKe.length ? (
					<DonutChart
						showTotal
						xAxis={dataThongKe.map((item) => item?.khoanThu?.name ?? item.maKhoanThu)}
						yAxis={[dataThongKe.map((item) => (item.totalAmountDue ?? 0) - (item.totalAmountDiscount ?? 0))]}
						yLabel={['Số tiền']}
						height={320}
						otherOptions={{ legend: { position: 'bottom' } }}
						formatY={tienVietNamRutGon}
					/>
				) : (
					<Empty description='Không có dữ liệu' style={{ margin: '32px 0' }} />
				)}
			</Spin>
		);

	// Ở trang chủ
	const dataHienThi = dataThongKe.filter(
		(item) => item.maKhoanThu && (!recNguonThu?.ma || danhSachMaKhoanThu.includes(item.maKhoanThu)),
	);
	return (
		<Card
			className='card-thong-ke'
			loading={loading}
			title='Thống kê thu theo loại khoản thu'
			style={{ height: 'auto' }}
			bordered={props.idDotThu ? false : true}
		>
			<Space style={{ marginBottom: 12 }}>
				<SelectNguonThu
					style={{ width: 250 }}
					allowClear
					selectMa
					value={recNguonThu?.ma}
					onChange={(val: any) => setNguonThu(danhSachNguonThu.find((item) => item.ma === val))}
				/>
			</Space>

			<Spin spinning={loading || loadingKhoanThu}>
				{dataHienThi.length ? (
					<SplitPane split={isMobile ? 'horizontal' : 'vertical'} onChange={handlePaneSizeChange}>
						<Pane initialSize={paneSize} minSize='20%'>
							<div className='fw500' style={{ marginBottom: 8 }}>
								Tổng quan
							</div>
							<DonutChart
								showTotal
								xAxis={dataHienThi.map((item) => item?.khoanThu?.name ?? item.maKhoanThu)}
								yAxis={[dataHienThi.map((item) => (item.totalAmountDue ?? 0) - (item.totalAmountDiscount ?? 0))]}
								yLabel={['Số tiền']}
								height={320}
								otherOptions={{ legend: { position: 'bottom', show: dataHienThi.length <= 5 } }}
								formatY={tienVietNamRutGon}
							/>
						</Pane>

						<Pane minSize='40%'>
							<div className='fw500' style={{ marginBottom: 8 }}>
								Thống kê chi tiết
							</div>
							<ColumnChart
								height={320}
								yLabel={['Số tiền']}
								xAxis={dataHienThi.map((item) => item.maKhoanThu)}
								series={[
									{
										name: 'Đã thu',
										data: dataHienThi.map((item) => item.totalAmountPaid),
										color: 'var(--ant-success-color)',
									},
									{
										name: 'Chưa thu',
										data: dataHienThi.map(
											(item) => (item.totalAmountDue ?? 0) - (item.totalAmountDiscount ?? 0) - item.totalAmountPaid,
										),
										color: 'var(--ant-error-color)',
									},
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
				) : (
					<Empty description='Không có dữ liệu' style={{ margin: '32px 0' }} />
				)}
			</Spin>
		</Card>
	);
};

export default ChartLoaiKhoanThu;
