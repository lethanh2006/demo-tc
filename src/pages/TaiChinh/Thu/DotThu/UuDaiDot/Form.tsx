import SelectUuDai from '@/pages/DanhMuc/UuDaiThanhToan/components/Select';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, Input, Row, message } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const FormUuDaiDotThu = (props: { title?: string; getData?: () => void; [key: string]: any }) => {
	const [form] = Form.useForm();
	const { record, setVisibleForm, edit, postService, formSubmiting, visibleForm, setFormSubmiting } =
		useModel('thu.dotuudai');
	const { record: recDotThu } = useModel('thu.dotthu');
	const { record: recHocKy } = useModel('daotao.hocky');
	const title = props?.title ?? '';
	const { getData } = props;

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record?._id) form.setFieldsValue(record);
	}, [record?._id, visibleForm]);

	const onFinish = async (values: any) => {
		if (!edit) {
			if (formSubmiting) return;
			setFormSubmiting(true);
			const promises = values.danhSach?.map((maUuDai: string) =>
				postService({ maUuDai, idDotThu: recDotThu?._id ?? '' }),
			);
			Promise.all(promises)
				.then(() => {
					message.success('Thêm mới thành công');
					if (getData) getData();
					setVisibleForm(false);
				})
				.catch((er) => console.log(er))
				.finally(() => {
					setFormSubmiting(false);
				});
		}
	};

	return (
		<Card title={`${edit ? 'Chỉnh sửa' : 'Thêm mới'} ${title}`}>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col xs={24}>
						<Form.Item label='Đợt thu'>
							<Input value={recDotThu?.tenDot} disabled />
						</Form.Item>
					</Col>

					<Col xs={24}>
						<Form.Item name='danhSach' label='Danh sách ưu đãi áp dụng' rules={[...rules.required]}>
							<SelectUuDai multiple selectMa condition={{ maNamHoc: recHocKy?.namHoc?.ma }} />
						</Form.Item>
					</Col>
				</Row>

				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{!edit ? 'Thêm mới' : 'Lưu lại'}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>Hủy</Button>
				</div>
			</Form>
		</Card>
	);
};

export default FormUuDaiDotThu;
