import MyDatePicker from '@/components/MyDatePicker';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { ExclamationCircleFilled } from '@ant-design/icons';
import { Button, Col, Form, Modal } from 'antd';
import moment from 'moment';
import { useEffect } from 'react';
import { useModel } from 'umi';

const ModalPhatHanh = (props: {
	visible: boolean;
	setVisible: (val: boolean) => void;
	segmented: string;
	getData?: () => void;
	huyPhatHanh?: boolean;
}) => {
	const { visible, setVisible, getData, segmented, huyPhatHanh } = props;
	const [form] = Form.useForm();
	const { phatHanhHoaDonModel, setSelectedIds, formSubmiting, selectedIds } = useModel('thu.giaodich');

	useEffect(() => {
		if (!visible) resetFieldsForm(form);
		else
			form.setFieldsValue({
				ngay: moment(),
			});
	}, [visible]);

	const onFinish = (values: any) => {
		phatHanhHoaDonModel(
			{
				ngay: moment(values?.ngay).format('DD-MM-YYYY'),
				listId: selectedIds ?? [],
			},
			segmented === '1' ? true : false,
			segmented === '3' ? huyPhatHanh : undefined,
			getData,
		)
			.then(() => {
				setSelectedIds([]);
				setVisible(false);
			})
			.catch((err) => console.log(err));
	};

	return (
		<Modal
			title={segmented === '1' ? 'Chốt danh sách đối soát' : 'Phát hành hóa đơn'}
			visible={visible}
			onCancel={() => setVisible(false)}
			footer={null}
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
					<div style={{ color: 'orange', fontSize: 48 }}>
						<ExclamationCircleFilled />
					</div>
					<div style={{ textAlign: 'center' }}>
						{segmented === '1' ? (
							<b>Xác nhận chốt danh sách đối soát {selectedIds?.length ?? 'tất cả'} hóa đơn</b>
						) : (
							<b>Xác nhận phát hành {selectedIds?.length ?? 'tất cả'} hóa đơn</b>
						)}
					</div>
				</div>

				<Col span={24}>
					<Form.Item
						name='ngay'
						label={`Ngày ${segmented === '1' ? 'đối soát' : 'phát hành'}`}
						rules={[...rules.required]}
					>
						<MyDatePicker />
					</Form.Item>
				</Col>

				<div className='form-footer'>
					<Button type='primary' htmlType='submit' loading={formSubmiting}>
						Xác nhận
					</Button>
					<Button onClick={() => setVisible(false)}>Đóng</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default ModalPhatHanh;
