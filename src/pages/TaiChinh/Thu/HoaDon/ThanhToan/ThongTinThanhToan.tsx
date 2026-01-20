import ButtonExtend from '@/components/Table/ButtonExtend';
import { EMaTrangThaiThanhToan, EMauTrangThaiThanhToanTable, ETrangThaiThanhToan } from '@/services/TaiChinh/constant';
import dayjs from '@/utils/dayjs';
import { inputFormat } from '@/utils/utils';
import { AppstoreAddOutlined, ContainerOutlined, PrinterOutlined } from '@ant-design/icons';
import { Checkbox, Col, Descriptions, Modal, Row, Space, Tabs, Tag } from 'antd';
import _ from 'lodash';
import { useEffect, useRef, useState } from 'react';
import { useReactToPrint } from 'react-to-print';
import { useIntl, useModel } from 'umi';
import FormItemHoaDonChiTiet from '../ChiTiet/FormItem';
import UuDaiHoaDonModal from '../UuDai';
import FormThanhToan from './FormThanhToan';
import LichSuThanhToan from './LichSuThanhToan';
import PrintBienLai from './PrintBienLai';

const ThongTinThanhToan = (props: { getData: () => void }) => {
	const intl = useIntl();
	const { getData } = props;
	const { record } = useModel('thu.hoadon');
	const { selectedIds, setSelectedIds, visibleThanhToan, setVisibleThanhToan, danhSach } =
		useModel('thu.hoadonchitiet');
	const [activeTab, setActiveTab] = useState('1');
	const [visibleUuDai, setVisibleUuDai] = useState<boolean>(false);
	const [xemRutGonChiTiet, setXemRutGonChiTiet] = useState(false);
	const contentRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		setSelectedIds([]);
	}, [record?._id]);

	const handlePrintBienLai = useReactToPrint({ contentRef });

	const dataHienThi = danhSach.filter((i) => {
		const matchStatus = !xemRutGonChiTiet || i.status !== EMaTrangThaiThanhToan.DONG;
		const matchSelected = !selectedIds || selectedIds.length === 0 || selectedIds.includes(i._id);

		return matchStatus && matchSelected;
	});

	return (
		<>
			<Row gutter={[12, 12]} style={{ marginBottom: 12 }}>
				<Col span={24}>
					<Descriptions column={{ xs: 1, sm: 1, md: 2, lg: 2, xl: 2, xxl: 2 }} bordered>
						<Descriptions.Item label={intl.formatMessage({ id: 'thongtinthu.hoadon.thongtin.dotthu' })}>
							{record?.dotThu?.tenDot ?? (
								<i>{intl.formatMessage({ id: 'thongtinthu.hoadon.thongtin.dangcapnhat' })}</i>
							)}
						</Descriptions.Item>
						<Descriptions.Item label={intl.formatMessage({ id: 'thongtinthu.hoadon.thongtin.thoigianthu' })}>
							{record?.dotThu?.thoiGianBatDau ? (
								`${dayjs(record.dotThu.thoiGianBatDau).format('DD/MM/YYYY')} - ${dayjs(
									record.dotThu.thoiGianKetThuc,
								).format('DD/MM/YYYY')}`
							) : (
								<i>{intl.formatMessage({ id: 'thongtinthu.hoadon.thongtin.dangcapnhat' })}</i>
							)}
						</Descriptions.Item>
						<Descriptions.Item label={intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.trangthai' })}>
							{record?.status ? (
								<Tag color={EMauTrangThaiThanhToanTable?.[record.status]}>
									{ETrangThaiThanhToan?.[record.status] ?? ''}
								</Tag>
							) : (
								<i>{intl.formatMessage({ id: 'thongtinthu.hoadon.thongtin.dangcapnhat' })}</i>
							)}
						</Descriptions.Item>
						<Descriptions.Item label={intl.formatMessage({ id: 'thongtinthu.hoadon.bienlai.nguoinoptien' })}>
							{record?.userFullname ? (
								`${record.userFullname} - ${record.userCode}`
							) : (
								<i>{intl.formatMessage({ id: 'thongtinthu.hoadon.thongtin.dangcapnhat' })}</i>
							)}
						</Descriptions.Item>
						<Descriptions.Item label={intl.formatMessage({ id: 'thongtinthu.hoadon.thongtin.tongthanhtien' })}>
							{inputFormat(
								record?.billItems
									?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
									?.reduce((acc, item) => acc + (item.amountDue || 0), 0),
							)}{' '}
							{intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
						</Descriptions.Item>
						<Descriptions.Item label={intl.formatMessage({ id: 'thongtinthu.hoadon.thongtin.sotienuudai' })}>
							{inputFormat(
								record?.billItems
									?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
									?.reduce((acc, item) => acc + (item.amountDiscount || 0), 0),
							)}{' '}
							{intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
						</Descriptions.Item>
						<Descriptions.Item
							label={intl.formatMessage({ id: 'thongtinthu.hoadon.thongtin.sotiendathanhtoan' })}
						>
							{inputFormat(
								record?.billItems
									?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
									?.reduce((acc, item) => acc + (item.amountPaid || 0), 0),
							)}{' '}
							{intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
						</Descriptions.Item>
						<Descriptions.Item label={intl.formatMessage({ id: 'thongtinthu.hoadon.thongtin.sotienconlai' })}>
							{inputFormat(
								record?.billItems
									?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
									?.reduce((acc, item) => acc + (item.amountRemaining || 0), 0),
							)}{' '}
							{intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
						</Descriptions.Item>
						<Descriptions.Item label={intl.formatMessage({ id: 'thongtinthu.hoadon.thongtin.thoigianhoanthanh' })}>
							{record?.finishedAt ? dayjs(record.finishedAt).format('HH:mm DD/MM/YYYY') : '--'}
						</Descriptions.Item>
						<Descriptions.Item label={intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.ghichu' })}>
							{record?.ghiChu}
						</Descriptions.Item>
					</Descriptions>
				</Col>

				<Col span={24}>
					<Tabs activeKey={activeTab} onChange={(tab) => setActiveTab(tab)}>
						<Tabs.TabPane
							key={'1'}
							tab={intl.formatMessage({ id: 'thongtinthu.hoadon.thongtin.chitietphieuthu' })}
						/>
						<Tabs.TabPane
							key={'2'}
							tab={intl.formatMessage({ id: 'thongtinthu.hoadon.thongtin.lichsuthanhtoan' })}
						/>
					</Tabs>

					{activeTab === '1' ? (
						<>
							<Space>
								<ButtonExtend
									disabled={
										record?.status === EMaTrangThaiThanhToan.DA_THANH_TOAN_DU ||
										record?.status === EMaTrangThaiThanhToan.DONG ||
										!selectedIds?.length
									}
									onClick={() => setVisibleThanhToan(true)}
									icon={<AppstoreAddOutlined />}
									type='primary'
									className='btn-success'
								>
									{intl.formatMessage({ id: 'thongtinthu.hoadon.thongtin.thongtinthanhtoan' })}
								</ButtonExtend>
								<ButtonExtend icon={<PrinterOutlined />} onClick={() => handlePrintBienLai()}>
									{intl.formatMessage({ id: 'thongtinthu.hoadon.thanhtoan.inbienlai' })}
								</ButtonExtend>
								<ButtonExtend onClick={() => setVisibleUuDai(true)} icon={<ContainerOutlined />}>
									{intl.formatMessage({ id: 'thongtinthu.hoadon.thongtin.apdunguudai' })}
								</ButtonExtend>

								<Checkbox checked={xemRutGonChiTiet} onChange={(e) => setXemRutGonChiTiet(e.target.checked)}>
									{intl.formatMessage({ id: 'thongtinthu.hoadon.thongtin.ancacmucdadong' })}
								</Checkbox>
							</Space>

							<FormItemHoaDonChiTiet isThanhToan xemRutGonChiTiet={xemRutGonChiTiet} />
						</>
					) : (
						<LichSuThanhToan getData={getData} />
					)}
				</Col>
			</Row>

			<Modal
				title={intl.formatMessage({ id: 'thongtinthu.hoadon.thongtin.thongtinthanhtoan' })}
				open={visibleThanhToan}
				onCancel={() => setVisibleThanhToan(false)}
				footer={null}
				width={1000}
				maskClosable={false}
			>
				<FormThanhToan getData={getData} />
			</Modal>

			<UuDaiHoaDonModal visible={visibleUuDai} onCancel={() => setVisibleUuDai(false)} getData={getData} />

			<PrintBienLai
				ref={contentRef}
				dataHienThi={dataHienThi}
				transactionDate={dayjs()}
				topupAmount={_.sumBy(dataHienThi, (item) => item.amountDue)}
			/>
		</>
	);
};

export default ThongTinThanhToan;
