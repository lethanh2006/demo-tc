import useCheckAccess from '@/hooks/useCheckAccess';
import { unitName } from '@/services/base/constant';
import { Card, Col, Row, Segmented } from 'antd';
import { useState } from 'react';
import ChartLuong from './components/CardLuong';
import CharThongKeKHHĐ from './components/CharThongKeKHHĐ';
import ChartHinhThuc from './components/ChartHinhThuc';
import ChartLoaiKhoanThu from './components/ChartLoaiKhoanThu';
import './components/style.less';

const TrangChuPage = () => {
	const accessTrangChu = useCheckAccess('tai-chinh|trang-chu');
	const accessTrangChuThu = useCheckAccess('tai-chinh|trang-chu|thu');
	const accessTrangChuChi = useCheckAccess('tai-chinh|trang-chu|chi');
	const [activeTabs, setActiveTabs] = useState<string>(accessTrangChuThu ? 'thu' : accessTrangChuChi ? 'chi' : '');
	if (accessTrangChu)
		return (
			<>
				<Segmented
					style={{ marginBottom: 12 }}
					onChange={(val) => {
						setActiveTabs(val as string);
					}}
					value={activeTabs}
					options={
						[
							accessTrangChuThu && { value: 'thu', label: 'Thu' },
							accessTrangChuChi && { value: 'chi', label: 'Chi' },
						].filter(Boolean) as { value: string; label: string }[]
					}
				/>
				{activeTabs === 'thu' && (
					<Row gutter={[16, 16]}>
						<Col span={24}>
							<ChartLoaiKhoanThu />
						</Col>
						<Col span={24}>
							<ChartHinhThuc />
						</Col>
					</Row>
				)}
				{activeTabs === 'chi' && (
					<Row gutter={[16, 16]}>
						<Col span={24}>
							<CharThongKeKHHĐ />
						</Col>
						<Col span={24}>
							<ChartLuong />
						</Col>
					</Row>
				)}
			</>
		);

	return (
		<Card bodyStyle={{ height: '100%' }}>
			<div className='home-welcome'>
				<h1 className='title'>PHÂN HỆ TÀI CHÍNH</h1>
				<h2 className='sub-title'>HỆ THỐNG PHẦN MỀM CHỈ ĐẠO, ĐIỀU HÀNH - {unitName.toUpperCase()}</h2>
			</div>
		</Card>
	);
};

export default TrangChuPage;
