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
			xAxis={dataThongKeTheoKhoanThu?.filter((item) => item._id)?.map((item) => item._id)}
			series={[
				{
					name: 'Đã thu',
					data: dataThongKeTheoKhoanThu
						.filter((item) => item._id)
						.map((item) => ({
							x: item._id,
							y: item.totalPaid,
							goals: [
								{
									name: 'Phải thu',
									value: item.totalDue,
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
