import ColumnChart from '@/components/Chart/ColumnChart';
import { useEffect } from 'react';
import { useModel } from 'umi';

const ThongKeThuTheoKhoanThu = (props: { dotThu?: string }) => {
	const { thongKeTheoKhoanThuModel, dataThongKeTheoKhoanThu } = useModel('thu.chitietthu');
	useEffect(() => {
		thongKeTheoKhoanThuModel({ condition: { dotThu: props.dotThu } });
	}, [props.dotThu]);

	return (
		<ColumnChart
			height={500}
			yLabel={['Số tiền']}
			xAxis={dataThongKeTheoKhoanThu?.filter((item) => item.maKhoanThu)?.map((item) => item.maKhoanThu)}
			series={[
				{
					name: 'Phải thu',
					data: dataThongKeTheoKhoanThu
						.filter((item) => item.maKhoanThu)
						.map((item) => ({
							x: item.maKhoanThu,
							y: item.totalAmountDue,
							goals: [
								{
									name: 'Đã thu',
									value: item.totalAmountPaid,
									strokeHeight: 5,
									strokeColor: '#0ed10a',
								},
								{
									name: 'Còn lại',
									value: item.totalAmountRemaining,
									strokeHeight: 5,
									strokeColor: '#775DD0',
								},
							],
						})),
				},
			]}
		/>
	);
};

export default ThongKeThuTheoKhoanThu;
