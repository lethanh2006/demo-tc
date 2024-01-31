import UploadFile from '@/components/Upload/UploadFile';
import rules from '@/utils/rules';
import { Button, Form, Modal, Select } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import ModalKetQuaImportKhoanThu from './ModalKetQuaImportKhoanThu';

const ModalImportKhoanThu = (props: { visible: boolean; setVisible: any }) => {
	const { visible, setVisible } = props;
	const { importKhoanThuModel, getModel, formSubmiting, dataImport, setFormSubmiting } = useModel('thu.khoanthu');
	const { danhSach } = useModel('thu.nguonthu');
	const [form] = Form.useForm();
	const [visibleResult, setVisibleResult] = useState(false);

	const onFinish = async (values: any) => {
		if (values.urlFile?.fileList?.length)
			importKhoanThuModel(values.idNguonThu ?? '', values.urlFile?.fileList?.[0]?.originFileObj).then(() => {
				setVisible(false);
				setVisibleResult(true);
				getModel();
				form.resetFields();
				setFormSubmiting(false);
			});
	};

	return (
		<>
			<Modal title='Nhập dữ liệu' visible={visible} onCancel={() => setVisible(false)} footer={null}>
				<Form onFinish={onFinish} form={form} layout='vertical'>
					<Form.Item rules={[...rules.required]} name='idNguonThu' label='Nguồn thu'>
						<Select
							placeholder='Chọn nguồn thu'
							options={danhSach?.map((item) => ({
								key: item._id,
								value: item._id,
								label: item.name,
							}))}
							optionFilterProp='label'
							showSearch
							allowClear
						/>
					</Form.Item>

					<Form.Item name='urlFile' rules={[...rules.required, ...rules.fileRequired]} label='Danh sách loại khoản thu'>
						<UploadFile
							otherProps={{
								accept: '.xls, .xlsx',
								maxCount: 1,
								multiple: false,
								showUploadList: { showDownloadIcon: false },
							}}
						/>
					</Form.Item>

					<div className='form-footer'>
						<Button loading={formSubmiting} htmlType='submit' type='primary'>
							Nhập dữ liệu
						</Button>
						<Button onClick={() => setVisible(false)}>Hủy</Button>
					</div>
				</Form>
			</Modal>

			{dataImport ? (
				<ModalKetQuaImportKhoanThu dataImport={dataImport} visible={visibleResult} setVisible={setVisibleResult} />
			) : null}
		</>
	);
};

export default ModalImportKhoanThu;
