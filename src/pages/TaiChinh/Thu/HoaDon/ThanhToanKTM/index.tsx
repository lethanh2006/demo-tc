import type { GiaoDich } from '@/services/TaiChinh/Thu/GiaoDich/typing';
import { ETransactionPaymentType } from '@/services/TaiChinh/constant';
import { Button, Modal, Popconfirm, type FormInstance } from 'antd';
import { useState } from 'react';
import { useIntl, useModel } from 'umi';
import HuongDanThanhToan from './HuongDanThanhToan';
import ModalThanhToanNganHang from './ModalThanhToanNganHang';

const ThanhToanKTMModal = (props: {
	visible: boolean;
	onCancel: () => void;
	onOk: () => void;
	form: FormInstance<unknown>;
	thanhToan?: number;
	tongUuDai?: number;
	amount: number;
}) => {
	const { visible, onCancel, onOk, amount, form } = props;
	const { record: recHoaDon } = useModel('thu.hoadon');
	const { formSubmiting, paymentType, chuyenVienThanhToanModel, setRecord, thanhToanMomoModel } =
		useModel('thu.giaodich');
	const { record: recDotThu, getByIdModel: getDotThu } = useModel('thu.dotthu');
	const [visibleHuongDan, setVisibleHuongDan] = useState<boolean>(false);
	const intl = useIntl();

	const handleShowModalThanhToan = async (tran: GiaoDich.IRecord) => {
		// Get đợt thu trước khi hiển thị modal để lấy thông tin kênh thanh toán
		if (recDotThu?._id !== tran.idDotThu || (!!recDotThu.kenhThanhToanId && !recDotThu.kenhThanhToan?._id))
			await getDotThu(tran.idDotThu);
		// Set record để hiển thị thông tin thanh toán
		setRecord(tran);
		setVisibleHuongDan(true);
	};

	const onPay = (values: any) => {
		const transactionBillItems = Object.entries(values?.payList).map(([billItemId, amount1]) => ({
			billItemId,
			amount: +(amount1 as any),
		}));

		const data: GiaoDich.TChuyenVienThanhToan = {
			billIdentityCode: recHoaDon?.identityCode ?? '',
			paymentType,
			transactionBillItems,
			topupAmount: amount,
		};

		chuyenVienThanhToanModel(data, true)
			.then((rec) => {
				if (rec?.giaoDichTopup?.paymentType === ETransactionPaymentType.BANK) {
					handleShowModalThanhToan(rec.giaoDichTopup);
				} else if (
					rec.giaoDichTopup?.paymentType === ETransactionPaymentType.MOMO_WALLET &&
					rec.giaoDichTopup?.identityCode
				)
					thanhToanMomoModel(rec.giaoDichTopup.identityCode);
			})
			.catch((err) => console.log(err));
	};

	return (
		<>
			<Modal
				open={visible}
				onCancel={() => onCancel()}
				title={intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.tieudethanhtoankhongtienmat' })}
				width={800}
				footer={null}
			>
				<HuongDanThanhToan {...props} />

				<div className='form-footer' style={{ marginTop: 18 }}>
					<Popconfirm
						disabled={!amount}
						title={intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.xacnhan' })}
						onConfirm={() => form.validateFields().then((values) => onPay(values))}
					>
						<Button disabled={!amount} loading={formSubmiting} type='primary'>
							{intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.thanhtoan' })}
						</Button>
					</Popconfirm>

					<Button onClick={() => onCancel()}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
				</div>
			</Modal>

			<ModalThanhToanNganHang
				visible={visibleHuongDan}
				onOk={() => {
					onOk();
					setVisibleHuongDan(false);
				}}
			/>
		</>
	);
};

export default ThanhToanKTMModal;
