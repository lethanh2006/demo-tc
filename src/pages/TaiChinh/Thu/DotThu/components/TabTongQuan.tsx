import DonutChart from '@/components/Chart/DonutChart';
import ButtonExtend from '@/components/Table/ButtonExtend';
import ChartHinhThuc from '@/pages/TrangChu/components/ChartHinhThuc';
import ChartLoaiKhoanThu from '@/pages/TrangChu/components/ChartLoaiKhoanThu';
import { tienVietNam, tienVietNamRutGon } from '@/utils/utils';
import { ExportOutlined } from '@ant-design/icons';
import { Col, Empty, Row, Select, Space, Spin } from 'antd';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';
import ChartKhoaNganh from './ChartKhoaNganh';

const TabTongQuanDotThu = () => {
	const intl = useIntl();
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
							label: `${item.tenNganh ?? intl.formatMessage({ id: 'thongtinthu.dotthu.khongxacdinh' })} - ${item.maNganh ?? ''}`,
						}))}
						onChange={(val) => setSelectNganh(val)}
						allowClear
						showSearch
						placeholder={intl.formatMessage({ id: 'thongtinthu.dotthu.locnganh' })}
					/>
					<Select
						style={{ width: 200 }}
						value={selectKhoa}
						options={dsKhoa.map((item) => ({
							key: item.maKhoaSinhVien,
							value: item.maKhoaSinhVien,
							label: item.tenKhoaSinhVien ?? intl.formatMessage({ id: 'thongtinthu.dotthu.khongxacdinh' }),
						}))}
						onChange={(val) => setSelectKhoa(val)}
						allowClear
						showSearch
						placeholder={intl.formatMessage({ id: 'thongtinthu.dotthu.lockhoa' })}
					/>
					<ButtonExtend loading={loading} onClick={() => onExportThongKeDotThu()} icon={<ExportOutlined />}>
						{intl.formatMessage({ id: 'global.button.xuatdulieu' })}
					</ButtonExtend>
				</Space>
			</Col>

			<Col span={24}>
				{intl.formatMessage({ id: 'thongtinthu.dotthu.tongthanhtien' })}:{' '}
				<b>{tienVietNam(datathongKeDotThu?.totalAmountDue ?? 0)}</b>{' '}
				{intl.formatMessage({ id: 'thongtinthu.dotthu.tonguudai' })}:{' '}
				<b>{tienVietNam(datathongKeDotThu?.totalAmountDiscount ?? 0)}</b>{' '}
				{intl.formatMessage({ id: 'thongtinthu.dotthu.tongphaithu' })}:{' '}
				<b>{tienVietNam((datathongKeDotThu?.totalAmountDue ?? 0) - (datathongKeDotThu?.totalAmountDiscount ?? 0))}</b>
				<br />
				{intl.formatMessage({ id: 'thongtinthu.dotthu.tongdathanhtoan' })}:{' '}
				<b>{tienVietNam(datathongKeDotThu?.totalAmountPaid ?? 0)} </b>
				{intl.formatMessage({ id: 'thongtinthu.dotthu.dakhautru' })}
			</Col>

			<Col span={24} md={12}>
				<Spin spinning={loading}>
					{datathongKeDotThu?.totalAmountDue ? (
						<>
							<div className='fw500' style={{ marginBottom: 12 }}>
								{intl.formatMessage({ id: 'thongtinthu.dotthu.trangthaithanhtoan' })}
							</div>
							<DonutChart
								height={320}
								xAxis={[
									intl.formatMessage({ id: 'thongtinthu.dotthu.dathanhtoan' }),
									intl.formatMessage({ id: 'thongtinthu.dotthu.chuathu' }),
								]}
								colors={['var(--ant-success-color)', 'var(--ant-error-color)']}
								yAxis={[[datathongKeDotThu?.totalAmountPaid ?? 0, datathongKeDotThu?.totalAmountRemaining ?? 0]]}
								yLabel={[intl.formatMessage({ id: 'thongtinthu.dotthu.sotien' })]}
								showTotal
								otherOptions={{ legend: { position: 'bottom' } }}
								formatY={tienVietNamRutGon}
							/>
						</>
					) : (
						<Empty
							description={intl.formatMessage({ id: 'thongtinthu.dotthu.khongcodulieu' })}
							style={{ margin: '32px 0' }}
						/>
					)}
				</Spin>
			</Col>
			<Col span={24} md={12}>
				<div className='fw500' style={{ marginBottom: 12 }}>
					{intl.formatMessage({ id: 'thongtinthu.dotthu.cacloaikhoanthu' })}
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
