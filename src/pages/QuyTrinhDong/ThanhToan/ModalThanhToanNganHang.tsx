import { unitName } from '@/services/base/constant';
import { removeVietnameseTones } from '@/utils/utils';
import { Col, Modal, Row, Space } from 'antd';
import { useIntl, useModel } from 'umi';

const ModalThanhToanNganHang = (props: { visible: boolean; onOk: () => void }) => {
	const intl = useIntl();
	const { visible, onOk } = props;
	const { record } = useModel('quytrinh.taichinh.giaodich');
	const { initialState } = useModel('@@initialState');
	const userFullname =
		record?.userFullname ??
		(initialState?.currentUser?.family_name
			? `${initialState.currentUser.family_name} ${initialState.currentUser?.given_name ?? ''}`
			: initialState?.currentUser?.name);
	const userCode = record?.userCode ?? initialState?.currentUser?.preferred_username ?? '';

	const addInfo = removeVietnameseTones(
		`${userCode ?? ''} ${userFullname ?? ''} ${record?.name ?? intl.formatMessage({ id: 'quytrinhdong.noptien' })}`,
	).toUpperCase();
	const unitInfo = removeVietnameseTones(intl.formatMessage({ id: unitName })).toUpperCase();

	// useEffect(() => {
	// 	getLopHc();
	// }, []);

	const renderLopThuong = () => (
		<Row gutter={[12, 12]}>
			<Col span={24}>{intl.formatMessage({ id: 'quytrinhdong.thanhtoannganhang' }).toUpperCase()}</Col>
			<Col xs={24} md={14}>
				<b>
					<u>{intl.formatMessage({ id: 'quytrinhdong.huongdanthanhtoan' })}:</u>
				</b>
				<p>
					1. {intl.formatMessage({ id: 'quytrinhdong.quetmaqr' })}:
					<br />
					{intl.formatMessage({ id: 'quytrinhdong.quetbangappbank' })}
				</p>
				<p>
					2. {intl.formatMessage({ id: 'quytrinhdong.sudungbanking' })}:
					<br />
					{intl.formatMessage({ id: 'quytrinhdong.thanhtoantheohuongdanchitiet' }) ||
						'Thí sinh thực hiện thanh toán theo hướng dẫn chi tiết tại'}{' '}
					<a
						target='_blank'
						href='https://xettuyen.hvpnvn.edu.vn/api/file/64d502982f7f8d0cac246178/hd_thanhtoan.pdf'
						rel='noreferrer'
					>
						{intl.formatMessage({ id: 'quytrinhdong.day' }) || 'đây'}
					</a>
					<br />
					{intl.formatMessage({ id: 'quytrinhdong.mathanhtoanla' })}: <b>{record?.identityCode}</b> <br />
					{intl.formatMessage({ id: 'quytrinhdong.sotaikhoan' })} với thí sinh chuyển khoản 24/7:{' '}
					<b>v100098{record?.identityCode}</b>
				</p>
				<p>
					<b>
						{intl.formatMessage({ id: 'quytrinhdong.luuy' })}: <br />
						1. {intl.formatMessage({ id: 'quytrinhdong.quetmaqrchinhxac' })}
						<br />
						2. {intl.formatMessage({ id: 'quytrinhdong.qrchinhchu' })}
					</b>
				</p>
			</Col>

			<Col xs={24} md={10}>
				<Space direction='vertical' style={{ alignItems: 'center' }}>
					<b>
						<u>{intl.formatMessage({ id: 'quytrinhdong.maqrliennganhang' })}:</u>
					</b>
					<img
						style={{ maxWidth: '100%' }}
						src={`https://img.vietqr.io/image/970405-v100098${record?.identityCode}-compact2.png?amount=${record?.amount}&addInfo=${addInfo}&accountName=${unitInfo}`}
					/>
					<i>{intl.formatMessage({ id: 'quytrinhdong.quetbangappbank' })}</i>
				</Space>
			</Col>
		</Row>
	);

	const renderPhanHieu = () => (
		<Row gutter={[12, 12]}>
			<Col span={24}>
				{intl.formatMessage({ id: 'quytrinhdong.thanhtoanchuyenkhoan_qr' }) ||
					'THÍ SINH CÓ THỂ SỬ DỤNG PHƯƠNG THỨC THANH TOÁN CHUYỂN KHOẢN VÀO SỐ TÀI KHOẢN NGÂN HÀNG CỦA HỌC VIỆN HOẶC MÃ QR'}
			</Col>
			<Col xs={24} md={14}>
				<b>
					<u>{intl.formatMessage({ id: 'quytrinhdong.huongdanthanhtoan' })}:</u>
				</b>
				<p>
					1. {intl.formatMessage({ id: 'quytrinhdong.chuyenkhoanhv' })}:
					<br />- {intl.formatMessage({ id: 'quytrinhdong.tentuongphuhuong' })}: PHAN HIEU HOC VIEN PHU NU VIET NAM
					<br />- {intl.formatMessage({ id: 'quytrinhdong.sotaikhoan' })}: <b>123000079922</b>
					<br />- {intl.formatMessage({ id: 'quytrinhdong.noidungchuyenkhoan' })}: [
					{intl.formatMessage({ id: 'quytrinhdong.masinhvien' })}] [{intl.formatMessage({ id: 'quytrinhdong.hovaten' })}
					] [{intl.formatMessage({ id: 'quytrinhdong.noidung' })}]
					<br />- {intl.formatMessage({ id: 'quytrinhdong.vidu' })}: <i>23123456P NGUYEN VAN A HocphiHK2NH20232024</i>
				</p>
				<p>
					2. {intl.formatMessage({ id: 'quytrinhdong.quetmaqr' })}:
					<br />
					{intl.formatMessage({ id: 'quytrinhdong.quetbangappbank' })}
				</p>
				<p>
					<b>
						{intl.formatMessage({ id: 'quytrinhdong.luuy' })}: <br />
						{intl.formatMessage({ id: 'quytrinhdong.quetmaqrchinhxac' })}
					</b>
				</p>
			</Col>

			<Col xs={24} md={10}>
				<Space direction='vertical' style={{ alignItems: 'center' }}>
					<b>
						<u>{intl.formatMessage({ id: 'quytrinhdong.maqrliennganhang' })}:</u>
					</b>
					<img
						style={{ maxWidth: '100%' }}
						src={`https://img.vietqr.io/image/970415-123000079922-compact2.png?amount=${
							record?.amount
						}&addInfo=${addInfo}&accountName=${'PHAN HIEU HOC VIEN PHU NU VIET NAM'}`}
					/>
					<i>{intl.formatMessage({ id: 'quytrinhdong.quetbangappbank' })}</i>
				</Space>
			</Col>
		</Row>
	);

	if (!record?._id) return <></>;
	return (
		<Modal
			open={visible}
			onCancel={() => onOk()}
			title={intl.formatMessage({ id: 'quytrinhdong.huongdanthanhtoan' })}
			okButtonProps={{ hidden: true }}
			width={1000}
		>
			{renderLopThuong()}
			{/* {isPhanHieu ? renderPhanHieu() : renderLopThuong()} */}
		</Modal>
	);
};

export default ModalThanhToanNganHang;
