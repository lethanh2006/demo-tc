import DonutChart from '@/components/Chart/DonutChart';
import MyDateRangePicker from '@/components/MyDatePicker/RangePicker';
import { EOperatorType } from '@/components/Table/constant';
import SelectDotThu from '@/pages/TaiChinh/Thu/DotThu/components/Select';
import { EKieuHienThi, KieuHienThi, transactionPaymentLabel } from '@/services/TaiChinh/constant';
import dayjs from '@/utils/dayjs';
import { tienVietNam, tienVietNamRutGon } from '@/utils/utils';
import { InfoCircleOutlined } from '@ant-design/icons';
import { Card, Col, Divider, Empty, Row, Segmented, Select, Space, Spin, Tooltip } from 'antd';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import { useMediaQuery } from 'react-responsive';
import SplitPane from 'react-split-pane';
import Pane from 'react-split-pane/lib/Pane';
import { useIntl, useModel } from 'umi';
import CardSoLuongGiaoDich from './CardSoLuongGiaoDich';

const ChartHinhThuc = (props: { isDotThu?: boolean }) => {
	const intl = useIntl();
	const { isDotThu } = props;
	const { loading, dataThongKe, thongKeGiaoDichdModel, thongKeSoLuongGiaoDichNganHangModel, dataTongTienNganHang } =
		useModel('thu.giaodich');
	const { record: recDotThu, setRecord: setDotThu, danhSach: danhSachDotThu } = useModel('thu.dotthu');
	const { record: recPhanVung } = useModel('core.phanvunguser');
	const isMobile = useMediaQuery({ query: '(max-width: 767px)' });
	const [paneSize, setPaneSize] = useState('65%');
	const [kieuHienThi, setKieuHienThi] = useState<EKieuHienThi>(EKieuHienThi.NGAY);
	const [dateRange, setDateRange] = useState<string[]>([
		dayjs().startOf('M').toISOString(),
		dayjs().endOf('M').toISOString(),
	]);

	const [yearSelect, setYearSelect] = useState(dayjs().year());

	const colors = ['#c0171e', '#f2a11a', '#3583f0', '#0cb8ac', '#489e19'];

	const handlePaneSizeChange = (size: any) => setPaneSize(size[0]);

	useEffect(() => {
		thongKeGiaoDichdModel(
			{
				condition: { idDotThu: recDotThu?._id },
				filters:
					kieuHienThi === EKieuHienThi.NGAY
						? [
								{
									active: true,
									field: 'transactionDate',
									values: [dateRange[0], dateRange[1]],
									operator: EOperatorType.BETWEEN,
								},
							]
						: undefined,
			},
			{ dataPartitionCode: recPhanVung?.dataPartitionCode },
		);

		if (recDotThu?._id && !!isDotThu) {
			thongKeSoLuongGiaoDichNganHangModel(recDotThu?._id, {
				filters:
					kieuHienThi === EKieuHienThi.NGAY
						? [
								{
									active: true,
									field: 'transactionDate',
									values: [dateRange[0], dateRange[1]],
									operator: EOperatorType.BETWEEN,
								},
							]
						: undefined,
			});
		}
	}, [recDotThu?._id, recPhanVung?.dataPartitionCode, isDotThu, dateRange, kieuHienThi]);

	return (
		<Card
			title={
				<>
					{intl.formatMessage({ id: 'trangchu.hinhthuc.title' })}{' '}
					<Tooltip title={intl.formatMessage({ id: 'trangchu.tooltip.giaodichnop' })}>
						<InfoCircleOutlined />
					</Tooltip>
				</>
			}
			style={{ height: '100%' }}
			variant='borderless'
			className={isDotThu ? 'card-borderless card-thong-ke' : 'card-thong-ke'}
			styles={isDotThu ? { body: { padding: '8px 0 0 0' }, header: { padding: 0 } } : undefined}
		>
			<Space wrap style={{ marginBottom: 12 }}>
				{!isDotThu ? (
					<SelectDotThu
						style={{ width: 250 }}
						allowClear
						value={recDotThu?._id}
						onChange={(val) => setDotThu(danhSachDotThu.find((item) => item._id === val))}
					/>
				) : null}

				<Segmented
					value={kieuHienThi}
					onChange={(val) => setKieuHienThi(val as EKieuHienThi)}
					options={Object.entries(EKieuHienThi).map(([val, item]) => ({
						key: val,
						value: item,
						label: KieuHienThi[item],
					}))}
				/>

				{kieuHienThi === EKieuHienThi.NGAY ? (
					<MyDateRangePicker
						value={[dayjs(dateRange[0]), dayjs(dateRange[1])]}
						onChange={(val: any) => setDateRange(val)}
						ranges={{
							[intl.formatMessage({ id: 'trangchu.date.homnay' })]: [dayjs(), dayjs()],
							[intl.formatMessage({ id: 'trangchu.date.tuannay' })]: [dayjs().startOf('week'), dayjs().endOf('week')],
							[intl.formatMessage({ id: 'trangchu.date.thangnay' })]: [dayjs().startOf('M'), dayjs().endOf('M')],
						}}
					/>
				) : kieuHienThi === EKieuHienThi.THANG ? (
					<Select
						placeholder={intl.formatMessage({ id: 'trangchu.date.chonnam' })}
						style={{ width: 150 }}
						value={yearSelect}
						options={_.range(2020, dayjs().year() + 1).map((item) => ({
							key: item,
							value: item,
							label: item,
						}))}
						onChange={(val) => setYearSelect(val)}
					/>
				) : null}
			</Space>

			<Spin spinning={loading}>
				<SplitPane split={isMobile ? 'horizontal' : 'vertical'} onChange={handlePaneSizeChange}>
					<Pane initialSize={paneSize} minSize='40%'>
						<div className='fw500' style={{ marginBottom: 8 }}>
							{intl.formatMessage({ id: 'trangchu.thongtinchung' })}
						</div>
						<CardSoLuongGiaoDich dateRange={dateRange} kieuHienThi={kieuHienThi} yearSelect={yearSelect} />
					</Pane>

					<Pane minSize='20%'>
						<div className='fw500' style={{ marginBottom: 8 }}>
							{intl.formatMessage({ id: 'trangchu.hinhthuc.thanhtoan' })}{' '}
							{dateRange.length && kieuHienThi === EKieuHienThi.NGAY
								? `(${dayjs(dateRange?.[0]).format('DD/MM/YYYY')} - ${dayjs(dateRange?.[1]).format('DD/MM/YYYY')})`
								: intl.formatMessage({ id: 'trangchu.date.tatca' })}
						</div>
						{dataThongKe.length ? (
							<DonutChart
								showTotal
								xAxis={dataThongKe.map((item) => transactionPaymentLabel[item.paymentType])}
								yAxis={[dataThongKe.map((item) => item?.tongThu)]}
								yLabel={[intl.formatMessage({ id: 'trangchu.thongke.sotien' })]}
								height={300}
								otherOptions={{ legend: { position: 'bottom' } }}
								formatY={tienVietNamRutGon}
							/>
						) : (
							<Empty
								description={intl.formatMessage({ id: 'trangchu.common.noData' })}
								style={{ marginBottom: 32, marginTop: 32 }}
							/>
						)}

						{isDotThu && !!dataTongTienNganHang.length ? (
							<>
								<Divider>{intl.formatMessage({ id: 'trangchu.hinhthuc.chitietnganhang' })}</Divider>

								{dataTongTienNganHang.map((item, index) => {
									const randomColor = colors[index % colors.length];

									return (
										// eslint-disable-next-line react/no-array-index-key
										<Row key={index} align='middle' gutter={[8, 8]} style={{ marginBottom: '8px' }}>
											<Col>
												<span
													style={{
														display: 'inline-block',
														width: '10px',
														height: '10px',
														backgroundColor: randomColor,
														borderRadius: '50%',
													}}
												/>
											</Col>
											<Col flex='auto'>{item?.bank ?? intl.formatMessage({ id: 'trangchu.hinhthuc.khac' })}</Col>
											<Col>
												<span style={{ color: randomColor, fontWeight: 'bold' }}>
													{tienVietNam(item?.totalAmount ?? 0)}
												</span>
											</Col>
										</Row>
									);
								})}
							</>
						) : null}
					</Pane>
				</SplitPane>
			</Spin>
		</Card>
	);
};

export default ChartHinhThuc;
