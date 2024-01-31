import DonutChart from '@/components/Chart/DonutChart';
import ButtonExtend from '@/components/Table/ButtonExtend';
import FilterKhoaNganh from '@/pages/DaoTao/KhoaNganh/Filter';
import ChartHinhThuc from '@/pages/TrangChu/components/ChartHinhThuc';
import ChartLoaiKhoanThu from '@/pages/TrangChu/components/ChartLoaiKhoanThu';
import { tienVietNam, tienVietNamRutGon } from '@/utils/utils';
import { ExportOutlined } from '@ant-design/icons';
import { Col, Empty, Row, Spin } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const TabTongQuanDotThu = () => {
	const { record: recDotThu } = useModel('thu.dotthu');
	const { thongKeDotThuModel, datathongKeDotThu, loading, exportThongKeDotThuModel } = useModel('thu.hoadon');
	const { record: recKhoa } = useModel('daotao.khoasinhvien');
	const { record: recNganh } = useModel('daotao.nganhdaotao');

	useEffect(() => {
		if (recDotThu?._id)
			thongKeDotThuModel(recDotThu?._id ?? '', { userMaKhoaSinhVien: recKhoa?.ma, userMaNganh: recNganh?.ma });
	}, [recDotThu?._id, recKhoa?.ma, recNganh?.ma]);

	const onExportThongKeDotThu = () => {
		if (recDotThu?._id)
			exportThongKeDotThuModel(
				{
					idDotThu: recDotThu?._id,
					userMaKhoaSinhVien: recKhoa?.ma,
					userMaNganh: recNganh?.ma,
				},
				recDotThu.tenDot,
			).catch((er) => console.log(er));
	};

	return (
		<Row gutter={[12, 12]}>
			<Col span={24}>
				<FilterKhoaNganh notDefault />
				<ButtonExtend
					loading={loading}
					onClick={() => onExportThongKeDotThu()}
					style={{ marginLeft: 12 }}
					icon={<ExportOutlined />}
				>
					Xuất dữ liệu
				</ButtonExtend>
			</Col>
			<Col span={24}>
				Tổng phải thu:{' '}
				<b>{tienVietNam((datathongKeDotThu?.totalAmountDue ?? 0) - (datathongKeDotThu?.totalAmountDiscount ?? 0))}</b>
				<br />
				Tổng đã thanh toán: <b>{tienVietNam(datathongKeDotThu?.totalAmountPaid ?? 0)}</b> (đã khấu trừ các khoản Hoàn
				trả cho sinh viên)
			</Col>
			<Col span={24} md={12}>
				<Spin spinning={loading}>
					{datathongKeDotThu?.totalAmountDue ? (
						<DonutChart
							height={320}
							xAxis={['Đã thanh toán', 'Chưa thu']}
							colors={['var(--ant-success-color)', 'var(--ant-error-color)']}
							yAxis={[[datathongKeDotThu?.totalAmountPaid ?? 0, datathongKeDotThu?.totalAmountRemaining ?? 0]]}
							yLabel={['Số tiền']}
							showTotal
							otherOptions={{ legend: { position: 'bottom' } }}
							formatY={tienVietNamRutGon}
						/>
					) : (
						<Empty description='Không có dữ liệu' style={{ margin: '32px 0' }} />
					)}
				</Spin>
			</Col>
			<Col span={24} md={12}>
				<ChartLoaiKhoanThu
					idDotThu={recDotThu?._id}
					userMaKhoaSinhVien={recKhoa?.ma}
					userMaNganh={recNganh?.ma}
					hideDetail
				/>
			</Col>

			<Col span={24}>
				<ChartHinhThuc isDotThu />
			</Col>
		</Row>
	);
};

export default TabTongQuanDotThu;
