import ColumnChart from '@/components/Chart/ColumnChart';
import MyDatePicker from '@/components/MyDatePicker';
import TableStaticData from '@/components/Table/TableStaticData';
import { IColumn } from '@/components/Table/typing';
import { getThongTinLuong } from '@/services/DanhMuc/LoaiBangLuong';
import { BangLuong } from '@/services/ToChucNhanSu/BangLuong/typings';
import { BangLuongPhaseSecond } from '@/services/ToChucNhanSu/BangLuongPhaseSecond/typing';
import dayjs from '@/utils/dayjs';
import { inputFormat, tienVietNam, tienVietNamRutGon } from '@/utils/utils';
import { LeftOutlined } from '@ant-design/icons';
import { Button, Card, Col, Row, Space, Spin, Table, Tabs } from 'antd';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import { useIntl, useModel, useParams } from 'umi';

// const { Step } = Steps;
const DetailThongKe = () => {
	const intl = useIntl();
	const { id } = useParams<{ id: string }>();
	const { getOneModel: getOneNhanSu, record: recNhanSu, loading } = useModel('tochucnhansu.nhansu');
	const { getAllModel: getAllBangLuong } = useModel('tochucnhansu.bangluong');
	const { getAllModel: getAllBangLuong2 } = useModel('tochucnhansu.bangluongphasesecond');

	const [dataLuong1, setDataLuong1] = useState<BangLuong.Record[]>([]);
	const [dataLuong2, setDataLuong2] = useState<BangLuongPhaseSecond.IRecord[]>([]);
	const [dataAccept, setDataAccept] = useState<{
		bangLuong1: number[];
		bangLuong2: number[];
	}>();

	const [namSelect, setNamSelect] = useState<number>(dayjs().year());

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
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.tonghopchitiet.thang' }),
			dataIndex: 'thang',
			sortable: true,
			width: 150,
			align: 'center',
			render: (val) => intl.formatMessage({ id: 'thongtinchi.bangluong.thang' }, { val }),
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.tongtien' }),
			dataIndex: 'tongSo',
			sortable: true,
			width: 150,
			align: 'right',

			render: (val) => `${inputFormat(val ?? 0)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.luongcoban' }),
			dataIndex: 'thucLinh',
			sortable: true,
			width: 150,
			align: 'right',

			render: (val) => `${inputFormat(val ?? 0)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.luonglamthemgio' }),
			dataIndex: 'tienOT',
			width: 150,
			sortable: true,
			align: 'right',

			render: (val) => `${inputFormat(val ?? 0)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.tienphucapvatrocapkhac' }),
			dataIndex: 'tienPhuCapKhac',
			sortable: true,
			width: 150,
			align: 'right',

			render: (val) => `${inputFormat(val ?? 0)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.tientruylinh' }),
			dataIndex: 'truyLinh',
			sortable: true,
			width: 150,
			align: 'right',

			render: (val) => `${inputFormat(val ?? 0)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`,
		},
	];

	const columns2: IColumn<BangLuongPhaseSecond.IRecord>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.tonghopchitiet.thang' }),
			dataIndex: 'thang',
			sortable: true,
			width: 150,
			align: 'center',
			render: (val) => intl.formatMessage({ id: 'thongtinchi.bangluong.thang' }, { val }),
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.tongtien' }),
			dataIndex: 'tongTien',
			width: 160,

			align: 'right',
			sortable: true,
			render: (val, recordVal) =>
				`${inputFormat(val ?? 0)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.phucapantrua' }),
			dataIndex: 'tienPhuCapAnTrua',
			width: 160,

			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val ?? 0)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.phucaptangthem' }),
			dataIndex: 'tienPhuCapTangThem',
			width: 160,

			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val ?? 0)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.phucaophocvien' }),
			dataIndex: 'tienPhuCapHocVien',
			width: 160,

			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val ?? 0)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.phucapquychekhoan' }),
			dataIndex: 'tienPhuCapQuyCheKhoan',
			width: 160,

			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val ?? 0)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.thunhapkhac' }),
			dataIndex: 'thuNhapKhac',
			width: 160,
			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val ?? 0)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.thueTNCN' }),
			dataIndex: 'thueTNCN',
			width: 160,
			align: 'right',
			sortable: true,
			render: (val) => `${inputFormat(val ?? 0)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`,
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
		<Spin spinning={loading}>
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
										{intl.formatMessage({ id: 'thongtinchi.bangluong.quaylai' })}
									</Button>
								</div>
								<div>
									{intl.formatMessage({ id: 'thongtinchi.bangluong.thongkeluongcanbo' })}{' '}
									{recNhanSu?.hoTen} - {recNhanSu?.maCanBo}
								</div>
							</Space>
						</Space>
						<div>
							<MyDatePicker
								style={{ width: 120 }}
								//@ts-ignore
								value={dayjs().set({ year: namSelect })}
								pickerStyle={'year'}
								format={'YYYY'}
								onChange={(val) => {
									const year = dayjs(val).year();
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
								yLabel={[intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })]}
								// yAxis={[combinedArr?.map((val) => val?.tongLuongMotVaHai)]}
								xAxis={combinedArr?.map((val) => intl.formatMessage({ id: 'thongtinchi.bangluong.thang' }, { val: val?.thang }))}
								colors={['#27AE60', '#3498DB']}
								series={[
									{
										name: intl.formatMessage({ id: 'thongtinchi.bangluong.luong1' }),
										data: combinedArr.map((item) => item.luong1),
									},
									{
										name: intl.formatMessage({ id: 'thongtinchi.bangluong.luong2' }),
										data: combinedArr.map((item) => item?.luong2),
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
				</Row>

				<div>
					<Tabs destroyInactiveTabPane>
						<Tabs.TabPane tab={intl.formatMessage({ id: 'thongtinchi.bangluong.luong1' })} key={1}>
							<TableStaticData
								addStt
								hasTotal
								data={dataLuong1}
								columns={columns}
								otherProps={{
									summary: (data: readonly any[]) => {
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
														<b>{intl.formatMessage({ id: 'thongtinchi.bangluong.tongcong' })}</b>
													</Table.Summary.Cell>

													<Table.Summary.Cell index={4} align='right'>
														<b>
															{inputFormat(sumTongTien ?? 0)}{' '}
															{intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
														</b>
													</Table.Summary.Cell>
													<Table.Summary.Cell index={4} align='right'>
														<b>
															{inputFormat(sumPCAnTrua ?? 0)}{' '}
															{intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
														</b>
													</Table.Summary.Cell>
													<Table.Summary.Cell index={4} align='right'>
														<b>
															{inputFormat(sumPCTangThem ?? 0)}{' '}
															{intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
														</b>
													</Table.Summary.Cell>
													<Table.Summary.Cell index={4} align='right'>
														<b>
															{inputFormat(sumPCHocVien ?? 0)}{' '}
															{intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
														</b>
													</Table.Summary.Cell>
													<Table.Summary.Cell index={4} align='right'>
														<b>
															{inputFormat(sumPCKhoan ?? 0)}{' '}
															{intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
														</b>
													</Table.Summary.Cell>
												</Table.Summary.Row>
											</Table.Summary>
										);
									},
								}}
							/>
						</Tabs.TabPane>

						<Tabs.TabPane tab={intl.formatMessage({ id: 'thongtinchi.bangluong.luong2' })} key={2}>
							<TableStaticData
								addStt
								hasTotal
								data={dataLuong2}
								columns={columns2}
								otherProps={{
									summary: (data: readonly any[]) => {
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
														<b>{intl.formatMessage({ id: 'thongtinchi.bangluong.tongcong' })}</b>
													</Table.Summary.Cell>

													<Table.Summary.Cell index={4} align='right'>
														<b>
															{inputFormat(sumTongTien ?? 0)}{' '}
															{intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
														</b>
													</Table.Summary.Cell>
													<Table.Summary.Cell index={4} align='right'>
														<b>
															{inputFormat(sumPCAnTrua ?? 0)}{' '}
															{intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
														</b>
													</Table.Summary.Cell>
													<Table.Summary.Cell index={4} align='right'>
														<b>
															{inputFormat(sumPCTangThem ?? 0)}{' '}
															{intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
														</b>
													</Table.Summary.Cell>
													<Table.Summary.Cell index={4} align='right'>
														<b>
															{inputFormat(sumPCHocVien ?? 0)}{' '}
															{intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
														</b>
													</Table.Summary.Cell>
													<Table.Summary.Cell index={4} align='right'>
														<b>
															{inputFormat(sumPCKhoan ?? 0)}{' '}
															{intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
														</b>
													</Table.Summary.Cell>
													<Table.Summary.Cell index={4} align='right'>
														<b>
															{inputFormat(sumThuNhapKhac ?? 0)}{' '}
															{intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
														</b>
													</Table.Summary.Cell>
													<Table.Summary.Cell index={4} align='right'>
														<b>
															{inputFormat(sumTNCN ?? 0)}{' '}
															{intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
														</b>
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
		</Spin>
	);
};

export default DetailThongKe;
