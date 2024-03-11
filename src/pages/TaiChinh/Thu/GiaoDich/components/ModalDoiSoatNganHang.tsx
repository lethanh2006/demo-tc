import UploadFile from '@/components/Upload/UploadFile';
import { doiSoatNganHang } from '@/services/TaiChinh/Thu/GiaoDich';
import rules from '@/utils/rules';
import { genExcelFile, resetFieldsForm } from '@/utils/utils';
import { DownloadOutlined } from '@ant-design/icons';
import { Button, Form, Modal, Spin } from 'antd';
import fileDownload from 'js-file-download';
import moment from 'moment';
import { useEffect, useState } from 'react';

const ModalDoiSoatNganHang = (props: { visible: boolean; setVisible: (val: boolean) => void }) => {
	const { visible, setVisible } = props;
	const [form] = Form.useForm();
	const [loading, setLoading] = useState<boolean>(false);

	useEffect(() => {
		if (!visible) resetFieldsForm(form);
	}, [visible]);

	const onFinish = (values: any): void => {
		try {
			setLoading(true);
			doiSoatNganHang(values).then((res) => {
				fileDownload(res.data, `TraCuuKetQuaThanhToanNganHang_${moment().format('DDMMYYYY')}.xlsx`);
				setVisible(false);
			});
		} catch (e) {
		} finally {
			setLoading(false);
		}
	};

	const onDownloadTemplate = () => {
		genExcelFile([['STT', 'Ngay Giao dich', 'So Tien Giao dich', 'Dien Giai']], 'BIỂU MẪU ĐỐI SOÁT NGÂN HÀNG.xlsx');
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
						<UploadFile
							drag
							otherProps={{
								accept: '.xls, .xlsx',
								maxCount: 1,
								multiple: false,
								showUploadList: { showDownloadIcon: false },
							}}
						/>
					</Form.Item>
					<div>
						Tải biểu mẫu:{' '}
						<a onClick={() => onDownloadTemplate()} href='#!'>
							<DownloadOutlined /> Tải xuống
						</a>
					</div>

					<div className='form-footer' style={{ marginTop: 18 }}>
						<Button type='primary' htmlType='submit'>
							Xác nhận
						</Button>
						<Button onClick={() => setVisible(false)}>Hủy</Button>
					</div>
				</Form>
			</Spin>
		</Modal>
	);
};

export default ModalDoiSoatNganHang;
