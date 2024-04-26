import ColumnChart from '@/components/Chart/ColumnChart';
import DonutChart from '@/components/Chart/DonutChart';
import MyDateRangePicker from '@/components/MyDatePicker/RangePicker';
import { EOperatorType } from '@/components/Table/constant';
import SelectNguonThu from '@/pages/TaiChinh/Thu/NguonThu/components/Select';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import { tienVietNamRutGon } from '@/utils/utils';
import { Card, Empty, Select, Space, Spin } from 'antd';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useMediaQuery } from 'react-responsive';
import SplitPane from 'react-split-pane';
import Pane from 'react-split-pane/lib/Pane';
import { useModel } from 'umi';
import axios from '@/utils/axios';
import { ip3, ipTaiChinh } from '@/utils/ip';
import MyDatePicker from '@/components/MyDatePicker';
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
	const { dataThongKe, thongKeDashboardModel, loading } = useModel('thu.hoadonchitiet');
	const { record: recNguonThu, setRecord: setNguonThu, danhSach: danhSachNguonThu } = useModel('thu.nguonthu');
	const { getAllModel: getKhoanThu, loading: loadingKhoanThu } = useModel('thu.khoanthu');
	const isMobile = useMediaQuery({ query: '(max-width: 767px)' });
	const [paneSize, setPaneSize] = useState('35%');
	const [mapKhoanThu, setMapKhoanThu] = useState<Record<string, KhoanThu.IRecord>>({});
	const [dataThang, setDataThang] = useState(moment().month());
	const [dataNam, setDataNam] = useState(moment().year());
	const { idDotThu, userMaKhoaSinhVien, userMaNganh, hideDetail } = props;

	const [dataThongKeByThang, setDataThongKeByThang] = useState<IDataThongKe>();
	const [dataThongKeByNam, setDataThongKeByNam] = useState<any>({});

	const handlePaneSizeChange = (size: any) => setPaneSize(size[0]);

	const handleGetData = async () => {
		try {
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
		}
	};
	const handleGetDataByNam = async () => {
		try {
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
		}
	};

	useEffect(() => {
		handleGetData();
		handleGetDataByNam();
	}, [dataThang, dataNam]);

	// Ở trang chủ
	const dataHienThi = dataThongKe.filter(
		(item) => item.maKhoanThu && (!recNguonThu?.ma || Object.keys(mapKhoanThu).includes(item.maKhoanThu)),
	);

	const dataHienThiNam = Object?.entries(dataThongKeByNam)
		?.sort((value, value2) => {
			return +value?.[0] - +value2?.[0];
		})
		?.map((value, index, array) => {
			return `Tháng ${value?.[0]}`;
		});

	const dataLuongCoBan = Object?.entries(dataThongKeByNam)
		?.sort((value, value2) => {
			return +value?.[0] - +value2?.[0];
		})
		?.map((value, index, array) => {
			return value?.[1]?.luongCoBan ?? 0;
		});
	const dataLuongOT = Object?.entries(dataThongKeByNam)
		?.sort((value, value2) => {
			return +value?.[0] - +value2?.[0];
		})
		?.map((value, index, array) => {
			return value?.[1]?.tienOT ?? 0;
		});
	const dataLuongPC = Object?.entries(dataThongKeByNam)
		?.sort((value, value2) => {
			return +value?.[0] - +value2?.[0];
		})
		?.map((value, index, array) => {
			return value?.[1]?.tienPhuCapKhac ?? 0;
		});
  const dataLuongPCAnTrua = Object?.entries(dataThongKeByNam)
    ?.sort((value, value2) => {
      return +value?.[0] - +value2?.[0];
    })
    ?.map((value, index, array) => {
      return value?.[1]?.tienPhuCapAnTrua ?? 0;
    });
  const dataLuongPCTangThem = Object?.entries(dataThongKeByNam)
    ?.sort((value, value2) => {
      return +value?.[0] - +value2?.[0];
    })
    ?.map((value, index, array) => {
      return value?.[1]?.tienPhuCapTangThem ?? 0;
    });
  const dataLuongPCHocVien = Object?.entries(dataThongKeByNam)
    ?.sort((value, value2) => {
      return +value?.[0] - +value2?.[0];
    })
    ?.map((value, index, array) => {
      return value?.[1]?.tienPhuCapHocVien ?? 0;
    });
  const dataLuongPCKhoan = Object?.entries(dataThongKeByNam)
    ?.sort((value, value2) => {
      return +value?.[0] - +value2?.[0];
    })
    ?.map((value, index, array) => {
      return value?.[1]?.tienPhuCapQuyCheKhoan ?? 0;
    });

	return (
		<Card
			className='card-thong-ke'
			title='Thống kê lương cơ bản và làm thêm giờ, lương tăng thêm'
			style={{ height: 'auto' }}
			bordered={props.idDotThu ? false : true}
		>
			<Space style={{ marginBottom: 12 }} wrap>
				<Select
					value={dataThang + 1}
					onChange={(value) => {
						setDataThang(value - 1);
					}}
					placeholder={'Chọn tháng'}
					options={Array.from({ length: 12 }, (_, index) => index + 1)?.map((val) => ({
						value: val,
						label: `Tháng ${val}`,
					}))}
				/>
				<MyDatePicker
					value={moment().set({ year: dataNam })}
					pickerStyle={'year'}
					format={'YYYY'}
					onChange={(val) => {
						const year = moment(val).year();
						setDataNam(year);
					}}
				/>
			</Space>

      <div style={{fontSize:18,fontWeight:600,marginBottom:8}}>
        Thanh toán lương cơ bản và làm thêm giờ
      </div>

			<Spin spinning={loading || loadingKhoanThu}>
				{dataHienThi.length ? (
					<SplitPane split={isMobile ? 'horizontal' : 'vertical'} onChange={handlePaneSizeChange}>
						<Pane initialSize={paneSize} minSize='20%'>
							<div className='fw500' style={{ marginBottom: 8 }}>
								Thống kê theo tháng
							</div>
							<DonutChart
								showTotal
								xAxis={['Lương cơ bản', 'Làm thêm giờ', 'Tiền PC và trợ cấp khác']}
								yAxis={[
									[
										dataThongKeByThang?.luongCoBan ?? 0,
										dataThongKeByThang?.tienOT ?? 0,
										dataThongKeByThang?.tienPhuCapKhac ?? 0,
									],
								]}
								yLabel={['Số tiền']}
								height={320}
								otherOptions={{ legend: { position: 'bottom', show: dataHienThi.length <= 5 } }}
								formatY={tienVietNamRutGon}
							/>
						</Pane>

						<Pane minSize='40%'>
							<div className='fw500' style={{ marginBottom: 8 }}>
								Thống kê theo năm
							</div>
							<ColumnChart
								height={320}
								yLabel={['Số tiền']}
								xAxis={[...dataHienThiNam]}
								series={[
									{
										name: 'Lương cơ bản',
										data: dataLuongCoBan,
										// color: 'var(--ant-success-color)',
									},
									{
										name: 'Làm thêm giờ',
										data: dataLuongOT,
										// color: 'var(--ant-error-color)',
									},
									{
										name: 'Tiền PC và trợ cấp khác',
										data: dataLuongPC,
										// color: 'blue',
									},
								]} colors={['green','red','blue']}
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
										// x: { formatter: (xval) => mapKhoanThu?.[xval]?.name ?? xval },
									},
								}}
							/>
						</Pane>
					</SplitPane>
				) : (
					<Empty description='Không có dữ liệu' style={{ margin: '32px 0' }} />
				)}
			</Spin>
      <div style={{fontSize:18,fontWeight:600,marginBottom:8}}>
        Thanh toán lương tăng thêm
      </div>
			<Spin spinning={loading || loadingKhoanThu}>
				{dataHienThi.length ? (
					<SplitPane split={isMobile ? 'horizontal' : 'vertical'} onChange={handlePaneSizeChange}>
						<Pane initialSize={paneSize} minSize='20%'>
							<div className='fw500' style={{ marginBottom: 8 }}>
								Thống kê theo tháng
							</div>
							<DonutChart
								showTotal
								xAxis={['Phụ cấp ăn trưa', 'Phụ cấp tăng thêm', 'Phụ cấp học viện', 'Phụ cấp quy chế khoán']}
								yAxis={[
									[
										dataThongKeByThang?.tienPhuCapAnTrua ?? 0,
										dataThongKeByThang?.tienPhuCapTangThem ?? 0,
										dataThongKeByThang?.tienPhuCapHocVien ?? 0,
										dataThongKeByThang?.tienPhuCapQuyCheKhoan ?? 0,
									],
								]}
								yLabel={['Số tiền']}
								height={320}
								otherOptions={{ legend: { position: 'bottom', show: dataHienThi.length <= 5 } }}
								formatY={tienVietNamRutGon}
							/>
						</Pane>

						<Pane minSize='40%'>
							<div className='fw500' style={{ marginBottom: 8 }}>
								Thống kê theo năm
							</div>
							<ColumnChart
								height={320}
								yLabel={['Số tiền']}
								xAxis={[...dataHienThiNam]}
								series={[
									{
										name: 'Phụ cấp ăn trưa',
										data: dataLuongPCAnTrua,
										// color: 'var(--ant-success-color)',
									},
									{
										name: 'Phụ cấp tăng thêm',
										data: dataLuongPCTangThem,
										// color: 'var(--ant-error-color)',
									},
									{
										name: 'Phụ cấp học viện',
										data: dataLuongPCHocVien,
										// color: 'blue',
									},
									{
										name: 'Phụ cấp quy chế khoán',
										data: dataLuongPCKhoan,
										// color: 'orange',
									},
								]}
                colors={['green','red','blue','orange']}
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
										// x: { formatter: (xval) => mapKhoanThu?.[xval]?.name ?? xval },
									},
								}}
							/>
						</Pane>
					</SplitPane>
				) : (
					<Empty description='Không có dữ liệu' style={{ margin: '32px 0' }} />
				)}
			</Spin>
		</Card>
	);
};

export default ChartLuong;
