import { ESettingKey, unitName } from '@/services/base/constant';
import { ELoaiHinhThucThanhToan } from '@/services/DanhMuc/HinhThucThanhToan/constant';
import { removeVietnameseTones } from '@/utils/utils';
import { Col, Modal, Row, Space } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const ModalThanhToanNganHang = (props: { visible: boolean; onOk: () => void }) => {
	const { visible, onOk } = props;
	const { record } = useModel('thu.giaodich');
	const { record: recDotThu } = useModel('thu.dotthu');
	const { getByKeyModel, settings } = useModel('tienich.caidat');
	const { getAllModel: getHinhThuc, defaultHinhThuc } = useModel('danhmuc.hinhthucthanhtoan');
	const { initialState } = useModel('@@initialState');
	const intl = useIntl();

	// thông tin người nộp tiền
	const userFullname =
		record?.userFullname ??
		(initialState?.currentUser?.family_name
			? `${initialState.currentUser.family_name} ${initialState.currentUser?.given_name ?? ''}`
			: initialState?.currentUser?.name);
	const userCode = record?.userCode ?? initialState?.currentUser?.preferred_username ?? '';
	/** Nội dung chuyển khoản */
	const addInfo = removeVietnameseTones(
		`${userCode ?? ''} ${userFullname ?? ''} ${record?.name ?? intl.formatMessage({ id: 'thongtinthu.hoadon.thanhtoanktm.noptien' })}`,
	).toUpperCase();

	// Thông tin thanh toán từ cài đặt
	const { tienToTaiKhoan, maNganHang, urlHuongDanThanhToan } = settings[ESettingKey.THONG_TIN_THANH_TOAN] ?? {};
	/** Hình thức thanh toán cuối cùng, theo thứ tự ưu tiên: Kênh từ Đợt thu => Kênh mặc định => Thông tin ở Setting */
	const hinhThucFinal = recDotThu?.kenhThanhToan ??
		defaultHinhThuc ?? {
			loaiKenhThanhToan: ELoaiHinhThucThanhToan.DONG,
			maNganHangVNPay: maNganHang,
			tienToSTK: tienToTaiKhoan,
			huongDanThanhToan: urlHuongDanThanhToan,
		};
	/** Tên ngân hàng: Lấy từ Hình thức hoặc Tên trường */
	const unitInfo = removeVietnameseTones(
		hinhThucFinal.tenNganHang ?? intl.formatMessage({ id: unitName }).toUpperCase(),
	).toUpperCase();

	useEffect(() => {
		getByKeyModel(ESettingKey.THONG_TIN_THANH_TOAN)
			.then()
			.catch((er) => console.log(er));

		// Chỉ get 1 lần
		if (!defaultHinhThuc) getHinhThuc();
	}, []);

	const renderLopThuong = () => (
		<Row gutter={[12, 12]}>
			<Col span={24}>{intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.huongdan.caption' })}</Col>

			<Col span={24} md={{ span: 10, push: 14 }}>
				<Space direction='vertical' style={{ alignItems: 'center' }}>
					<b>
						<u>{intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.huongdan.maqr' })}:</u>
					</b>
					{hinhThucFinal.loaiKenhThanhToan === ELoaiHinhThucThanhToan.CO_DINH &&
					hinhThucFinal.maNganHangVNPay &&
					hinhThucFinal.soTaiKhoanThanhToanCoDinh ? (
						<img
							style={{ maxWidth: '100%' }}
							src={`https://img.vietqr.io/image/${hinhThucFinal.maNganHangVNPay}-${hinhThucFinal.soTaiKhoanThanhToanCoDinh}-compact2.png?amount=${record?.amount}&addInfo=${addInfo}&accountName=${unitInfo}`}
						/>
					) : hinhThucFinal.maNganHangVNPay && hinhThucFinal.tienToSTK ? (
						<img
							style={{ maxWidth: '100%' }}
							src={`https://img.vietqr.io/image/${hinhThucFinal.maNganHangVNPay}-${hinhThucFinal.tienToSTK}${record?.identityCode}-compact2.png?amount=${record?.amount}&addInfo=${addInfo}&accountName=${unitInfo}`}
						/>
					) : null}
					<i>{intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.huongdan.quetmaqr' })}</i>
				</Space>
			</Col>

			<Col span={24} md={{ span: 14, pull: 10 }}>
				<b>
					<u>{intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.huongdan.tieude' })}:</u>
				</b>
				<p>
					{intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.huongdan.b1' })}
					<br />
					{intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.huongdan.b1desc' })}
				</p>
				<p>
					{intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.huongdan.b2' })}
					<br />
					{urlHuongDanThanhToan ? (
						<>
							{intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.huongdan.chitiet' })}{' '}
							<a target='_blank' href={urlHuongDanThanhToan} rel='noreferrer'>
								{intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.huongdan.taiday' })}
							</a>
							<br />
						</>
					) : null}
					{hinhThucFinal.loaiKenhThanhToan === ELoaiHinhThucThanhToan.CO_DINH ? (
						<>
							- {intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.huongdan.nganhang' })}: {hinhThucFinal.maNganHang}
							<br />- {intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.huongdan.tentk' })}: {unitInfo}
							<br />- {intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.huongdan.sotk' })}:{' '}
							<b>{hinhThucFinal.soTaiKhoanThanhToanCoDinh}</b>
							<br />- {intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.huongdan.noidungck' })}
							<br />- {intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.huongdan.vidu' })}:{' '}
							<i>23123456P NGUYEN VAN A HocphiHK2NH20232024</i>
						</>
					) : (
						<>
							{intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.huongdan.mathanhtoan' })}: <b>{record?.identityCode}</b>{' '}
							<br />
							{intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.huongdan.sotk247' })}:{' '}
							<b>
								{hinhThucFinal.tienToSTK}
								{record?.identityCode}
							</b>
						</>
					)}
				</p>

				<p>
					<b>
						{intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.huongdan.luuy' })}: <br />
						{intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.huongdan.luuy1' })}
						<br />
						{intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.huongdan.luuy2' })}
						{hinhThucFinal.loaiKenhThanhToan === ELoaiHinhThucThanhToan.DONG ? (
							<>
								<br />
								{intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.huongdan.luuy3' })}
							</>
						) : null}
					</b>
				</p>
			</Col>
		</Row>
	);

	if (!record?._id) return <></>;
	return (
		<Modal
			open={visible}
			onCancel={() => onOk()}
			title={intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.tieude' })}
			okButtonProps={{ hidden: true }}
			width={1000}
		>
			{renderLopThuong()}
		</Modal>
	);
};

export default ModalThanhToanNganHang;
