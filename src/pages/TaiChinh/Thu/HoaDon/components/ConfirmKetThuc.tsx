import { ExclamationCircleFilled } from '@ant-design/icons';
import { Button, Checkbox, Form, Modal } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';

const ConfirmKetThucDotThu = (props: {
	visible: boolean;
	setVisible: (val: boolean) => void;
	getData?: () => void;
}) => {
	const { record, ketThucDotThuModel, formSubmiting } = useModel('thu.dotthu');
	const [form] = Form.useForm();
	const { visible, setVisible, getData } = props;
	const [dongY, setVisibleDongY] = useState<boolean>(false);

	const handleKetThuc = () => {
		if (record?._id) {
			ketThucDotThuModel(record._id, getData).then(() => {
				setVisible(false);
			});
		}
	};

	return (
		<Modal visible={visible} onCancel={() => setVisible(false)} footer={null} width={600} title='Kết thúc đợt thu'>
			<Form form={form} layout='vertical'>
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
						<b>Xác nhận kết thúc đợt thu?</b>
						<br />
						<i style={{ color: 'red' }}>
							Khi đợt thu kết thúc, có thể thực hiện Đóng đợt thu để đóng tất cả các phiếu thu chưa hoàn thành. Lưu ý
							thao tác này không thể hoàn lại. Vui lòng xem kỹ danh sách phiếu thu, trạng thái thu, hoặc xuất danh sách
							chi tiết trước khi đóng đợt thu.
						</i>
					</div>
				</div>

				<Checkbox onChange={(val) => setVisibleDongY(val?.target?.checked)}>
					Tôi đã hiểu và xác nhận muốn đóng đợt thu
				</Checkbox>

				<div className='form-footer' style={{ marginTop: 18 }}>
					<Button type='primary' loading={formSubmiting} disabled={!dongY} onClick={() => handleKetThuc()}>
						Xác nhận
					</Button>
					<Button onClick={() => setVisible(false)}>Hủy</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default ConfirmKetThucDotThu;
