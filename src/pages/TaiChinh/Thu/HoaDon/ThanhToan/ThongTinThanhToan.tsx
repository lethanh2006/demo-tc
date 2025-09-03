import ButtonExtend from '@/components/Table/ButtonExtend';
import { EMaTrangThaiThanhToan, EMauTrangThaiThanhToanTable, ETrangThaiThanhToan } from '@/services/TaiChinh/constant';
import { inputFormat } from '@/utils/utils';
import { AppstoreAddOutlined, ContainerOutlined, PrinterOutlined } from '@ant-design/icons';
import { Button, Card, Checkbox, Col, Descriptions, Modal, Row, Space, Tabs, Tag } from 'antd';
import _ from 'lodash';
import moment from 'moment';
import { useCallback, useEffect, useRef, useState } from 'react';
import ReactToPrint from 'react-to-print';
import { useModel } from 'umi';
import FormItemHoaDonChiTiet from '../ChiTiet/FormItem';
import UuDaiHoaDonModal from '../UuDai';
import FormThanhToan from './FormThanhToan';
import LichSuThanhToan from './LichSuThanhToan';
import PrintBienLai from './PrintBienLai';

const ThongTinThanhToan = (props: { setVisible: (val: boolean) => void; getData: () => void }) => {
	const { setVisible, getData } = props;
	const { record } = useModel('thu.hoadon');
	const { selectedIds, setSelectedIds, visibleThanhToan, setVisibleThanhToan, danhSach } =
		useModel('thu.hoadonchitiet');
	const [activeTab, setActiveTab] = useState('1');
	const [visibleUuDai, setVisibleUuDai] = useState<boolean>(false);
	const [xemRutGonChiTiet, setXemRutGonChiTiet] = useState(false);
	const componentRef = useRef(null);

	const reactToPrintContent = useCallback(() => componentRef.current, [componentRef.current]);

	const reactToPrintTrigger = useCallback(
		() => <ButtonExtend icon={<PrinterOutlined />}>In biên lai</ButtonExtend>,
		[],
	);

	useEffect(() => {
		setSelectedIds([]);
	}, [record?._id]);

	const dataHienThi = danhSach.filter((i) => {
		const matchStatus = !xemRutGonChiTiet || i.status !== EMaTrangThaiThanhToan.DONG;
		const matchSelected = !selectedIds || selectedIds.length === 0 || selectedIds.includes(i._id);

		return matchStatus && matchSelected;
	});

	return (
		<Card title={`Thanh toán phiếu thu ${record?.identityCode ?? ''}`}>
			<Row gutter={[12, 12]} style={{ marginBottom: 12 }}>
				<Col span={24}>
					<Descriptions column={{ xs: 1, sm: 1, md: 2, lg: 2, xl: 2, xxl: 2 }} bordered>
						<Descriptions.Item label='Đợt thu'>{record?.dotThu?.tenDot ?? <i>Đang cập nhật</i>}</Descriptions.Item>
						<Descriptions.Item label='Thời gian thu'>
							{record?.dotThu?.thoiGianBatDau ? (
								`${moment(record.dotThu.thoiGianBatDau).format('DD/MM/YYYY')} - ${moment(
									record.dotThu.thoiGianKetThuc,
								).format('DD/MM/YYYY')}`
							) : (
								<i>Đang cập nhật</i>
							)}
						</Descriptions.Item>
						<Descriptions.Item label='Trạng thái'>
							{record?.status ? (
								<Tag color={EMauTrangThaiThanhToanTable?.[record.status]}>
									{ETrangThaiThanhToan?.[record.status] ?? ''}
								</Tag>
							) : (
								<i>Đang cập nhật</i>
							)}
						</Descriptions.Item>
						<Descriptions.Item label='Người nộp tiền'>
							{record?.userFullname ? `${record.userFullname} - ${record.userCode}` : <i>Đang cập nhật</i>}
						</Descriptions.Item>
						<Descriptions.Item label='Tổng thành tiền'>
							{inputFormat(
								record?.billItems
									?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
									?.reduce((acc, item) => acc + (item.amountDue || 0), 0),
							)}{' '}
							VNĐ
						</Descriptions.Item>
						<Descriptions.Item label='Số tiền ưu đãi'>
							{inputFormat(
								record?.billItems
									?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
									?.reduce((acc, item) => acc + (item.amountDiscount || 0), 0),
							)}{' '}
							VNĐ
						</Descriptions.Item>
						<Descriptions.Item label='Số tiền đã thanh toán'>
							{inputFormat(
								record?.billItems
									?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
									?.reduce((acc, item) => acc + (item.amountPaid || 0), 0),
							)}{' '}
							VNĐ
						</Descriptions.Item>
						<Descriptions.Item label='Số tiền còn lại phải thu'>
							{inputFormat(
								record?.billItems
									?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
									?.reduce((acc, item) => acc + (item.amountRemaining || 0), 0),
							)}{' '}
							VNĐ
						</Descriptions.Item>
						<Descriptions.Item label='Thời gian hoàn thành'>
							{record?.finishedAt ? moment(record.finishedAt).format('HH:mm DD/MM/YYYY') : '--'}
						</Descriptions.Item>
						<Descriptions.Item label='Ghi chú'>{record?.ghiChu}</Descriptions.Item>
					</Descriptions>
				</Col>

				<Col span={24}>
					<Tabs activeKey={activeTab} onChange={(tab) => setActiveTab(tab)}>
						<Tabs.TabPane key={'1'} tab='Chi tiết' />
						<Tabs.TabPane key={'2'} tab='Lịch sử thanh toán' />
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
									Thông tin thanh toán
								</ButtonExtend>
								<ReactToPrint
									content={reactToPrintContent}
									documentTitle='Biên lai thanh toán'
									trigger={reactToPrintTrigger}
									removeAfterPrint
								/>
								<ButtonExtend onClick={() => setVisibleUuDai(true)} icon={<ContainerOutlined />}>
									Áp dụng ưu đãi
								</ButtonExtend>

								<Checkbox checked={xemRutGonChiTiet} onChange={(e) => setXemRutGonChiTiet(e.target.checked)}>
									Ẩn các mục đã đóng
								</Checkbox>
							</Space>

							<FormItemHoaDonChiTiet isThanhToan xemRutGonChiTiet={xemRutGonChiTiet} />
						</>
					) : (
						<LichSuThanhToan getData={getData} />
					)}
				</Col>
			</Row>

			<div style={{ marginTop: 18 }} className='form-footer'>
				<Button onClick={() => setVisible(false)}>Đóng</Button>
			</div>

			<Modal
				title='Thông tin thanh toán'
				visible={visibleThanhToan}
				onCancel={() => setVisibleThanhToan(false)}
				footer={null}
				width={1000}
				maskClosable={false}
			>
				<FormThanhToan getData={getData} />
			</Modal>

			<UuDaiHoaDonModal visible={visibleUuDai} onCancel={() => setVisibleUuDai(false)} getData={getData} />

			<PrintBienLai
				ref={componentRef}
				dataHienThi={dataHienThi}
				transactionDate={moment()}
				topupAmount={_.sumBy(dataHienThi, (item) => item.amountDue)}
			/>
		</Card>
	);
};

export default ThongTinThanhToan;
