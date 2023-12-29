import DonutChart from '@/components/Chart/DonutChart';
import SelectDotThu from '@/pages/TaiChinh/Thu/DotThu/components/SelectDotThu';
import { transactionPaymentLabel } from '@/services/TaiChinh/constant';
import { Card, Row } from 'antd';
import { useEffect, useState } from 'react';
import { useMediaQuery } from 'react-responsive';
import SplitPane from 'react-split-pane';
import Pane from 'react-split-pane/lib/Pane';
import { useModel } from 'umi';
import CardSoLuongGiaoDich from './CardSoLuongGiaoDich';

const ChartHinhThuc = (props: { isDotThu?: boolean }) => {
	const { isDotThu } = props;
	const { loading, dataThongKe, thongKeGiaoDichdModel } = useModel('thu.giaodich');
	const { record: recDotThu, setRecord: setDotThu, danhSach: danhSachDotThu } = useModel('thu.dotthu');
	const isMobile = useMediaQuery({ query: '(max-width: 767px)' });
	const [paneSize, setPaneSize] = useState('65%');

	const handlePaneSizeChange = (size: any) => setPaneSize(size[0]);

	useEffect(() => {
		thongKeGiaoDichdModel({ condition: { idDotThu: recDotThu?._id } });
	}, [recDotThu?._id]);

	return (
		<Card
			className='card-thong-ke'
			title='Thống kê giao dịch thu'
			style={{ height: '100%' }}
			loading={loading}
			bordered={!isDotThu}
		>
			{!isDotThu ? (
				<div style={{ marginBottom: 12 }}>
					<SelectDotThu
						hasCreate={false}
						style={{ width: 250 }}
						allowClear
						value={recDotThu?._id}
						onChange={(val: string) => setDotThu(danhSachDotThu.find((item) => item._id === val))}
					/>
				</div>
			) : null}

			<Row gutter={[16, 16]}>
				<SplitPane split={isMobile ? 'horizontal' : 'vertical'} onChange={handlePaneSizeChange}>
					<Pane initialSize={paneSize} minSize='40%'>
						<div className='fw500' style={{ marginBottom: 8 }}>
							Tổng quan
						</div>
						<CardSoLuongGiaoDich />
					</Pane>
					<Pane minSize='20%'>
						<div className='fw500' style={{ marginBottom: 8 }}>
							Thống kê hình thức thanh toán
						</div>
						<DonutChart
							showTotal
							xAxis={dataThongKe.map((item) => transactionPaymentLabel[item.paymentType])}
							yAxis={[dataThongKe.map((item) => item?.tongThu)]}
							yLabel={['Số tiền']}
							height={300}
							otherOptions={{ legend: { position: 'bottom' } }}
						/>
					</Pane>
				</SplitPane>
			</Row>
		</Card>
	);
};

export default ChartHinhThuc;
