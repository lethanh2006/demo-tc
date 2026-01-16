import ColumnChart from '@/components/Chart/ColumnChart';
import DonutChart from '@/components/Chart/DonutChart';
import MyDatePicker from '@/components/MyDatePicker';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import axios from '@/utils/axios';
import dayjs from '@/utils/dayjs';
import { ipTaiChinh } from '@/utils/ip';
import { tienVietNam, tienVietNamRutGon } from '@/utils/utils';
import { Card, Divider, Select, Space, Spin } from 'antd';
import { useEffect, useState } from 'react';
import { useMediaQuery } from 'react-responsive';
import SplitPane from 'react-split-pane';
import Pane from 'react-split-pane/lib/Pane';
import { useIntl } from 'umi';

interface IDataThongKe {
	tongTien1: number;
	luongCoBan: number;
	tienOT: number;
	tienPhuCapKhac: number;
	tienPhuCapAnTrua: number;
	tienPhuCapHocVien: number;
	tienPhuCapTangThem: number;
	tienPhuCapQuyCheKhoan: number;
	tongTienDot2: number;
}
const ChartLuong = (
	props: HoaDon.TCondition & {
		hideDetail?: boolean;
	},
) => {
	const intl = useIntl();
	const isMobile = useMediaQuery({ query: '(max-width: 767px)' });
	const [paneSize, setPaneSize] = useState('35%');
	const [dataThang, setDataThang] = useState(dayjs().month());
	const [dataNam, setDataNam] = useState(dayjs().year());

	const [dataThongKeByThang, setDataThongKeByThang] = useState<IDataThongKe>();
	const [dataThongKeByNam, setDataThongKeByNam] = useState<any>({});
	const [loading, setLoading] = useState<any>({});

	const handlePaneSizeChange = (size: any) => setPaneSize(size[0]);

	const handleGetData = async () => {
		try {
			setLoading(true);
			const res = await axios.get(`${ipTaiChinh}/bang-luong/thong-ke-bang-luong`, {
				params: {
					condition: {
						thang: dataThang + 1,
						nam: dataNam,
					},
				},
			});
			if (res) {
				setDataThongKeByThang(res?.data?.data);
			}
		} catch (e) {
			console.log(e);
		} finally {
			setLoading(false);
		}
	};
	const handleGetDataByNam = async () => {
		try {
			setLoading(true);
			const res = await axios.get(`${ipTaiChinh}/bang-luong/thong-ke-bang-luong`, {
				params: {
					condition: {
						nam: dataNam,
					},
				},
			});
			if (res) {
				setDataThongKeByNam(res?.data?.data);
			}
		} catch (e) {
			console.log(e);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		handleGetData();
		handleGetDataByNam();
	}, [dataThang, dataNam]);

	const dataHienThiNam = Object?.entries(dataThongKeByNam)
		?.sort((value, value2) => {
			return +value?.[0] - +value2?.[0];
		})
		?.map((value, index, array) => {
			return `${intl.formatMessage({ id: 'trangchu.chedochinhsach.table.thang' })} ${value?.[0]}`;
		});

	const dataLuongCoBan = Object?.entries(dataThongKeByNam)
		?.sort((value, value2) => {
			return +value?.[0] - +value2?.[0];
		})
		?.map((value, index, array) => {
			// @ts-ignore
			return value?.[1]?.luongCoBan ?? 0;
		});
	const dataLuongOT = Object?.entries(dataThongKeByNam)
		?.sort((value, value2) => {
			return +value?.[0] - +value2?.[0];
		})
		?.map((value, index, array) => {
			// @ts-ignore
			return value?.[1]?.tienOT ?? 0;
		});
	const dataLuongPC = Object?.entries(dataThongKeByNam)
		?.sort((value, value2) => {
			return +value?.[0] - +value2?.[0];
		})
		?.map((value, index, array) => {
			// @ts-ignore
			return value?.[1]?.tienPhuCapKhac ?? 0;
		});
	const dataLuongPCAnTrua = Object?.entries(dataThongKeByNam)
		?.sort((value, value2) => {
			return +value?.[0] - +value2?.[0];
		})
		?.map((value, index, array) => {
			// @ts-ignore
			return value?.[1]?.tienPhuCapAnTrua ?? 0;
		});
	const dataLuongPCTangThem = Object?.entries(dataThongKeByNam)
		?.sort((value, value2) => {
			return +value?.[0] - +value2?.[0];
		})
		?.map((value, index, array) => {
			// @ts-ignore
			return value?.[1]?.tienPhuCapTangThem ?? 0;
		});
	const dataLuongPCHocVien = Object?.entries(dataThongKeByNam)
		?.sort((value, value2) => {
			return +value?.[0] - +value2?.[0];
		})
		?.map((value, index, array) => {
			// @ts-ignore
			return value?.[1]?.tienPhuCapHocVien ?? 0;
		});
	const dataLuongPCKhoan = Object?.entries(dataThongKeByNam)
		?.sort((value, value2) => {
			return +value?.[0] - +value2?.[0];
		})
		?.map((value, index, array) => {
			// @ts-ignore
			return value?.[1]?.tienPhuCapQuyCheKhoan ?? 0;
		});

	return (
		<Card
			className='card-thong-ke'
			title={intl.formatMessage({ id: 'trangchu.chedochinhsach.thongkeluong' })}
			style={{ height: 'auto' }}
			bordered={props.idDotThu ? false : true}
		>
			<Space style={{ marginBottom: 12 }} wrap>
				<Select
					value={dataThang + 1}
					onChange={(value) => {
						setDataThang(value - 1);
					}}
					placeholder={intl.formatMessage({ id: 'trangchu.thongkedon.chonthang' })}
					options={Array.from({ length: 12 }, (_, index) => index + 1)?.map((val) => ({
						value: val,
						label: intl.formatMessage({ id: 'trangchu.thongkedon.thang' }, { thang: val }),
					}))}
					style={{ width: 150 }}
				/>
				<MyDatePicker
					value={dayjs().set('year', dataNam)}
					pickerStyle={'year'}
					format={'YYYY'}
					onChange={(val) => {
						const year = dayjs(val).year();
						setDataNam(year);
					}}
				/>
			</Space>
			<Divider style={{ marginTop: 24 }}>{intl.formatMessage({ id: 'trangchu.chedochinhsach.luong1' })}</Divider>
			{/*<div style={{fontSize:18,fontWeight:600,marginBottom:8}}>*/}
			{/*  Thanh toán Lương cơ sở và làm thêm giờ*/}
			{/*</div>*/}

			<Spin spinning={loading}>
				<SplitPane split={isMobile ? 'horizontal' : 'vertical'} onChange={handlePaneSizeChange}>
					<Pane initialSize={paneSize} minSize='20%'>
						<div className='fw500' style={{ marginBottom: 8 }}>
							{intl.formatMessage({ id: 'trangchu.thongke.thang' })}
						</div>
						<DonutChart
							showTotal
							xAxis={[
								intl.formatMessage({ id: 'trangchu.chedochinhsach.table.luongcoso' }),
								intl.formatMessage({ id: 'trangchu.chedochinhsach.table.luonglamthem' }),
								intl.formatMessage({ id: 'trangchu.chedochinhsach.table.phucap' }),
							]}
							yAxis={[
								[
									dataThongKeByThang?.luongCoBan ?? 0,
									dataThongKeByThang?.tienOT ?? 0,
									dataThongKeByThang?.tienPhuCapKhac ?? 0,
								],
							]}
							yLabel={[intl.formatMessage({ id: 'trangchu.thongke.sotien' })]}
							height={320}
							otherOptions={{ legend: { position: 'bottom', show: true } }}
							formatY={tienVietNam}
						/>
					</Pane>

					<Pane minSize='40%'>
						<div className='fw500' style={{ marginBottom: 8 }}>
							{intl.formatMessage({ id: 'trangchu.thongke.nam' })}
						</div>
						<ColumnChart
							height={320}
							yLabel={[intl.formatMessage({ id: 'trangchu.thongke.sotien' })]}
							xAxis={[...dataHienThiNam]}
							series={[
								{
									name: intl.formatMessage({ id: 'trangchu.chedochinhsach.table.luongcoso' }),
									data: dataLuongCoBan,
									// color: 'var(--ant-success-color)',
								},
								{
									name: intl.formatMessage({ id: 'trangchu.chedochinhsach.table.luonglamthem' }),
									data: dataLuongOT,
									// color: 'var(--ant-error-color)',
								},
								{
									name: intl.formatMessage({ id: 'trangchu.chedochinhsach.table.phucap' }),
									data: dataLuongPC,
									// color: 'blue',
								},
							]}
							otherOptions={{
								chart: {
									stacked: true,
								},
								yaxis: {
									labels: { formatter: (val) => tienVietNamRutGon(val, '') },
								},
								plotOptions: { bar: { columnWidth: '20%' } },
								responsive: [
									{
										breakpoint: 1600,
										options: {
											plotOptions: {
												bar: {
													columnWidth: '40%',
												},
											},
										},
									},
								],
								legend: {
									show: false,
								},
								tooltip: {
									shared: true,
									intersect: false,
									inverseOrder: true,
									y: { formatter: (val) => tienVietNam(val) },
								},
							}}
						/>
					</Pane>
				</SplitPane>
			</Spin>
			<Divider style={{ marginTop: 24 }}>{intl.formatMessage({ id: 'trangchu.chedochinhsach.luong2' })}</Divider>
			{/*<div style={{fontSize:18,fontWeight:600,marginBottom:8}}>*/}
			{/*  Thanh toán lương tăng thêm*/}
			{/*</div>*/}
			<Spin spinning={loading}>
				<SplitPane split={isMobile ? 'horizontal' : 'vertical'} onChange={handlePaneSizeChange}>
					<Pane initialSize={paneSize} minSize='20%'>
						<div className='fw500' style={{ marginBottom: 8 }}>
							{intl.formatMessage({ id: 'trangchu.thongke.thang' })}
						</div>
						<DonutChart
							showTotal
							xAxis={[
								intl.formatMessage({ id: 'trangchu.chedochinhsach.table.antrua' }),
								intl.formatMessage({ id: 'trangchu.chedochinhsach.table.tangthem' }),
								intl.formatMessage({ id: 'trangchu.chedochinhsach.table.hocvien' }),
								intl.formatMessage({ id: 'trangchu.chedochinhsach.table.quyche' }),
							]}
							yAxis={[
								[
									dataThongKeByThang?.tienPhuCapAnTrua ?? 0,
									dataThongKeByThang?.tienPhuCapTangThem ?? 0,
									dataThongKeByThang?.tienPhuCapHocVien ?? 0,
									dataThongKeByThang?.tienPhuCapQuyCheKhoan ?? 0,
								],
							]}
							yLabel={[intl.formatMessage({ id: 'trangchu.thongke.sotien' })]}
							height={320}
							otherOptions={{ legend: { position: 'bottom', show: true } }}
							formatY={tienVietNam}
						/>
					</Pane>

					<Pane minSize='40%'>
						<div className='fw500' style={{ marginBottom: 8 }}>
							{intl.formatMessage({ id: 'trangchu.thongke.nam' })}
						</div>
						<ColumnChart
							height={320}
							yLabel={[intl.formatMessage({ id: 'trangchu.thongke.sotien' })]}
							xAxis={[...dataHienThiNam]}
							series={[
								{
									name: intl.formatMessage({ id: 'trangchu.chedochinhsach.table.antrua' }),
									data: dataLuongPCAnTrua,
									// color: 'var(--ant-success-color)',
								},
								{
									name: intl.formatMessage({ id: 'trangchu.chedochinhsach.table.tangthem' }),
									data: dataLuongPCTangThem,
									// color: 'var(--ant-error-color)',
								},
								{
									name: intl.formatMessage({ id: 'trangchu.chedochinhsach.table.hocvien' }),
									data: dataLuongPCHocVien,
									// color: 'blue',
								},
								{
									name: intl.formatMessage({ id: 'trangchu.chedochinhsach.table.quyche' }),
									data: dataLuongPCKhoan,
									// color: 'orange',
								},
							]}
							otherOptions={{
								chart: {
									stacked: true,
								},
								yaxis: {
									labels: { formatter: (val) => tienVietNamRutGon(val, '') },
								},
								plotOptions: { bar: { columnWidth: '20%' } },
								responsive: [
									{
										breakpoint: 1600,
										options: {
											plotOptions: {
												bar: {
													columnWidth: '40%',
												},
											},
										},
									},
								],
								legend: {
									show: false,
								},
								tooltip: {
									shared: true,
									intersect: false,
									inverseOrder: true,
									y: { formatter: (val) => tienVietNam(val) },
								},
							}}
						/>
					</Pane>
				</SplitPane>
			</Spin>
		</Card>
	);
};

export default ChartLuong;
