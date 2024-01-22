import ColumnChart from '@/components/Chart/ColumnChart';
import DonutChart from '@/components/Chart/DonutChart';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import { tienVietNamRutGon } from '@/utils/utils';
import { Card, Empty, Spin } from 'antd';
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
	const isMobile = useMediaQuery({ query: '(max-width: 767px)' });
	const [paneSize, setPaneSize] = useState('35%');
	const { idDotThu, userMaKhoaSinhVien, userMaNganh } = props;

	const handlePaneSizeChange = (size: any) => setPaneSize(size[0]);

	useEffect(() => {
		thongKeDashboardModel({ idDotThu, userMaKhoaSinhVien, userMaNganh });
	}, [idDotThu, userMaKhoaSinhVien, userMaNganh]);
	if (props.hideDetail)
		return dataThongKe.length ? (
			<Spin spinning={loading}>
				<DonutChart
					showTotal
					xAxis={dataThongKe.map((item) => item?.khoanThu?.name ?? item.maKhoanThu)}
					yAxis={[dataThongKe.map((item) => (item.totalAmountDue ?? 0) - (item.totalAmountDiscount ?? 0))]}
					yLabel={['Số tiền']}
					height={320}
					otherOptions={{ legend: { position: 'bottom' } }}
					formatY={tienVietNamRutGon}
				/>
			</Spin>
		) : (
			<Empty description='Không có dữ liệu thống kê' style={{ margin: '32px 0' }} />
		);
	return (
		<Card
			className='card-thong-ke'
			loading={loading}
			title='Thống kê thu theo loại khoản thu'
			style={{ height: 'auto' }}
			bordered={props.idDotThu ? false : true}
		>
			<SplitPane split={isMobile ? 'horizontal' : 'vertical'} onChange={handlePaneSizeChange}>
				<Pane initialSize={paneSize} minSize='20%'>
					<div className='fw500' style={{ marginBottom: 8 }}>
						Tổng quan
					</div>
					<DonutChart
						showTotal
						xAxis={dataThongKe.map((item) => item?.khoanThu?.name ?? item.maKhoanThu)}
						yAxis={[dataThongKe.map((item) => item.totalAmountDue)]}
						yLabel={['Số tiền']}
						height={320}
						otherOptions={{ legend: { position: 'bottom', show: dataThongKe.length <= 5 } }}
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
						otherOptions={{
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
						}}
					/>
				</Pane>
			</SplitPane>
		</Card>
	);
};

export default ChartLoaiKhoanThu;
