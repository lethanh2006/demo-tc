import MyDateRangePicker from '@/components/MyDatePicker/RangePicker';
import { getExportDoiSoat } from '@/services/TaiChinh/Thu/ChiTietThu';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Form, Modal } from 'antd';
import fileDownload from 'js-file-download';
import moment from 'moment';
import { useEffect } from 'react';

const ModalExportDoiSoat = (props: { visible: boolean; setVisible: (val: boolean) => void }) => {
	const { visible, setVisible } = props;
	const [form] = Form.useForm();

	useEffect(() => {
		if (!visible) resetFieldsForm(form);
	}, [visible]);

	const onFinish = (values: any): void => {
		const thoiGian = values.thoiGian?.map((item: string) => moment(item).format('YYYYMMDD'));
		getExportDoiSoat(thoiGian).then((res) => {
			fileDownload(res.data, 'Thống kê đối soát.xlsx');
			setVisible(false);
		});
	};

	return (
		<Modal title='Xuất đối soát' visible={visible} onCancel={() => setVisible(false)} footer={null} destroyOnClose>
			<Form form={form} layout='vertical' onFinish={onFinish}>
				<Form.Item name='thoiGian' label='Khoảng thời gian' rules={[...rules.required]}>
					<MyDateRangePicker />
				</Form.Item>

				<div className='form-footer' style={{ marginTop: 18 }}>
					<Button type='primary' htmlType='submit'>
						Xác nhận
					</Button>
					<Button onClick={() => setVisible(false)}>Đóng</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default ModalExportDoiSoat;
