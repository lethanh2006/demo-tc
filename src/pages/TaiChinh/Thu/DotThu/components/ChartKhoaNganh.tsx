import ColumnChart from '@/components/Chart/ColumnChart';
import { tienVietNamRutGon } from '@/utils/utils';
import { Segmented, Spin } from 'antd';
import _ from 'lodash';
import { useState } from 'react';
import { useModel } from 'umi';

const ChartKhoaNganh = () => {
	const { dataKhoaNganhDotThu, loading } = useModel('thu.hoadon');
	const [view, setView] = useState<string>('1');
	const dsKhoa = _.uniqBy(dataKhoaNganhDotThu, (item) => item.maKhoaSinhVien);
	const dsNganh = _.uniqBy(dataKhoaNganhDotThu, (item) => item.maNganh);
	const dataHienThi = view === '1' ? dsNganh : dsKhoa;

	return (
		<Spin spinning={loading}>
			{dataHienThi.length ? (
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
						xAxis={view === '1' ? dsNganh.map((item) => item.maNganh) : dsKhoa.map((item) => item.maKhoaSinhVien)}
						series={[
							{
								name: 'Phải thu',
								data: dataHienThi.map((item) => ({
									x: view === '1' ? item.maNganh : item.maKhoaSinhVien,
									y: (item.soTienPhaiThu ?? 0) - (item.soTienKhuyenMai ?? 0),
									goals: [
										{
											name: 'Đã thu',
											value: item.soTienDaThu,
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
