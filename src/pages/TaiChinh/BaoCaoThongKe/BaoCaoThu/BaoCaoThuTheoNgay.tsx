import ColumnChart from '@/components/Chart/ColumnChart';
import LineChart from '@/components/Chart/LineChart';
import { EKieuHienThi, KieuHienThi } from '@/services/TaiChinh/constant';
import { getThongKeThu } from '@/services/TaiChinh/ThongKe';
import { type ThongKeTaiChinh } from '@/services/TaiChinh/ThongKe/typing';
import { Col, Empty, Radio, Row, Spin } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const BaoCaoThuTheoNgay = (props: { height?: number }) => {
	const { filterParams, kieuHienThi, setKieuHienThi } = useModel('thongketaichinh');
	const [loading, setLoading] = useState(false);
	const [record, setRecord] = useState<ThongKeTaiChinh.IRecord>();

	const fetchData = async () => {
		setLoading(true);
		try {
			const res = await getThongKeThu({ ...filterParams, kieuHienThi });
			const data = {
				...res?.data?.data,
				duLieu: [
					{ ten: '2021', giaTri: 0 },
					{ ten: '2022', giaTri: 0 },
					...(res?.data?.data?.duLieu ?? []),
					{ ten: '2024', giaTri: 0 },
				],
			};
			setRecord(data);
			return data;
		} catch (e) {
			return Promise.reject(e);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		if (filterParams) fetchData();
	}, [JSON.stringify(filterParams), kieuHienThi]);

	const onChangeKieuHienThi = (kieu: EKieuHienThi) => {
		setKieuHienThi(kieu);
	};

	return (
		<Row gutter={[8, 8]}>
			<Col span={24} md={12}>
				<h3 style={{ margin: 0 }}>Thống kê theo thời gian</h3>
			</Col>
			<Col span={24} md={12} style={{ textAlign: 'right' }}>
				<Radio.Group
					value={kieuHienThi}
					options={Object.entries(EKieuHienThi).map(([val, item]) => ({
						key: val,
						value: item,
						label: KieuHienThi[item],
						disabled:
							item === EKieuHienThi.NGAY && !filterParams?.nam && !filterParams.dot && !filterParams.thoiGianBatDau,
					}))}
					optionType='button'
					buttonStyle='solid'
					onChange={(val) => onChangeKieuHienThi(val.target.value)}
				/>
			</Col>

			<Col span={24}>
				<Spin spinning={loading}>
					{record?.duLieu.length ? (
						<>
							{kieuHienThi === EKieuHienThi.NGAY ? (
								<LineChart
									height={props.height ?? 500}
									yLabel={[record?.tenTrucY]}
									xAxis={record?.duLieu?.map((item) => item.ten)}
									yAxis={[record?.duLieu?.map((item) => item.giaTri)]}
								/>
							) : (
								<ColumnChart
									height={props.height ?? 500}
									yLabel={[record?.tenTrucY]}
									xAxis={record?.duLieu?.map((item) => item.ten)}
									yAxis={[record?.duLieu?.map((item) => item.giaTri)]}
								/>
							)}
						</>
					) : (
						<Empty description='Không có dữ liệu thống kê' style={{ margin: '32px 0' }} />
					)}
				</Spin>
			</Col>
		</Row>
	);
};

export default BaoCaoThuTheoNgay;
