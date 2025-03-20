import DonutChart from '@/components/Chart/DonutChart';
import ButtonExtend from '@/components/Table/ButtonExtend';
import ChartHinhThuc from '@/pages/TrangChu/components/ChartHinhThuc';
import ChartLoaiKhoanThu from '@/pages/TrangChu/components/ChartLoaiKhoanThu';
import { tienVietNam, tienVietNamRutGon } from '@/utils/utils';
import { ExportOutlined } from '@ant-design/icons';
import { Col, Empty, Row, Select, Space, Spin } from 'antd';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import ChartKhoaNganh from './ChartKhoaNganh';

const TabTongQuanDotThu = () => {
	const { record: recDotThu } = useModel('thu.dotthu');
	const {
		thongKeDotThuModel,
		datathongKeDotThu,
		loading,
		exportThongKeDotThuModel,
		thongKeKhoaNganhDotThuModel,
		dataKhoaNganhDotThu,
	} = useModel('thu.hoadon');
	const [selectKhoa, setSelectKhoa] = useState<string>();
	const [selectNganh, setSelectNganh] = useState<string>();
	const dsKhoa = _.uniqBy(dataKhoaNganhDotThu, (item) => item.maKhoaSinhVien);
	const dsNganh = _.uniqBy(dataKhoaNganhDotThu, (item) => item.maNganh);

	useEffect(() => {
		if (recDotThu?._id) thongKeKhoaNganhDotThuModel(recDotThu?._id);
	}, [recDotThu?._id]);

	useEffect(() => {
		if (recDotThu?._id)
			thongKeDotThuModel(recDotThu?._id ?? '', { userMaKhoaSinhVien: selectKhoa, userMaNganh: selectNganh });
	}, [recDotThu?._id, selectKhoa, selectNganh]);

	const onExportThongKeDotThu = () => {
		if (recDotThu?._id)
			exportThongKeDotThuModel(
				{
					idDotThu: recDotThu?._id,
					userMaKhoaSinhVien: selectKhoa,
					userMaNganh: selectNganh,
				},
				recDotThu.tenDot,
			).catch((er) => console.log(er));
	};

	return (
		<Row gutter={[12, 12]}>
			<Col span={24}>
				<Space wrap>
					<Select
						style={{ width: 250 }}
						value={selectNganh}
						options={dsNganh.map((item) => ({
							key: item.maNganh,
							value: item.maNganh,
							label: `${item.tenNganh ?? 'Không xác định'} - ${item.maNganh ?? ''}`,
						}))}
						onChange={(val) => setSelectNganh(val)}
						allowClear
						showSearch
						placeholder='Lọc theo ngành đào tạo'
					/>
					<Select
						style={{ width: 200 }}
						value={selectKhoa}
						options={dsKhoa.map((item) => ({
							key: item.maKhoaSinhVien,
							value: item.maKhoaSinhVien,
							label: item.tenKhoaSinhVien ?? 'Không xác định',
						}))}
						onChange={(val) => setSelectKhoa(val)}
						allowClear
						showSearch
						placeholder='Lọc theo khóa sinh viên'
					/>
					<ButtonExtend loading={loading} onClick={() => onExportThongKeDotThu()} icon={<ExportOutlined />}>
						Xuất dữ liệu
					</ButtonExtend>
				</Space>
			</Col>

			<Col span={24}>
				Tổng thành tiền: <b>{tienVietNam(datathongKeDotThu?.totalAmountDue ?? 0)}</b> Tổng ưu đãi:{' '}
				<b>{tienVietNam(datathongKeDotThu?.totalAmountDiscount ?? 0)}</b> Tổng phải thu:{' '}
				<b>{tienVietNam((datathongKeDotThu?.totalAmountDue ?? 0) - (datathongKeDotThu?.totalAmountDiscount ?? 0))}</b>
				<br />
				Tổng đã thanh toán: <b>{tienVietNam(datathongKeDotThu?.totalAmountPaid ?? 0)}</b> (đã khấu trừ các khoản Hoàn
				trả cho sinh viên)
			</Col>

			<Col span={24} md={12}>
				<Spin spinning={loading}>
					{datathongKeDotThu?.totalAmountDue ? (
						<>
							<div className='fw500' style={{ marginBottom: 12 }}>
								Trạng thái thanh toán
							</div>
							<DonutChart
								height={320}
								xAxis={['Đã thanh toán', 'Chưa thu']}
								colors={['var(--ant-success-color)', 'var(--ant-error-color)']}
								yAxis={[[datathongKeDotThu?.totalAmountPaid ?? 0, datathongKeDotThu?.totalAmountRemaining ?? 0]]}
								yLabel={['Số tiền']}
								showTotal
								otherOptions={{ legend: { position: 'bottom' } }}
								formatY={tienVietNamRutGon}
							/>
						</>
					) : (
						<Empty description='Không có dữ liệu' style={{ margin: '32px 0' }} />
					)}
				</Spin>
			</Col>
			<Col span={24} md={12}>
				<div className='fw500' style={{ marginBottom: 12 }}>
					Các loại khoản thu
				</div>
				<ChartLoaiKhoanThu
					idDotThu={recDotThu?._id}
					userMaKhoaSinhVien={selectKhoa}
					userMaNganh={selectNganh}
					hideDetail
				/>
			</Col>

			<Col span={24}>
				<ChartKhoaNganh />
			</Col>

			<Col span={24}>
				<ChartHinhThuc isDotThu />
			</Col>
		</Row>
	);
};

export default TabTongQuanDotThu;
