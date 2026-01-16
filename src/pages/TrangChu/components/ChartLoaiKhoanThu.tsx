import ColumnChart from '@/components/Chart/ColumnChart';
import DonutChart from '@/components/Chart/DonutChart';
import MyDateRangePicker from '@/components/MyDatePicker/RangePicker';
import { EOperatorType } from '@/components/Table/constant';
import SelectNguonThu from '@/pages/TaiChinh/Thu/NguonThu/components/Select';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import dayjs from '@/utils/dayjs';
import { tienVietNam, tienVietNamRutGon } from '@/utils/utils';
import { InfoCircleOutlined } from '@ant-design/icons';
import { Card, Empty, Segmented, Space, Spin, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useMediaQuery } from 'react-responsive';
import SplitPane from 'react-split-pane';
import Pane from 'react-split-pane/lib/Pane';
import { useIntl, useModel } from 'umi';

const ChartLoaiKhoanThu = (
	props: HoaDon.TCondition & {
		hideDetail?: boolean;
	},
) => {
	const intl = useIntl();
	const { dataThongKe, thongKeDashboardModel, loading } = useModel('thu.hoadonchitiet');
	const { record: recNguonThu, setRecord: setNguonThu, danhSach: danhSachNguonThu } = useModel('thu.nguonthu');
	const { getAllModel: getKhoanThu, loading: loadingKhoanThu } = useModel('thu.khoanthu');
	const { record: recPhanVung } = useModel('core.phanvunguser');
	const isMobile = useMediaQuery({ query: '(max-width: 767px)' });
	const [paneSize, setPaneSize] = useState('35%');
	const [mapKhoanThu, setMapKhoanThu] = useState<Record<string, KhoanThu.IRecord>>({});
	const [dateRange, setDateRange] = useState<string[]>([
		dayjs().startOf('y').toISOString(),
		dayjs().endOf('y').toISOString(),
	]);
	const [segmented, setSegmented] = useState<string>('all');
	const { idDotThu, userMaKhoaSinhVien, userMaNganh, hideDetail } = props;

	const handlePaneSizeChange = (size: any) => setPaneSize(size[0]);

	useEffect(() => {
		thongKeDashboardModel(
			{ idDotThu, userMaKhoaSinhVien, userMaNganh },
			!hideDetail && dateRange.length === 2
				? [
						{
							active: true,
							field: 'createdAt',
							values: [dateRange[0], dateRange[1]],
							operator: EOperatorType.BETWEEN,
						},
					]
				: undefined,
			{ dataPartitionCode: recPhanVung?.dataPartitionCode },
		);
	}, [idDotThu, userMaKhoaSinhVien, userMaNganh, dateRange, recPhanVung?.dataPartitionCode]);

	useEffect(() => {
		getKhoanThu(false, undefined, { maNguonThu: recNguonThu?.ma }).then((res) => {
			const map = res.reduce((prev, cur) => Object.assign(prev, { [cur.ma]: cur }), {});
			setMapKhoanThu(map);
		});
	}, [recNguonThu?.ma]);

	// Ở màn thống kê đợt thu
	if (hideDetail)
		return (
			<Spin spinning={loading}>
				{dataThongKe.length ? (
					<DonutChart
						showTotal
						xAxis={dataThongKe.map(
							(item) =>
								item?.khoanThu?.name ??
								item.maKhoanThu ??
								intl.formatMessage({ id: 'trangchu.loaikhoanthu.khongxacdinh' }),
						)}
						yAxis={[dataThongKe.map((item) => (item.totalAmountDue ?? 0) - (item.totalAmountDiscount ?? 0))]}
						yLabel={[intl.formatMessage({ id: 'trangchu.thongke.sotien' })]}
						height={320}
						otherOptions={{ legend: { position: 'bottom' } }}
						formatY={tienVietNamRutGon}
					/>
				) : (
					<Empty description={intl.formatMessage({ id: 'trangchu.common.noData' })} style={{ margin: '32px 0' }} />
				)}
			</Spin>
		);

	// Ở trang chủ
	const dataHienThi = dataThongKe.filter(
		(item) => item.maKhoanThu && (!recNguonThu?.ma || Object.keys(mapKhoanThu).includes(item.maKhoanThu)),
	);

	const getChartData = () => {
		switch (segmented) {
			case 'collected':
				return dataHienThi.map((item) => item.totalAmountPaid ?? 0);
			case 'uncollected':
				return dataHienThi.map((item) => item.totalAmountRemaining ?? 0);
			default:
				return dataHienThi.map((item) => (item.totalAmountDue ?? 0) - (item.totalAmountDiscount ?? 0));
		}
	};

	return (
		<Card
			title={
				<>
					{intl.formatMessage({ id: 'trangchu.loaikhoanthu.title' })}{' '}
					<Tooltip title={intl.formatMessage({ id: 'trangchu.tooltip.loaikhoanthu' })}>
						<InfoCircleOutlined />
					</Tooltip>
				</>
			}
			variant='borderless'
			className={props.idDotThu ? 'card-borderless card-thong-ke' : 'card-thong-ke'}
			styles={props.idDotThu ? { body: { padding: '8px 0 0 0' }, header: { padding: 0 } } : undefined}
		>
			<Space style={{ marginBottom: 12 }} wrap>
				<SelectNguonThu
					style={{ width: 250 }}
					allowClear
					selectMa
					value={recNguonThu?.ma}
					onChange={(val: any) => setNguonThu(danhSachNguonThu.find((item) => item.ma === val))}
				/>
				<MyDateRangePicker
					value={[dayjs(dateRange[0]), dayjs(dateRange[1])]}
					onChange={(val: any) => setDateRange(val)}
					ranges={{
						[intl.formatMessage({ id: 'trangchu.date.thangnay' })]: [dayjs().startOf('M'), dayjs().endOf('M')],
						[intl.formatMessage({ id: 'trangchu.date.6tdau' })]: [
							dayjs().startOf('year'),
							dayjs().startOf('year').add(6, 'months').add(-1, 'd'),
						],
						[intl.formatMessage({ id: 'trangchu.date.6tcuoi' })]: [
							dayjs().startOf('year').add(6, 'months'),
							dayjs().endOf('year'),
						],
						[intl.formatMessage({ id: 'trangchu.date.namnay' })]: [dayjs().startOf('year'), dayjs().endOf('year')],
					}}
				/>
			</Space>

			<Spin spinning={loading || loadingKhoanThu}>
				{dataHienThi.length ? (
					<SplitPane split={isMobile ? 'horizontal' : 'vertical'} onChange={handlePaneSizeChange}>
						<Pane initialSize={paneSize} minSize='20%'>
							<div className='fw500' style={{ marginBottom: 8 }}>
								{intl.formatMessage({ id: 'trangchu.thongtinchung' })}
							</div>

							<div style={{ marginBottom: 8 }}>
								<Segmented
									options={[
										{ value: 'all', label: intl.formatMessage({ id: 'trangchu.chedochinhsach.tongcong' }) },
										{ value: 'collected', label: intl.formatMessage({ id: 'trangchu.loaikhoanthu.dathu' }) },
										{ value: 'uncollected', label: intl.formatMessage({ id: 'trangchu.loaikhoanthu.chuathu' }) },
									]}
									value={segmented}
									onChange={(val) => setSegmented(val.toString())}
								/>
							</div>

							{(() => {
								const chartRawData = getChartData();
								const chartLabels = dataHienThi.map((item) => item?.khoanThu?.name ?? item.maKhoanThu);

								const filtered = chartRawData
									.map((val, idx) => ({ label: chartLabels[idx], value: val }))
									.filter((item) => item.value > 0);

								const filteredLabels = filtered.map((item) => item.label);
								const filteredValues = filtered.map((item) => item.value);

								return (
									<DonutChart
										showTotal
										xAxis={filteredLabels}
										yAxis={[filteredValues]}
										yLabel={[intl.formatMessage({ id: 'trangchu.thongke.sotien' })]}
										height={320}
										otherOptions={{
											legend: { position: 'bottom', show: filteredLabels.length <= 5 },
										}}
										formatY={tienVietNamRutGon}
									/>
								);
							})()}
						</Pane>

						<Pane minSize='40%'>
							<div className='fw500' style={{ marginBottom: 8 }}>
								{intl.formatMessage({ id: 'trangchu.loaikhoanthu.chitiet' })}
							</div>
							<ColumnChart
								height={320}
								yLabel={[intl.formatMessage({ id: 'trangchu.thongke.sotien' })]}
								series={[
									{
										name: intl.formatMessage({ id: 'trangchu.loaikhoanthu.dathu' }),
										data: dataHienThi.map((item) => item.totalAmountPaid),
										color: 'var(--ant-success-color)',
									},
									{
										name: intl.formatMessage({ id: 'trangchu.loaikhoanthu.chuathu' }),
										data: dataHienThi.map(
											(item) => (item.totalAmountDue ?? 0) - (item.totalAmountDiscount ?? 0) - item.totalAmountPaid,
										),
										color: 'var(--ant-error-color)',
									},
								]}
								otherOptions={{
									chart: {
										stacked: true,
										stackType: '100%',
									},
									yaxis: {
										labels: { formatter: (val) => tienVietNamRutGon(val, '') },
									},
									xaxis: {
										categories: dataHienThi.map((item) => item?.khoanThu?.name ?? item.maKhoanThu),
										labels: {
											rotate: -35,
											style: { fontSize: '11px' },
											formatter: (val) => (val.length > 15 ? val.slice(0, 15) + '…' : val),
										},
									},
									plotOptions: { bar: { columnWidth: '10%' } },
									responsive: [
										{
											breakpoint: 1600,
											options: {
												plotOptions: {
													bar: {
														columnWidth: '20%',
													},
												},
											},
										},
									],
									legend: {
										show: false,
									},
									tooltip: {
										shared: true,
										intersect: false,
										inverseOrder: true,
										x: { formatter: (xval) => mapKhoanThu?.[xval]?.name ?? xval },
										y: { formatter: (val) => tienVietNam(val) },
									},
								}}
							/>
						</Pane>
					</SplitPane>
				) : (
					<Empty description={intl.formatMessage({ id: 'trangchu.common.noData' })} style={{ margin: '32px 0' }} />
				)}
			</Spin>
		</Card>
	);
};

export default ChartLoaiKhoanThu;
