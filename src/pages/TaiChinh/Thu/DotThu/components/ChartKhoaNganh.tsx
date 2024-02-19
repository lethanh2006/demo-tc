import ColumnChart from '@/components/Chart/ColumnChart';
import { tienVietNamRutGon } from '@/utils/utils';
import { Segmented, Spin } from 'antd';
import _ from 'lodash';
import { useState } from 'react';
import { useModel } from 'umi';

const ChartKhoaNganh = () => {
	const { dataKhoaNganhDotThu, loading } = useModel('thu.hoadon');
	const [view, setView] = useState<string>('1');
	const dataHienThi = _.groupBy(dataKhoaNganhDotThu, (item) => (view === '1' ? item.maNganh : item.maKhoaSinhVien));
	const xAxis = Object.values(dataHienThi).map((item) => (view === '1' ? item[0].maNganh : item[0].tenKhoaSinhVien));

	return (
		<Spin spinning={loading}>
			{xAxis.length ? (
				<>
					<Segmented
						value={view}
						options={[
							{ value: '1', label: 'Theo ngành' },
							{ value: '2', label: 'Theo khóa' },
						]}
						onChange={(val) => setView(val.toString())}
						style={{ marginBottom: 8 }}
					/>
					<ColumnChart
						height={320}
						yLabel={['Số tiền']}
						xAxis={xAxis}
						series={[
							{
								name: 'Phải thu',
								data: Object.values(dataHienThi).map((item) => ({
									x: xAxis,
									y: _.sumBy(item, (j) => (j.soTienPhaiThu ?? 0) - (j.soTienKhuyenMai ?? 0)),
									goals: [
										{
											name: 'Đã thu',
											value: _.sumBy(item, (j) => j.soTienDaThu ?? 0),
											strokeHeight: 5,
											strokeColor: '#0ed10a',
										},
									],
								})),
							},
						]}
						otherOptions={{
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
												columnWidth: '20%',
											},
										},
									},
								},
							],
						}}
					/>
				</>
			) : null}
		</Spin>
	);
};

export default ChartKhoaNganh;
