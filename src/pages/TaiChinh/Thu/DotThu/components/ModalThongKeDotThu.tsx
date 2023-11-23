import DonutChart from '@/components/Chart/DonutChart';
import BaoCaoThuTheoNgay from '@/pages/TaiChinh/BaoCaoThongKe/BaoCaoThu/BaoCaoThuTheoNgay';
import { getTongHopThu } from '@/services/TaiChinh/ThongKe';
import { type ThongKeTaiChinh } from '@/services/TaiChinh/ThongKe/typing';
import { EKieuHienThi } from '@/services/TaiChinh/constant';
import { tienVietNam } from '@/utils/utils';
import { Button, Col, Empty, Modal, Row, Tabs } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import TableChiTietThu from '../../ChiTietThu/components/TableChiTietThu';
import GiaoDichPage from '../../GiaoDich';
import ThongKeThuTheoHinhThucThanhToan from '@/pages/TrangChu/components/ThongKeThuTheoHinhThucThanhToan';
import ThongKeThuTheoKhoanThu from '@/pages/TrangChu/components/ThongKeThuTheoKhoanThu';

const ModalThongKeDotThu = (props: { visible: boolean; setVisible: (a: boolean) => any }) => {
	const { record: recordDotThu } = useModel('thu.dotthu');
	const { setFilterParams, filterParams } = useModel('thongketaichinh');
	const { dataThongKeTheoHinhThucThanhToan } = useModel('thu.chitietthu');
	const { visible, setVisible } = props;
	const [dataTongHop, setDataTongHop] = useState<{ tongPhaiThu: number; tongDaThu: number }>();
	const [tabActive, setTabActive] = useState('1');

	useEffect(() => {
		if (visible && recordDotThu?._id) {
			const param: ThongKeTaiChinh.TFilterBaoCao = {
				dot: recordDotThu._id,
				kieuHienThi: EKieuHienThi.NAM,
			};
			getTongHopThu(param).then((response) => {
				setDataTongHop(response.data?.data);
			});
			setFilterParams(param);
		}
	}, [recordDotThu?._id, visible]);

	return (
		<Modal
			title='Thống kê đợt thu'
			visible={visible}
			onCancel={() => setVisible(false)}
			footer={null}
			width={tabActive === '1' ? 1200 : 1400}
			bodyStyle={{ paddingTop: 0 }}
		>
			<Tabs activeKey={tabActive} onChange={(tab) => setTabActive(tab)}>
				<Tabs.TabPane key='1' tab='Tổng quan' />
				<Tabs.TabPane key='2' tab='Chi tiết thu' />
				<Tabs.TabPane key='3' tab='Lịch sử thanh toán' />
			</Tabs>

			{tabActive === '1' && (
				<Row gutter={[12, 12]}>
					<Col span={24}>
						Tổng phải thu: <b>{tienVietNam(dataTongHop?.tongPhaiThu ?? 0)}</b>
						<br />
						Tổng đã thu: <b>{tienVietNam(dataTongHop?.tongDaThu ?? 0)}</b>
					</Col>
					<Col xs={24} sm={24} md={12}>
						{dataTongHop?.tongPhaiThu ? (
							<DonutChart
								height={300}
								xAxis={['Đã thu', 'Chưa thu']}
								yAxis={[[dataTongHop?.tongDaThu, dataTongHop?.tongPhaiThu - dataTongHop?.tongDaThu ?? 0]]}
								yLabel={['Số tiền']}
								showTotal
								// colors={record?.map((item) => EMauTrangThaiThanhToan?.[item.trangThai] ?? '#007EB9')}
							/>
						) : (
							<Empty description='Không có dữ liệu thống kê' style={{ margin: '32px 0' }} />
						)}
					</Col>
					<Col xs={24} sm={24} md={12}>
						{dataThongKeTheoHinhThucThanhToan.length ? (
							<ThongKeThuTheoHinhThucThanhToan dotThu={recordDotThu?._id} />
						) : (
							<Empty description='Không có dữ liệu thống kê' style={{ margin: '32px 0' }} />
						)}
					</Col>

					{filterParams.dot ? (
						<Col span={24}>
							<BaoCaoThuTheoNgay height={300} />
						</Col>
					) : null}

					<Col span={24}>
						<ThongKeThuTheoKhoanThu dotThu={recordDotThu?._id} />
					</Col>
				</Row>
			)}

			{tabActive === '2' && <TableChiTietThu dotThu={recordDotThu?._id} />}
			{tabActive === '3' && <GiaoDichPage dotThu={recordDotThu?._id} />}

			<div style={{ textAlign: 'center', marginTop: 12 }}>
				<Button onClick={() => setVisible(false)}>Đóng</Button>
			</div>
		</Modal>
	);
};

export default ModalThongKeDotThu;
