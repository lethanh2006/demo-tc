import useCheckAccess from '@/hooks/useCheckAccess';
import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';
import { unitName } from '@/services/base/constant';
import { Card, Col, Row, Segmented, Space } from 'antd';
import { useState } from 'react';
import { useIntl, useModel } from 'umi';
import SelectPhanVungCuaToi from '../Core/PhanVungUser/Select';
import ChartLuong from './components/CardLuong';
import CharThongKeKHHĐ from './components/CharThongKeKHHĐ';
import ChartHinhThuc from './components/ChartHinhThuc';
import ChartLoaiKhoanThu from './components/ChartLoaiKhoanThu';
import './components/style.less';

const TrangChuPage = () => {
	const intl = useIntl();
	const accessTrangChu = useCheckAccess('tai-chinh|trang-chu');
	const accessTrangChuThu = useCheckAccess('tai-chinh|trang-chu|thu');
	const accessTrangChuChi = useCheckAccess('tai-chinh|trang-chu|chi');
	const { record: recPhanVung, danhSach: danhSachPhanVung, setRecord: setPhanVung } = useModel('core.phanvunguser');
	const { setRecord: setDotThu } = useModel('thu.dotthu');
	const [activeTabs, setActiveTabs] = useState<string>(accessTrangChuThu ? 'thu' : accessTrangChuChi ? 'chi' : '');
	const allPhanVung = useCheckAccess('tai-chinh|all-partition');

	if (accessTrangChu)
		return (
			<>
				<Space style={{ marginBottom: 12, width: '100%', justifyContent: 'space-between' }} wrap>
					<Segmented
						onChange={(val) => setActiveTabs(val as string)}
						value={activeTabs}
						options={
							[
								accessTrangChuThu && { value: 'thu', label: intl.formatMessage({ id: 'trangchu.index.thu' }) },
								accessTrangChuChi && { value: 'chi', label: intl.formatMessage({ id: 'trangchu.index.chi' }) },
							].filter(Boolean) as { value: string; label: string }[]
						}
					/>
					<SelectPhanVungCuaToi
						style={{ width: 200 }}
						value={recPhanVung?.dataPartitionCode}
						isSetRecord
						onChange={(val) => {
							setPhanVung(danhSachPhanVung.find((item) => item.dataPartitionCode === val));
							setDotThu({} as DotThu.IRecord);
						}}
					/>
				</Space>

				{activeTabs === 'thu' ? (
					!!recPhanVung?.dataPartitionCode || !!allPhanVung ? (
						<Row gutter={[16, 16]}>
							<Col span={24}>
								<ChartLoaiKhoanThu />
							</Col>
							<Col span={24}>
								<ChartHinhThuc />
							</Col>
						</Row>
					) : (
						<Card style={{ height: '100%' }}>
							<div className='home-welcome'>
								<h1 className='title'>{intl.formatMessage({ id: 'trangchu.index.title' })}</h1>
								<h2 className='sub-title'>
									{intl.formatMessage({ id: 'trangchu.index.subtitle' }, { unit: unitName }).toUpperCase()}
								</h2>
							</div>
						</Card>
					)
				) : activeTabs === 'chi' ? (
					<Row gutter={[16, 16]}>
						<Col span={24}>
							<ChartLuong />
						</Col>
						<Col span={24}>
							<CharThongKeKHHĐ />
						</Col>
					</Row>
				) : null}
			</>
		);

	return (
		<Card styles={{ body: { height: '100%' } }} variant='borderless'>
			<div className='home-welcome'>
				<h1 className='title'>{intl.formatMessage({ id: 'trangchu.index.title' })}</h1>
				<h2 className='sub-title'>
					{intl.formatMessage({ id: 'trangchu.index.subtitle' }, { unit: unitName }).toUpperCase()}
				</h2>
			</div>
		</Card>
	);
};

export default TrangChuPage;
