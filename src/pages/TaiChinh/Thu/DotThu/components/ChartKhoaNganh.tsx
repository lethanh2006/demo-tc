import ColumnChart from '@/components/Chart/ColumnChart';
import { tienVietNam, tienVietNamRutGon } from '@/utils/utils';
import { Segmented, Spin } from 'antd';
import _ from 'lodash';
import { useState } from 'react';
import { useIntl, useModel } from 'umi';

const ChartKhoaNganh = () => {
	const intl = useIntl();
	const { dataKhoaNganhDotThu, loading } = useModel('thu.hoadon');
	const [view, setView] = useState<string>('1');
	const dataHienThi = _.groupBy(dataKhoaNganhDotThu, (item) => (view === '1' ? item.maNganh : item.maKhoaSinhVien));
	const gHienThi = Object.values(dataHienThi);
	const xAxis = gHienThi.map((item) => (view === '1' ? item[0].tenNganh : item[0].tenKhoaSinhVien));

	return (
		<Spin spinning={loading}>
			{xAxis.length ? (
				<>
					<Segmented
						value={view}
						options={[
							{ value: '1', label: intl.formatMessage({ id: 'thongtinthu.dotthu.theonganh' }) },
							{ value: '2', label: intl.formatMessage({ id: 'thongtinthu.dotthu.theokhoa' }) },
						]}
						onChange={(val) => setView(val.toString())}
						style={{ marginBottom: 8 }}
					/>
					<ColumnChart
						height={320}
						yLabel={[intl.formatMessage({ id: 'thongtinthu.dotthu.sotien' })]}
						series={[
							{
								name: intl.formatMessage({ id: 'thongtinthu.dotthu.dathu' }),
								data: gHienThi.map((item) => _.sumBy(item, (j) => j.soTienDaThu)),
								color: 'var(--ant-success-color)',
							},
							{
								name: intl.formatMessage({ id: 'thongtinthu.dotthu.chuathu' }),
								data: gHienThi.map((item) =>
									_.sumBy(item, (j) => (j.soTienPhaiThu ?? 0) - (j.soTienKhuyenMai ?? 0) - j.soTienDaThu),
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
							xaxis: {
								categories: xAxis,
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
								x: { formatter: (val, opts) => xAxis[opts.dataPointIndex] },
								y: { formatter: (val) => tienVietNam(val) },
							},
						}}
					/>
				</>
			) : null}
		</Spin>
	);
};

export default ChartKhoaNganh;
