import { useModel } from 'umi';
import { Button, Card, Col, Row, Space, Table, Tabs } from 'antd';
import { LeftOutlined } from '@ant-design/icons';
import { useEffect, useState } from 'react';
import TableStaticData from '@/components/Table/TableStaticData';
import { BangLuong } from '@/services/ToChucNhanSu/BangLuong/typings';
import { IColumn } from '@/components/Table/typing';
import { inputFormat, tienVietNam, tienVietNamRutGon } from '@/utils/utils';
import { BangLuongPhaseSecond } from '@/services/ToChucNhanSu/BangLuongPhaseSecond/typing';
import _ from 'lodash';
import ColumnChart from '@/components/Chart/ColumnChart';
import MyDatePicker from '@/components/MyDatePicker';
import moment from 'moment';
import { getThongTinLuong } from '@/services/DanhMuc/LoaiBangLuong';

// const { Step } = Steps;
const DetailThongKe = ({
	match: {
		params: { id },
	},
}: {
	match: { params: { id: string } };
}) => {
	const { getOneModel: getOneNhanSu, record: recNhanSu } = useModel('tochucnhansu.nhansu');
	const { getAllModel: getAllBangLuong } = useModel('tochucnhansu.bangluong');
	const { getAllModel: getAllBangLuong2 } = useModel('tochucnhansu.bangluongphasesecond');

	const [dataLuong1, setDataLuong1] = useState<BangLuong.Record[]>([]);
	const [dataLuong2, setDataLuong2] = useState<BangLuongPhaseSecond.IRecord[]>([]);
	const [dataAccept, setDataAccept] = useState<{
		bangLuong1: number[];
		bangLuong2: number[];
	}>();

	const [namSelect, setNamSelect] = useState<number>(moment().year());

	// const [currentStep, setCurrenStep] = useState<number>(0);
	// const query = history?.location?.query;

	const getData = async () => {
		try {
			const res = await getThongTinLuong(namSelect);
			if (res) {
				const data: {
					bangLuong1: number[];
					bangLuong2: number[];
				} = res?.data?.data;
				setDataAccept(data);
			}
		} catch (e) {
			console.log(e);
		}
	};

	const combinedArr: any[] = [];

	dataLuong1.forEach((item1) => {
		const matchingItem = dataLuong2.find((item2) => item2.nam === item1.nam && item2.thang === item1.thang);

		if (matchingItem) {
			combinedArr.push({
				thang: item1?.thang,
				nam: item1?.nam,
				luong1: item1?.tongSo,
				luong2: matchingItem?.tongTien,
				tongLuongMotVaHai: (item1?.tongSo ?? 0) + (matchingItem?.tongTien ?? 0),
			});
		} else {
			combinedArr.push({
				...item1,
				luong1: item1?.tongSo,
				luong2: 0,
				tongLuongMotVaHai: item1?.tongSo ?? 0,
			});
		}
	});

	dataLuong2.forEach((item2) => {
		const existsInArr1 = dataLuong1.some((item1) => item1.nam === item2.nam && item1.thang === item2.thang);

		if (!existsInArr1) {
			combinedArr.push({
				...item2,
				luong1: 0,
				luong2: item2.tongTien,
				tongLuongMotVaHai: item2.tongTien,
			});
		}
	});

  combinedArr.sort((a, b) => a?.thang - b?.thang);

	const columns: IColumn<BangLuong.Record>[] = [
		{
			title: 'Tháng',
			dataIndex: 'thang',
			sortable: true,
			width: 150,
			align: 'center',
			render: (val) => `Tháng ${val}`,
		},
		{
			title: 'Tổng tiền',
			dataIndex: 'tongSo',
			sortable: true,
			width: 150,
			align: 'right',

			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Lương cơ bản',
			dataIndex: 'thucLinh',
			sortable: true,
			width: 150,
			align: 'right',

			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Lương làm thêm giờ',
			dataIndex: 'tienOT',
			width: 150,
			sortable: true,
			align: 'right',

			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Tiền phụ cấp và trợ cấp khác',
			dataIndex: 'tienPhuCapKhac',
			sortable: true,
			width: 150,
			align: 'right',

			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Tiền truy lĩnh',
			dataIndex: 'truyLinh',
			sortable: true,
			width: 150,
			align: 'right',

			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
	];

	const columns2: IColumn<BangLuongPhaseSecond.IRecord>[] = [
		{
			title: 'Tháng',
			dataIndex: 'thang',
			sortable: true,
			width: 150,
			align: 'center',
			render: (val) => `Tháng ${val}`,
		},
		{
			title: 'Tổng tiền',
			dataIndex: 'tongTien',
			width: 160,

			align: 'right',
			sortable: true,
			render: (val, recordVal) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Phụ cấp ăn trưa',
			dataIndex: 'tienPhuCapAnTrua',
			width: 160,

			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Phụ cấp tăng thêm',
			dataIndex: 'tienPhuCapTangThem',
			width: 160,

			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Phụ cấp học viện',
			dataIndex: 'tienPhuCapHocVien',
			width: 160,

			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Phụ cấp quy chế, khoán',
			dataIndex: 'tienPhuCapQuyCheKhoan',
			width: 160,

			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Thu nhập khác',
			dataIndex: 'thuNhapKhac',
			width: 160,
			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Thuế TNCN',
			dataIndex: 'thueTNCN',
			width: 160,
			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
	];

	useEffect(() => {
		if (namSelect) getData();
	}, [namSelect]);

	useEffect(() => {
		if (dataAccept) {
			getAllBangLuong(
				undefined,
				{ thang: 1 },
				{ ssoId: id, nam: namSelect, thang: { $in: [...dataAccept?.bangLuong1] } },
			).then((res) => {
				setDataLuong1(res);
			});
			getAllBangLuong2(
				undefined,
				{ thang: 1 },
				{ ssoId: id, nam: namSelect, thang: { $in: [...dataAccept?.bangLuong2] } },
			).then((res) => {
				setDataLuong2(res);
			});
		}

		// getOneNhanSu({ ssoId: id });
	}, [id, namSelect, dataAccept]);

	useEffect(() => {
		getOneNhanSu({ ssoId: id });
	}, [id]);

	return (
		<Card
			title={
				<div style={{ display: 'flex', justifyContent: 'space-between' }}>
					<Space style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
						<Space style={{ alignItems: 'center' }}>
							<div>
								<Button
									type={'link'}
									icon={<LeftOutlined />}
									onClick={() => {
										// history.push(`/bang-luong/bang-luong-page`);
										window.history.back();
									}}
								>
									Quay lại
								</Button>
							</div>
							<div>
								Thống kê lương cán bộ {recNhanSu?.hoTen} - {recNhanSu?.maCanBo}
							</div>
						</Space>
					</Space>
					<div>
						<MyDatePicker
							style={{ width: 120 }}
							//@ts-ignore
							value={moment().set({ year: namSelect })}
							pickerStyle={'year'}
							format={'YYYY'}
							onChange={(val) => {
								const year = moment(val).year();
								setNamSelect(year);
							}}
						/>
					</div>
				</div>
			}
		>
			<Row gutter={[12, 12]}>
				<Col span={24}>
					<div>
						<ColumnChart
							height={320}
							yLabel={['VND']}
							// yAxis={[combinedArr?.map((val) => val?.tongLuongMotVaHai)]}
							xAxis={combinedArr?.map((val) => `Tháng ${val?.thang}`)}
							colors={['#27AE60', '#BA4A00', '#3498DB']}
							series={[
								{
									name: 'Lương 1',
									data: combinedArr.map((item) => item.luong1),
									color: 'var(--ant-success-color)',
								},
								{
									name: 'Lương 2',
									data: combinedArr.map((item) => item?.luong2),
									color: 'var(--ant-error-color)',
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
						{/*<div style={{ textAlign: 'center', fontWeight: 'bold' }}>Tổng lương</div>*/}
					</div>
				</Col>
				{/*<Col span={12}>*/}
				{/*	<div>*/}
				{/*		<ColumnChart*/}
				{/*			height={320}*/}
				{/*			yLabel={['VND']}*/}
				{/*			yAxis={[dataLuong1?.map((val) => val?.tongSo)]}*/}
				{/*			xAxis={dataLuong1?.map((val) => `Tháng ${val?.thang}`)}*/}
				{/*			colors={['#BA4A00', '#BA4A00', '#3498DB']}*/}
				{/*			otherOptions={{*/}
				{/*				chart: {*/}
				{/*					stacked: true,*/}
				{/*				},*/}
				{/*				yaxis: {*/}
				{/*					labels: { formatter: (val) => tienVietNamRutGon(val, '') },*/}
				{/*				},*/}
				{/*				plotOptions: { bar: { columnWidth: '20%' } },*/}
				{/*				responsive: [*/}
				{/*					{*/}
				{/*						breakpoint: 1600,*/}
				{/*						options: {*/}
				{/*							plotOptions: {*/}
				{/*								bar: {*/}
				{/*									columnWidth: '40%',*/}
				{/*								},*/}
				{/*							},*/}
				{/*						},*/}
				{/*					},*/}
				{/*				],*/}
				{/*				legend: {*/}
				{/*					show: false,*/}
				{/*				},*/}
				{/*				tooltip: {*/}
				{/*					shared: true,*/}
				{/*					intersect: false,*/}
				{/*					inverseOrder: true,*/}
				{/*					y: { formatter: (val) => tienVietNam(val) },*/}
				{/*				},*/}
				{/*			}}*/}
				{/*		/>*/}
				{/*		<div style={{ textAlign: 'center', fontWeight: 'bold' }}>Lương 1</div>*/}
				{/*	</div>*/}
				{/*</Col>*/}
				{/*<Col span={12}>*/}
				{/*	<div>*/}
				{/*		<ColumnChart*/}
				{/*			height={320}*/}
				{/*			yLabel={['VND']}*/}
				{/*			yAxis={[dataLuong2?.map((val) => val?.tongTien)]}*/}
				{/*			xAxis={dataLuong2?.map((val) => `Tháng ${val?.thang}`)}*/}
				{/*			colors={['#3498DB', '#BA4A00', '#27AE60']}*/}
				{/*			otherOptions={{*/}
				{/*				chart: {*/}
				{/*					stacked: true,*/}
				{/*				},*/}
				{/*				yaxis: {*/}
				{/*					labels: { formatter: (val) => tienVietNamRutGon(val, '') },*/}
				{/*				},*/}
				{/*				plotOptions: { bar: { columnWidth: '20%' } },*/}
				{/*				responsive: [*/}
				{/*					{*/}
				{/*						breakpoint: 1600,*/}
				{/*						options: {*/}
				{/*							plotOptions: {*/}
				{/*								bar: {*/}
				{/*									columnWidth: '40%',*/}
				{/*								},*/}
				{/*							},*/}
				{/*						},*/}
				{/*					},*/}
				{/*				],*/}
				{/*				legend: {*/}
				{/*					show: false,*/}
				{/*				},*/}
				{/*				tooltip: {*/}
				{/*					shared: true,*/}
				{/*					intersect: false,*/}
				{/*					inverseOrder: true,*/}
				{/*					y: { formatter: (val) => tienVietNam(val) },*/}
				{/*				},*/}
				{/*			}}*/}
				{/*		/>*/}
				{/*		<div style={{ textAlign: 'center', fontWeight: 'bold' }}>Lương 2</div>*/}
				{/*	</div>*/}
				{/*</Col>*/}
			</Row>

			<div>
				<Tabs destroyInactiveTabPane>
					<Tabs.TabPane tab='Lương 1' key={1}>
						<TableStaticData
							addStt
							hasTotal
							data={dataLuong1}
							columns={columns}
							otherProps={{
								summary: (data: any[]) => {
									const dataFiltered: BangLuong.Record[] = dataLuong1 as BangLuong.Record[];
									const sumTongTien = _.sumBy(dataFiltered, (item) => item?.tongThuNhap ?? 0);
									const sumPCAnTrua = _.sumBy(dataFiltered, (item) => item?.thucLinh ?? 0);
									const sumPCTangThem = _.sumBy(dataFiltered, (item) => item?.tienOT ?? 0);
									const sumPCHocVien = _.sumBy(dataFiltered, (item) => item?.tienPhuCapKhac ?? 0);
									const sumPCKhoan = _.sumBy(dataFiltered, (item) => item?.truyLinh ?? 0);

									return (
										<Table.Summary fixed>
											<Table.Summary.Row>
												<Table.Summary.Cell index={0} colSpan={2} align='center'>
													<b>Tổng cộng</b>
												</Table.Summary.Cell>

												<Table.Summary.Cell index={4} align='right'>
													<b>{inputFormat(sumTongTien ?? 0)} VND</b>
												</Table.Summary.Cell>
												<Table.Summary.Cell index={4} align='right'>
													<b>{inputFormat(sumPCAnTrua ?? 0)} VND</b>
												</Table.Summary.Cell>
												<Table.Summary.Cell index={4} align='right'>
													<b>{inputFormat(sumPCTangThem ?? 0)} VND</b>
												</Table.Summary.Cell>
												<Table.Summary.Cell index={4} align='right'>
													<b>{inputFormat(sumPCHocVien ?? 0)} VND</b>
												</Table.Summary.Cell>
												<Table.Summary.Cell index={4} align='right'>
													<b>{inputFormat(sumPCKhoan ?? 0)} VND</b>
												</Table.Summary.Cell>
											</Table.Summary.Row>
										</Table.Summary>
									);
								},
							}}
						/>
					</Tabs.TabPane>

					<Tabs.TabPane tab='Lương 2' key={2}>
						<TableStaticData
							addStt
							hasTotal
							data={dataLuong2}
							columns={columns2}
							otherProps={{
								summary: (data: any[]) => {
									const dataFiltered: BangLuongPhaseSecond.IRecord[] = dataLuong2 as BangLuongPhaseSecond.IRecord[];
									const sumTongTien = _.sumBy(dataFiltered, (item) => item?.tongTien ?? 0);
									const sumPCAnTrua = _.sumBy(dataFiltered, (item) => item?.tienPhuCapAnTrua ?? 0);
									const sumPCTangThem = _.sumBy(dataFiltered, (item) => item?.tienPhuCapTangThem ?? 0);
									const sumPCHocVien = _.sumBy(dataFiltered, (item) => item?.tienPhuCapHocVien ?? 0);
									const sumPCKhoan = _.sumBy(dataFiltered, (item) => item?.tienPhuCapQuyCheKhoan ?? 0);
									const sumThuNhapKhac = _.sumBy(dataFiltered, (item) => item?.thuNhapKhac ?? 0);
									const sumTNCN = _.sumBy(dataFiltered, (item) => item?.thueTNCN ?? 0);

									return (
										<Table.Summary fixed>
											<Table.Summary.Row>
												<Table.Summary.Cell index={0} colSpan={2} align='center'>
													<b>Tổng cộng</b>
												</Table.Summary.Cell>

												<Table.Summary.Cell index={4} align='right'>
													<b>{inputFormat(sumTongTien ?? 0)} VND</b>
												</Table.Summary.Cell>
												<Table.Summary.Cell index={4} align='right'>
													<b>{inputFormat(sumPCAnTrua ?? 0)} VND</b>
												</Table.Summary.Cell>
												<Table.Summary.Cell index={4} align='right'>
													<b>{inputFormat(sumPCTangThem ?? 0)} VND</b>
												</Table.Summary.Cell>
												<Table.Summary.Cell index={4} align='right'>
													<b>{inputFormat(sumPCHocVien ?? 0)} VND</b>
												</Table.Summary.Cell>
												<Table.Summary.Cell index={4} align='right'>
													<b>{inputFormat(sumPCKhoan ?? 0)} VND</b>
												</Table.Summary.Cell>
												<Table.Summary.Cell index={4} align='right'>
													<b>{inputFormat(sumThuNhapKhac ?? 0)} VND</b>
												</Table.Summary.Cell>
												<Table.Summary.Cell index={4} align='right'>
													<b>{inputFormat(sumTNCN ?? 0)} VND</b>
												</Table.Summary.Cell>
											</Table.Summary.Row>
										</Table.Summary>
									);
								},
							}}
						/>
					</Tabs.TabPane>
				</Tabs>
			</div>
		</Card>
	);
};

export default DetailThongKe;
