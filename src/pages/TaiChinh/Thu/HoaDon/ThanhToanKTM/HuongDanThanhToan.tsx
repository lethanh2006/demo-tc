import { ETransactionPaymentType } from '@/services/TaiChinh/constant';
import { inputFormat } from '@/utils/utils';
import { Col, Descriptions, Radio, Row, Spin } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';
import './style.less';

/** Copy từ Phân hệ Connect */
const HuongDanThanhToan = (props: {
	thanhToan?: number;
	tongUuDai?: number;
	amount: number;
	duNo?: number;
	isRequired?: boolean;
}) => {
	const { thanhToan, tongUuDai, amount, duNo, isRequired } = props;
	const { paymentType, setPaymentType, momoConfig, getMomoConfigModel, loading } = useModel('thu.giaodich');
	const intl = useIntl();
	const [userFee, setUserFee] = useState<number>(0);

	const onChangeType = async (type: ETransactionPaymentType) => {
		setPaymentType(type);
		if (type === ETransactionPaymentType.MOMO_WALLET && !momoConfig) getMomoConfigModel();
	};

	useEffect(() => {
		if (momoConfig?.userFeePercent) {
			const fee = Math.round((amount * momoConfig.userFeePercent) / 100);
			setUserFee(fee > momoConfig.userFeeMax ? momoConfig.userFeeMax : fee);
		} else setUserFee(0);
	}, [amount, momoConfig?.userFeePercent]);

	useEffect(() => {
		onChangeType(!amount && !isRequired ? ETransactionPaymentType.MANUAL : ETransactionPaymentType.BANK);
	}, [!!amount, isRequired]);

	return (
		<Spin spinning={loading}>
			<Row gutter={[12, 12]}>
				<Col span={24} md={8}>
					<Radio.Group
						className='radio-thanh-toan'
						value={paymentType}
						onChange={(val) => onChangeType(val.target.value)}
						disabled={!amount}
					>
						{!amount && !isRequired ? (
							<Radio value={ETransactionPaymentType.MANUAL}>
								{intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.soduvihientai' })}
							</Radio>
						) : (
							<>
								<Radio value={ETransactionPaymentType.BANK}>
									<img src='/images/vietqr.png' alt='vietqr' />
									{intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.thenoidia' })}
								</Radio>
								{/* <Radio value={ETransactionPaymentType.MOMO_WALLET}>
									<img src='/images/momo.svg' alt='momo' />
									Ví MOMO
								</Radio> */}
							</>
						)}
					</Radio.Group>
				</Col>

				<Col span={24} md={16}>
					<Descriptions column={1} bordered labelStyle={{ width: '50%' }}>
						{thanhToan ? (
							<Descriptions.Item label={intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.sotienthanhtoan' })}>
								{inputFormat(thanhToan)} {intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
							</Descriptions.Item>
						) : null}
						{tongUuDai ? (
							<Descriptions.Item label={intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.tonguudai' })}>
								{inputFormat(tongUuDai)} {intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
							</Descriptions.Item>
						) : null}
						<Descriptions.Item
							label={
								thanhToan
									? intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.sotiencannopthem' })
									: intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.sotiensinhviennop' })
							}
						>
							{inputFormat(amount)} {intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
						</Descriptions.Item>
						{duNo ? (
							<Descriptions.Item label={intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.sotiendunosaukhi' })}>
								{inputFormat(duNo)} {intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
							</Descriptions.Item>
						) : null}

						{paymentType === ETransactionPaymentType.MOMO_WALLET && !!momoConfig ? (
							<>
								<Descriptions.Item
									label={`${intl.formatMessage({
										id: 'thongtinthu.hoadon.ktm.phinguoidung',
									})} (${momoConfig?.userFeePercent ?? 0}%, ${intl.formatMessage({
										id: 'thongtinthu.hoadon.ktm.toida',
									})} ${inputFormat(
										momoConfig?.userFeeMax ?? 0,
									)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })})`}
								>
									{inputFormat(userFee)} {intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
								</Descriptions.Item>
								<Descriptions.Item label={intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.tongtienthanhtoan' })}>
									{inputFormat(amount + userFee)} {intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
								</Descriptions.Item>
							</>
						) : null}
					</Descriptions>
				</Col>
			</Row>
		</Spin>
	);
};

export default HuongDanThanhToan;
