import ColumnChart from '@/components/Chart/ColumnChart';
import MyDateRangePicker from '@/components/MyDatePicker/RangePicker';
import { EKieuHienThi, KieuHienThi } from '@/services/TaiChinh/constant';
import { tienVietNam, tienVietNamRutGon } from '@/utils/utils';
import { Empty, Segmented, Select, Space } from 'antd';
import _ from 'lodash';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const CardSoLuongGiaoDich = () => {
	const { thongKeSoLuongGiaoDichModel, dataTongTienGiaoDich } = useModel('thu.giaodich');
	const { record: recDotThu } = useModel('thu.dotthu');
	const { record: recPhanVung } = useModel('core.phanvunguser');
	const [kieuHienThi, setKieuHienThi] = useState<EKieuHienThi>(EKieuHienThi.NGAY);
	const [dateRange, setDateRange] = useState<string[]>([
		moment().startOf('M').toISOString(),
		moment().endOf('M').toISOString(),
	]);
	const [yearSelect, setYearSelect] = useState(moment().year());
	const dataHienThi = dataTongTienGiaoDich.sort((a, b) => (a.title > b.title ? 1 : -1));

	useEffect(() => {
		thongKeSoLuongGiaoDichModel(
			kieuHienThi,
			{
				condition: {
					idDotThu: recDotThu?._id,
					startDate:
						kieuHienThi === EKieuHienThi.NGAY
							? dateRange?.[0]
							: kieuHienThi === EKieuHienThi.THANG
							? moment({ year: yearSelect }).startOf('year')
							: undefined,
					endDate:
						kieuHienThi === EKieuHienThi.NGAY
							? dateRange?.[1]
							: kieuHienThi === EKieuHienThi.THANG
							? moment({ year: yearSelect }).endOf('year')
							: undefined,
				},
			},
			{ dataPartitionCode: recPhanVung?.dataPartitionCode },
		);
	}, [kieuHienThi, recDotThu?._id, dateRange, yearSelect, recPhanVung?.dataPartitionCode]);

	return (
		<>
			<Space style={{ marginBottom: 12 }} wrap>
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
						value={[moment(dateRange[0]), moment(dateRange[1])]}
						onChange={(val: any) => setDateRange(val)}
						ranges={{
							'Hôm nay': [moment(), moment()],
							'Tuần này': [moment().startOf('week'), moment().endOf('week')],
							'Tháng này': [moment().startOf('M'), moment().endOf('M')],
						}}
					/>
				) : kieuHienThi === EKieuHienThi.THANG ? (
					<Select
						placeholder='Chọn năm'
						style={{ width: 150 }}
						value={yearSelect}
						options={_.range(2020, moment().year() + 1).map((item) => ({
							key: item,
							value: item,
							label: item,
						}))}
						onChange={(val) => setYearSelect(val)}
					/>
				) : null}
			</Space>

			{dataHienThi.length ? (
				<ColumnChart
					yLabel={['Số tiền']}
					xAxis={dataHienThi?.map((item) => item.title ?? '')}
					yAxis={[dataHienThi?.map((item) => item.totalAmount ?? 0)]}
					showTotal
					type={dataHienThi.length && dataHienThi.length >= 12 ? 'area' : 'bar'}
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
											columnWidth: '40%',
										},
									},
								},
							},
						],
						tooltip: {
							shared: true,
							intersect: false,
							y: { formatter: (val) => tienVietNam(val) },
						},
					}}
				/>
			) : (
				<Empty description='Không có dữ liệu' style={{ marginBottom: 32, marginTop: 32 }} />
			)}
		</>
	);
};

export default CardSoLuongGiaoDich;
