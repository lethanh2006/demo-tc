import SelectKhoanThu from '@/pages/TaiChinh/Thu/KhoanThu/components/Select';
import type { SvMienKhoanThu } from '@/services/DaoTao/SvMienKhoanThu/typing';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Form, Input } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';
import SelectSinhVienDebounce from '../../SinhVien/Select';

const FormSvMienKhoanThu = (props: { title?: string; getData?: () => void; [key: string]: any }) => {
	const [form] = Form.useForm();
	const { record: recHocKy } = useModel('daotao.hocky');
	const { record, setVisibleForm, edit, postModel, putModel, formSubmiting, visibleForm } =
		useModel('daotao.svmienkhoanthu');
	const { title, getData } = props;

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record?._id) form.setFieldsValue(record);
	}, [record?._id, visibleForm]);

	const onFinish = async (values: SvMienKhoanThu.IRecord) => {
		if (edit) {
			putModel(record?._id ?? '', values, getData)
				.then()
				.catch((er) => console.log(er));
		} else
			postModel({ ...values, maHocKy: recHocKy?.ma }, getData)
				.then()
				.catch((er) => console.log(er));
	};

	return (
		<Card title={`${edit ? 'Chỉnh sửa' : 'Thêm mới'} ${title?.toLowerCase()}`}>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Form.Item label='Học kỳ'>
					<Input disabled value={recHocKy?.ten} />
				</Form.Item>
				<Form.Item name='sinhVienSsoId' label='Sinh viên' rules={[...rules.required]}>
					<SelectSinhVienDebounce disabled={edit} />
				</Form.Item>
				<Form.Item
					name='dsMaKhoanThu'
					label='DS loại khoản thu được xét hoãn nộp trong học kỳ'
					rules={[...rules.required]}
				>
					<SelectKhoanThu multiple selectMa />
				</Form.Item>
				<Form.Item name='ghiChu' label='Ghi chú' rules={[...rules.text, ...rules.length(250)]}>
					<Input placeholder='Nhập ghi chú' />
				</Form.Item>

				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{!edit ? 'Lưu lại' : 'Thêm mới'}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>Hủy</Button>
				</div>
			</Form>
		</Card>
	);
};

export default FormSvMienKhoanThu;
