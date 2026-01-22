import ColumnChart from '@/components/Chart/ColumnChart';
import LineChart from '@/components/Chart/LineChart';
import { EKieuHienThi, KieuHienThi } from '@/services/TaiChinh/constant';
import { getThongKeThu } from '@/services/TaiChinh/ThongKe';
import { type ThongKeTaiChinh } from '@/services/TaiChinh/ThongKe/typing';
import {Col, Empty, Row, Segmented, Spin} from 'antd';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';

const BaoCaoThuTheoNgay = (props: { height?: number }) => {
	const { filterParams, kieuHienThi, setKieuHienThi } = useModel('thongketaichinh');
	const [loading, setLoading] = useState(false);
	const [record, setRecord] = useState<ThongKeTaiChinh.IRecord>();
	const intl = useIntl();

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
				<h3 style={{ margin: 0 }}>{intl.formatMessage({ id: 'baocaothongke.baocaothu.theoThoiGian' })}</h3>
			</Col>
			<Col span={24} md={12} style={{ textAlign: 'right' }}>
				<Segmented
					value={kieuHienThi}
					onChange={(val) => onChangeKieuHienThi(val as EKieuHienThi)}
					options={Object.entries(EKieuHienThi).map(([val, item]) => ({
						key: val,
						value: item,
						label: KieuHienThi[item],
						disabled:
							item === EKieuHienThi.NGAY && !filterParams?.nam && !filterParams.dot && !filterParams.thoiGianBatDau,
					}))}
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
						<Empty description={intl.formatMessage({ id: 'baocaothongke.baocaothu.khongCoDuLieu' })} style={{ margin: '32px 0' }} />
					)}
				</Spin>
			</Col>
		</Row>
	);
};

export default BaoCaoThuTheoNgay;
