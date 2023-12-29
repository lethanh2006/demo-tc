import ColumnChart from '@/components/Chart/ColumnChart';
import LineChart from '@/components/Chart/LineChart';
import MyDateRangePicker from '@/components/MyDatePicker/RangePicker';
import { EKieuHienThi, KieuHienThi } from '@/services/TaiChinh/constant';
import { Segmented, Select, Space } from 'antd';
import _ from 'lodash';
import moment, { type Moment } from 'moment';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const CardSoLuongGiaoDich = () => {
	const { thongKeSoLuongGiaoDichModel, dataTongTienGiaoDich } = useModel('thu.giaodich');
	const { record: recDotThu } = useModel('thu.dotthu');

	const [kieuHienThi, setKieuHienThi] = useState<EKieuHienThi>(EKieuHienThi.NGAY);

	const [dateRange, setDateRange] = useState<Moment[] | string[]>([]);

	useEffect(() => {
		thongKeSoLuongGiaoDichModel(kieuHienThi, {
			condition: {
				idDotThu: recDotThu?._id,
				startDate: dateRange?.[0],
				endDate: dateRange?.[1],
			},
		});
	}, [kieuHienThi, recDotThu?._id, dateRange]);

	const handleYearChange = (val: any) => {
		const selectedYear = parseInt(val, 10);
		const startDate = moment({ year: selectedYear, month: 0, day: 1 });
		const endDate = moment({ year: selectedYear, month: 11, day: 31 });

		setDateRange([startDate.toISOString(), endDate.toISOString()]);
	};

	return (
		<>
			<Space style={{ marginBottom: 12 }}>
				<Segmented
					value={kieuHienThi}
					onChange={(val) => (setKieuHienThi(val as EKieuHienThi), setDateRange([]))}
					options={Object.entries(EKieuHienThi).map(([val, item]) => ({
						key: val,
						value: item,
						label: KieuHienThi[item],
					}))}
				/>

				{kieuHienThi === EKieuHienThi.NGAY ? (
					<MyDateRangePicker
						//  value={[dateRange[0], dateRange[1]]}
						onChange={(val: any) => setDateRange(val)}
					/>
				) : kieuHienThi === EKieuHienThi.THANG ? (
					<Select
						placeholder='Chọn năm'
						style={{ width: 200 }}
						options={_.range(2020, moment().year() + 1).map((item) => ({
							key: item,
							value: item.toString(),
							label: item.toString(),
						}))}
						onChange={handleYearChange}
					/>
				) : kieuHienThi === EKieuHienThi.NAM ? (
					<MyDateRangePicker
						// value={[dateRange[0], dateRange[1]]}
						format={'YYYY'}
						picker='year'
						onChange={(val: any) => setDateRange(val)}
					/>
				) : null}
			</Space>

			<>
				{kieuHienThi === EKieuHienThi.NGAY ? (
					<LineChart
						yAxis={[dataTongTienGiaoDich?.map((item) => item.totalAmount)]}
						yLabel={['Tổng tiền']}
						xAxis={dataTongTienGiaoDich?.map((item) => item.title)}
						formatY={(val) => val.toString()}
					/>
				) : (
					<ColumnChart
						yLabel={['Tổng tiền']}
						xAxis={dataTongTienGiaoDich?.map((item) => item.title)}
						yAxis={[dataTongTienGiaoDich?.map((item) => item.totalAmount)]}
					/>
				)}
			</>
		</>
	);
};

export default CardSoLuongGiaoDich;
