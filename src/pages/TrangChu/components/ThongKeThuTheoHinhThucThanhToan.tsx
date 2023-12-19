import DonutChart from '@/components/Chart/DonutChart';
import { transactionPaymentLabel } from '@/services/TaiChinh/constant';
import { useEffect } from 'react';
import { useModel } from 'umi';

const ThongKeThuTheoHinhThucThanhToan = (props: { dotThu?: string }) => {
	const { thongKeTheoHinhThucThanhToanModel, dataThongKeTheoHinhThucThanhToan } = useModel('thu.chitietthu');
	useEffect(() => {
		thongKeTheoHinhThucThanhToanModel({ condition: { dotThu: props.dotThu } });
	}, [props.dotThu]);

	return (
		<DonutChart
			showTotal
			xAxis={dataThongKeTheoHinhThucThanhToan.map((item) => transactionPaymentLabel[item.paymentType])}
			yAxis={[dataThongKeTheoHinhThucThanhToan.map((item) => item?.tongThu)]}
			yLabel={['Số tiền']}
			height={300}
		/>
	);
};

export default ThongKeThuTheoHinhThucThanhToan;
