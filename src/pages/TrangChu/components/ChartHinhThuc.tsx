import DonutChart from '@/components/Chart/DonutChart';
import SelectDotThu from '@/pages/TaiChinh/Thu/DotThu/components/Select';
import { transactionPaymentLabel } from '@/services/TaiChinh/constant';
import { tienVietNam, tienVietNamRutGon } from '@/utils/utils';
import { Card, Col, Divider, Empty, Row, Spin } from 'antd';
import { useEffect, useState } from 'react';
import { useMediaQuery } from 'react-responsive';
import SplitPane from 'react-split-pane';
import Pane from 'react-split-pane/lib/Pane';
import { useModel } from 'umi';
import CardSoLuongGiaoDich from './CardSoLuongGiaoDich';

const ChartHinhThuc = (props: { isDotThu?: boolean }) => {
	const { isDotThu } = props;
	const { loading, dataThongKe, thongKeGiaoDichdModel, thongKeSoLuongGiaoDichNganHangModel, dataTongTienNganHang } =
		useModel('thu.giaodich');
	const { record: recDotThu, setRecord: setDotThu, danhSach: danhSachDotThu } = useModel('thu.dotthu');
	const { record: recPhanVung } = useModel('core.phanvunguser');
	const isMobile = useMediaQuery({ query: '(max-width: 767px)' });
	const [paneSize, setPaneSize] = useState('65%');

	const colors = ['#c0171e', '#f2a11a', '#3583f0', '#0cb8ac', '#489e19'];

	const handlePaneSizeChange = (size: any) => setPaneSize(size[0]);

	useEffect(() => {
		thongKeGiaoDichdModel(
			{ condition: { idDotThu: recDotThu?._id } },
			{ dataPartitionCode: recPhanVung?.dataPartitionCode },
		);

		if (recDotThu?._id && !!isDotThu) {
			thongKeSoLuongGiaoDichNganHangModel(recDotThu?._id);
		}
	}, [recDotThu?._id, recPhanVung?.dataPartitionCode, isDotThu]);

	return (
		<Card
			className='card-thong-ke'
			title='Thống kê giao dịch thu (Nộp tiền)'
			style={{ height: '100%' }}
			bordered={!isDotThu}
			bodyStyle={isDotThu ? { padding: '8px 0 0 0' } : undefined}
			headStyle={isDotThu ? { padding: 0 } : undefined}
		>
			{!isDotThu ? (
				<div style={{ marginBottom: 12 }}>
					<SelectDotThu
						style={{ width: 250 }}
						allowClear
						value={recDotThu?._id}
						onChange={(val) => setDotThu(danhSachDotThu.find((item) => item._id === val))}
					/>
				</div>
			) : null}

			<Spin spinning={loading}>
				<SplitPane split={isMobile ? 'horizontal' : 'vertical'} onChange={handlePaneSizeChange}>
					<Pane initialSize={paneSize} minSize='40%'>
						<div className='fw500' style={{ marginBottom: 8 }}>
							Tổng quan
						</div>
						<CardSoLuongGiaoDich />
					</Pane>

					<Pane minSize='20%'>
						<div className='fw500' style={{ marginBottom: 8 }}>
							Theo hình thức thanh toán
						</div>
						{dataThongKe.length ? (
							<DonutChart
								showTotal
								xAxis={dataThongKe.map((item) => transactionPaymentLabel[item.paymentType])}
								yAxis={[dataThongKe.map((item) => item?.tongThu)]}
								yLabel={['Số tiền']}
								height={300}
								otherOptions={{ legend: { position: 'bottom' } }}
								formatY={tienVietNamRutGon}
							/>
						) : (
							<Empty description='Không có dữ liệu' style={{ marginBottom: 32, marginTop: 32 }} />
						)}

						{isDotThu && !!dataTongTienNganHang.length ? (
							<>
								<Divider>Chi tiết chuyển khoản ngân hàng</Divider>

								{dataTongTienNganHang.map((item, index) => {
									const randomColor = colors[index % colors.length];

									return (
										// eslint-disable-next-line react/no-array-index-key
										<Row key={index} align='middle' gutter={[8, 8]} style={{ marginBottom: '8px' }}>
											<Col>
												<span
													style={{
														display: 'inline-block',
														width: '10px',
														height: '10px',
														backgroundColor: randomColor,
														borderRadius: '50%',
													}}
												/>
											</Col>
											<Col flex='auto'>{item?.bank ?? 'Khác'}</Col>
											<Col>
												<span style={{ color: randomColor, fontWeight: 'bold' }}>
													{tienVietNam(item?.totalAmount ?? 0)}
												</span>
											</Col>
										</Row>
									);
								})}
							</>
						) : null}
					</Pane>
				</SplitPane>
			</Spin>
		</Card>
	);
};

export default ChartHinhThuc;
