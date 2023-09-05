import DonutChart from '@/components/Chart/DonutChart';
import { MapKeyLoaiThanhToan } from '@/services/TaiChinh/constant';
import { useEffect } from 'react';
import { useModel } from 'umi';

const ThongKeThuTheoHinhThucThanhToan = (props: { dotThu?: string }) => {
	const { thongKeTheoHinhThucThanhToanModel, dataThongKeTheoHinhThucThanhToan } = useModel('chitietthu');
	useEffect(() => {
		thongKeTheoHinhThucThanhToanModel({ condition: { dotThu: props.dotThu } });
	}, [props.dotThu]);

	return (
		<DonutChart
			showTotal
			xAxis={dataThongKeTheoHinhThucThanhToan.map((item) => MapKeyLoaiThanhToan[item.hinhThucThanhToan])}
			yAxis={[dataThongKeTheoHinhThucThanhToan.map((item) => item?.total)]}
			yLabel={['Số tiền']}
			height={500}
			width={500}
		/>
	);
};

export default ThongKeThuTheoHinhThucThanhToan;
