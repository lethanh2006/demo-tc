import { ETransactionPaymentType } from '@/services/TaiChinh/constant';
import dayjs from '@/utils/dayjs';
import rules from '@/utils/rules';
import { inputFormat } from '@/utils/utils';
import { ExclamationCircleFilled } from '@ant-design/icons';
import { Button, Empty, Form, Input, Modal } from 'antd';
import { useModel } from 'umi';

const ConfirmHuyGiaoDich = (props: { visible: boolean; setVisible: (val: boolean) => void; getData?: () => void }) => {
	const { huyGiaoDichModel, record, formSubmiting } = useModel('thu.giaodich');
	const [form] = Form.useForm();
	const { visible, setVisible, getData } = props;

	const onFinish = (values: any) => {
		if (record?._id) {
			huyGiaoDichModel(record._id, values).then(() => {
				if (getData) getData();
				setVisible(false);
			});
		}
	};

	return (
		<Modal open={visible} onCancel={() => setVisible(false)} footer={null} width={600} title='Hủy giao dịch'>
			{record?.paymentType !== ETransactionPaymentType.MANUAL ? (
				<Empty description='Chỉ được hủy các giao dịch do chuyên viên cập nhật' />
			) : (
				<Form form={form} layout='vertical' onFinish={onFinish}>
					<div
						style={{
							display: 'flex',
							flexDirection: 'column',
							gap: 8,
							alignItems: 'center',
							marginBottom: 24,
						}}
					>
						<div style={{ color: 'orange', fontSize: 48 }}>
							<ExclamationCircleFilled />
						</div>
						<div style={{ textAlign: 'center' }}>
							Xác nhận hủy giao dịch tạo lúc{' '}
							<b>{dayjs(record.transactionDate || record.createdAt).format('HH:mm DD/MM/YYYY')}</b>, số tiền giao dịch:{' '}
							<b>{inputFormat(record.amount)} VND</b>, do <b>{record.manualUserFullname}</b> thực hiện?
						</div>
						<div>
							<i style={{ color: 'red' }}>
								Chú ý: Khi hủy giao dịch có ảnh hưởng tới trạng thái thanh toán của các phiếu thu
							</i>
						</div>
					</div>

					<Form.Item label='Ghi chú' name='ghiChu' rules={[...rules.text, ...rules.length(200)]}>
						<Input placeholder='Nhập ghi chú' />
					</Form.Item>
					<div className='form-footer' style={{ marginTop: 18 }}>
						<Button type='primary' htmlType='submit' loading={formSubmiting}>
							Xác nhận
						</Button>
						<Button onClick={() => setVisible(false)}>Hủy</Button>
					</div>
				</Form>
			)}
		</Modal>
	);
};

export default ConfirmHuyGiaoDich;
