import ButtonExtend from '@/components/Table/ButtonExtend';
import { EMaTrangThaiThanhToan, EMauTrangThaiThanhToanTable, ETrangThaiThanhToan } from '@/services/TaiChinh/constant';
import { inputFormat } from '@/utils/utils';
import { AppstoreAddOutlined } from '@ant-design/icons';
import { Button, Card, Col, Descriptions, Modal, Row, Tabs, Tag } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import FormItemHoaDonChiTiet from '../ChiTiet/FormItem';
import FormThanhToan from './FormThanhToan';

const ThongTinThanhToan = (props: { setVisible: (val: boolean) => void }) => {
	const { setVisible } = props;
	const { record } = useModel('thu.hoadon');
	const { selectedIds, setSelectedIds, visibleForm, setVisibleForm } = useModel('thu.hoadonchitiet');
	const [activeTab, setActiveTab] = useState('1');
	// TODO: Tách componen: thông tin thanh toán, hướng dẫn thanh toán

	useEffect(() => {
		if (!visibleForm) setSelectedIds([]);
	}, [visibleForm, record?._id]);

	return (
		<Card title='Thông tin thanh toán'>
			<Row gutter={[12, 12]} style={{ marginBottom: 12 }}>
				<Col span={24}>
					<Descriptions column={{ xs: 1, sm: 1, md: 2, lg: 2, xl: 2, xxl: 2 }} bordered>
						<Descriptions.Item label='Trạng thái'>
							{record?.status ? (
								<Tag color={EMauTrangThaiThanhToanTable?.[record.status]}>
									{ETrangThaiThanhToan?.[record.status] ?? ''}
								</Tag>
							) : (
								<i>Đang cập nhật</i>
							)}
						</Descriptions.Item>
						<Descriptions.Item label='Họ tên người nộp'>
							{record?.userFullname ?? <i>Đang cập nhật</i>}
						</Descriptions.Item>
						<Descriptions.Item label='Số tiền phải thu'>
							{inputFormat(
								record?.billItems
									?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
									?.reduce((acc, item) => acc + (item.amountDue || 0), 0),
							)}{' '}
							VNĐ
						</Descriptions.Item>
						<Descriptions.Item label='Số tiền đã thu'>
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
						<Descriptions.Item label='Số tiền hoàn trả'>
							{inputFormat(
								record?.billItems
									?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
									?.reduce((acc, item) => acc + (item.amountRefund || 0), 0),
							)}{' '}
							VNĐ
						</Descriptions.Item>
					</Descriptions>
				</Col>

				<Col span={24}>
					<Tabs activeKey={activeTab} onChange={(tab) => setActiveTab(tab)}>
						<Tabs.TabPane key={'1'} tab='Chi tiết' />
						<Tabs.TabPane key={'2'} tab='Lịch sử thanh toán' />
					</Tabs>

					{activeTab === '1' ? (
						<>
							<ButtonExtend
								disabled={record?.status === EMaTrangThaiThanhToan.DA_THANH_TOAN_DU || !selectedIds?.length}
								onClick={() => setVisibleForm(true)}
								icon={<AppstoreAddOutlined />}
								type='primary'
							>
								Thanh toán
							</ButtonExtend>

							<FormItemHoaDonChiTiet isThanhToan />
						</>
					) : (
						<>Lịch sửa thanh toán</>
					)}
				</Col>
			</Row>

			{!record?.metadata?.tenCoSoDaoTao?.toLocaleLowerCase()?.includes('hồ chí minh') ? (
				<Row gutter={[12, 12]}>
					<Col span={24}>THÍ SINH CÓ THỂ SỬ DỤNG PHƯƠNG THỨC THANH TOÁN QUA MÃ ĐỊNH DANH HOẶC MÃ QR</Col>
					<Col xs={24} md={14}>
						<b>
							<u>Hướng dẫn thanh toán:</u>
						</b>
						<>
							<p>
								1. QUÉT MÃ QR:
								<br />
								Thí sinh sử dụng ứng dụng smartbanking của các ngân hàng hoặc ví điện tử và quét mã QR bên phải
							</p>
							<p>
								2. SỬ DỤNG ỨNG DỤNG SMARTBANKING CỦA NGÂN HÀNG HOẶC QUẦY GIAO DỊCH:
								<br />
								Thí sinh thực hiện thanh toán theo hướng dẫn chi tiết tại{' '}
								<a
									target='_blank'
									href='https://xettuyen.hvpnvn.edu.vn/api/file/64d502982f7f8d0cac246178/hd_thanhtoan.pdf'
									rel='noreferrer'
								>
									đây
								</a>
								<br />
								Mã thanh toán của thí sinh là: <b>{record?.identityCode}</b> <br />
								Số tài khoản với thí sinh chuyển khoản 24/7: <b>v100098{record?.identityCode}</b>
							</p>
							<p>
								<b>
									Lưu ý: <br />
									1. Thí sinh nên sử dụng thanh toán theo mã QR để thực hiện thanh toán được chính xác. Trong trường hợp
									sử dụng hình thức còn lại, thí sinh lưu ý nhập chính xác số tiền yêu cầu (không làm tròn) để hệ thống
									ghi nhận giao dịch là hợp lệ
									<br />
									2. Mã QR được khởi tạo dành riêng cho cá nhân thí sinh và chỉ sử dụng để thanh toán một lần. Vui lòng
									không sử dụng để thanh toán hộ người khác
								</b>
							</p>
						</>
					</Col>
					<Col xs={24} md={10}>
						<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
							<b>
								<u>Mã thanh toán QR liên ngân hàng:</u>
							</b>
							<img
								width={'270'}
								height='300'
								src={`https://img.vietqr.io/image/970405-v100098${
									record?.identityCode
								}-compact2.png?amount=${record?.billItems
									?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
									?.reduce((acc, item) => acc + (item.amountRemaining || 0), 0)}&addInfo=${
									record?.userFullname
								}&accountName=${record?.userFullname}`}
							/>
							<i style={{ maxWidth: 215 }}>Thí sinh quét mã QR bằng Ứng dụng ngân hàng để thanh toán</i>
						</div>
					</Col>
				</Row>
			) : (
				<>
					{/* {props.type === 'nhaphoc' && ( */}
					<Row gutter={[12, 12]}>
						<Col span={24}>
							THÍ SINH CÓ THỂ SỬ DỤNG PHƯƠNG THỨC THANH TOÁN CHUYỂN KHOẢN VÀO SỐ TÀI KHOẢN NGÂN HÀNG CỦA HỌC VIỆN HOẶC
							MÃ QR
						</Col>
						<Col xs={24} md={14}>
							<b>
								<u>Hướng dẫn thanh toán:</u>
							</b>
							<>
								<p>
									1. CHUYỂN KHOẢN VÀO SỐ TÀI KHOẢN NGÂN HÀNG CỦA HỌC VIỆN:
									<br />- Tên tài khoản thụ hưởng: PHAN HIEU HOC VIEN PHU NU VIET NAM
									<br />- Số tài khoản: 123000079922
									<br />
									- Nội dung chuyển khoản: [Mã sinh viên]/[Họ tên]/[Ngành]/[Các khoản phí]/HK1.NH2023.2024
									<br />- Ví dụ: 227610014P.VoThanhTruong.CTXH.CackhoanphiHK1.NH2023.2024
								</p>
								<p>
									2. QUÉT MÃ QR:
									<br />
									Thí sinh sử dụng ứng dụng smartbanking của các ngân hàng hoặc ví điện tử và quét mã QR bên phải
								</p>
								<p>
									<b>
										Lưu ý: <br />
										1. Thí sinh nên sử dụng thanh toán theo mã QR để thực hiện thanh toán được chính xác. Trong trường
										hợp sử dụng hình thức còn lại, thí sinh lưu ý nhập chính xác số tiền yêu cầu (không làm tròn) để hệ
										thống ghi nhận giao dịch là hợp lệ
									</b>
								</p>
							</>
						</Col>
						<Col xs={24} md={10}>
							<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
								<b>
									<u>Mã thanh toán QR liên ngân hàng:</u>
								</b>
								<img
									width={'270'}
									height='300'
									src={`https://img.vietqr.io/image/970415-123000079922-compact2.png?amount=${record?.billItems
										?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
										?.reduce((acc, item) => acc + (item.amountRemaining || 0), 0)}&addInfo=

									${record?.userFullname} ${record?.identityCode}&accountName=${record?.userFullname}`}
								/>
								<i style={{ maxWidth: 215 }}>Thí sinh quét mã QR bằng Ứng dụng ngân hàng để thanh toán</i>
							</div>
						</Col>
					</Row>
					{/* )} */}
				</>
			)}

			<div style={{ marginTop: 18 }} className='form-footer'>
				<Button onClick={() => setVisible(false)}>Đóng</Button>
			</div>

			<Modal
				title='Thông tin thanh toán'
				visible={visibleForm}
				onCancel={() => setVisibleForm(false)}
				footer={null}
				width={1000}
				maskClosable={false}
			>
				<FormThanhToan />
			</Modal>
		</Card>
	);
};

export default ThongTinThanhToan;
