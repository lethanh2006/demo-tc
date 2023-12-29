import { Col, Row } from 'antd';
import { useMediaQuery } from 'react-responsive';
import SplitPane from 'react-split-pane';
import Pane from 'react-split-pane/lib/Pane';
import CardSoLuongGiaoDich from './components/CardSoLuongGiaoDich';
import CardThongKeChi from './components/CardThongKeChi';
import './components/style.less';
import { useState } from 'react';
import ChartLoaiKhoanThu from './components/ChartLoaiKhoanThu';
import ChartHinhThuc from './components/ChartHinhThuc';

const TrangChuPage = () => {
	const isMobile = useMediaQuery({ query: '(max-width: 767px)' });
	const [paneSize, setPaneSize] = useState('66%');

	const handlePaneSizeChange = (size: any) => setPaneSize(size[0]);

	return (
		<>
			<Row gutter={[16, 16]}>
				<Col span={24}>
					<SplitPane split={isMobile ? 'horizontal' : 'vertical'} onChange={handlePaneSizeChange}>
						<Pane initialSize={paneSize} minSize='50%'>
							<ChartLoaiKhoanThu />
						</Pane>
						<Pane minSize='300px'>
							<ChartHinhThuc />
						</Pane>
					</SplitPane>
				</Col>

				<Col span={24}>
					<CardThongKeChi />
				</Col>

				<Col span={24}>
					<CardSoLuongGiaoDich />
				</Col>
			</Row>
		</>
	);
};

export default TrangChuPage;
