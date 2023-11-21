import UploadFile from '@/components/Upload/UploadFile';
import { getTraCuuDoiSoat } from '@/services/TaiChinh/Thu/ChiTietThu';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Form, Modal, Spin } from 'antd';
import fileDownload from 'js-file-download';
import moment from 'moment';
import { useEffect, useState } from 'react';

const ModalTraCuuDoiSoatNganHang = (props: { visible: boolean; setVisible: (val: boolean) => void }) => {
	const { visible, setVisible } = props;
	const [form] = Form.useForm();
	const [loading, setLoading] = useState<boolean>(false);
	useEffect(() => {
		if (!visible) resetFieldsForm(form);
	}, [visible]);

	const onFinish = (values: any): void => {
		try {
			setLoading(true);
			getTraCuuDoiSoat(values).then((res) => {
				fileDownload(res.data, `TraCuuKetQuaThanhToanNganHang_${moment().format('DDMMYYYY')}.xlsx`);
				setVisible(false);
			});
		} catch (e) {
		} finally {
			setLoading(false);
		}
	};

	return (
		<Modal
			title='Tra cứu đối soát ngân hàng'
			visible={visible}
			onCancel={() => setVisible(false)}
			footer={null}
			destroyOnClose
		>
			<Spin spinning={loading}>
				<Form form={form} layout='vertical' onFinish={onFinish}>
					<Form.Item name={'file'} rules={[...rules.fileRequired, ...rules.required]}>
						<UploadFile drag />
					</Form.Item>

					<div className='form-footer' style={{ marginTop: 18 }}>
						<Button type='primary' htmlType='submit'>
							Xác nhận
						</Button>
						<Button onClick={() => setVisible(false)}>Đóng</Button>
					</div>
				</Form>
			</Spin>
		</Modal>
	);
};

export default ModalTraCuuDoiSoatNganHang;
