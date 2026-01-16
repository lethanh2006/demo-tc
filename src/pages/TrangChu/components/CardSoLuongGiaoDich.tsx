import ColumnChart from '@/components/Chart/ColumnChart';
import { EKieuHienThi } from '@/services/TaiChinh/constant';
import dayjs from '@/utils/dayjs';
import { tienVietNam, tienVietNamRutGon } from '@/utils/utils';
import { Empty } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const CardSoLuongGiaoDich = (props: { dateRange: any; kieuHienThi: EKieuHienThi; yearSelect: number }) => {
	const intl = useIntl();
	const { dateRange, kieuHienThi, yearSelect } = props;
	const { thongKeSoLuongGiaoDichModel, dataTongTienGiaoDich } = useModel('thu.giaodich');
	const { record: recDotThu } = useModel('thu.dotthu');
	const { record: recPhanVung } = useModel('core.phanvunguser');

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
								? dayjs({ year: yearSelect }).startOf('year')
								: undefined,
					endDate:
						kieuHienThi === EKieuHienThi.NGAY
							? dateRange?.[1]
							: kieuHienThi === EKieuHienThi.THANG
								? dayjs({ year: yearSelect }).endOf('year')
								: undefined,
				},
			},
			{ dataPartitionCode: recPhanVung?.dataPartitionCode },
		);
	}, [kieuHienThi, recDotThu?._id, dateRange, yearSelect, recPhanVung?.dataPartitionCode]);

	return (
		<>
			{dataHienThi.length ? (
				<ColumnChart
					yLabel={[intl.formatMessage({ id: 'trangchu.thongke.sotien' })]}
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
				<Empty
					description={intl.formatMessage({ id: 'trangchu.common.noData' })}
					style={{ marginBottom: 32, marginTop: 32 }}
				/>
			)}
		</>
	);
};

export default CardSoLuongGiaoDich;
