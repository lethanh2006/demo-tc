import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { CheckCircleOutlined } from '@ant-design/icons';
import { Button, Form, Input, Modal } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const ConfirmGachSoDu = (props: {
	visibleForm: boolean;
	setVisibleForm: (val: boolean) => void;
	getData?: () => void;
}) => {
	const { hoanTienSinhVienModel, hoanTienManySinhVienModel, selectedIds, setSelectedIds, formSubmiting, record } =
		useModel('thu.doisoat');
	const [form] = Form.useForm();
	const { visibleForm, setVisibleForm, getData } = props;

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
	}, [visibleForm]);

	const onFinish = async (values: any) => {
		if (!!selectedIds?.length) {
			await hoanTienManySinhVienModel({ ...values, danhSachUserSsoId: selectedIds?.map((item) => item) }, getData)
				.then(() => {
					setSelectedIds([]);
					setVisibleForm(false);
				})
				.catch((err) => console.log(err));
		} else {
			await hoanTienSinhVienModel({ ...values, userSsoId: record?.userSsoId }, getData)
				.then(() => setVisibleForm(false))
				.catch((err) => console.log(err));
		}
	};

	return (
		<Modal
			visible={visibleForm}
			onCancel={() => setVisibleForm(false)}
			footer={null}
			width={600}
			title='Xác nhận gạch số dư'
		>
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
					<div style={{ fontSize: 48 }} className='text-success'>
						<CheckCircleOutlined />
					</div>
					<div style={{ textAlign: 'center' }}>
						Xác nhận gạch số dư cho <b>{!!selectedIds?.length ? selectedIds?.length : 1}</b> sinh viên?
					</div>
				</div>

				<Form.Item label='Ghi chú' name='ghiChu' rules={[...rules.text, ...rules.length(200)]}>
					<Input placeholder='Nhập ghi chú' />
				</Form.Item>
				<div className='form-footer' style={{ marginTop: 18 }}>
					<Button type='primary' htmlType='submit' loading={formSubmiting}>
						Xác nhận
					</Button>
					<Button onClick={() => setVisibleForm(false)}>Hủy</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default ConfirmGachSoDu;
