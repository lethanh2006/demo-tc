import SelectKhoanThu from '@/pages/TaiChinh/Thu/KhoanThu/components/Select';
import type { SvMienKhoanThu } from '@/services/DaoTao/SvMienKhoanThu/typing';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Form, Input } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';
import SelectSinhVienDebounce from '../../SinhVien/Select';

const FormSvMienKhoanThu = (props: { title?: string; getData?: () => void; [key: string]: any }) => {
	const intl = useIntl();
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
		<Card
			title={`${
				edit ? intl.formatMessage({ id: 'global.button.chinhsua' }) : intl.formatMessage({ id: 'global.button.themmoi' })
			} ${title?.toLowerCase()}`}
		>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Form.Item label={intl.formatMessage({ id: 'thongtinthu.svmienkhoanthu.hoc_ky' })}>
					<Input disabled value={recHocKy?.ten} />
				</Form.Item>
				<Form.Item
					name='sinhVienSsoId'
					label={intl.formatMessage({ id: 'thongtinthu.svmienkhoanthu.sinh_vien' })}
					rules={[...rules.required]}
				>
					<SelectSinhVienDebounce disabled={edit} />
				</Form.Item>
				<Form.Item
					name='dsMaKhoanThu'
					label={intl.formatMessage({ id: 'thongtinthu.svmienkhoanthu.ds_loai_khoan_thu' })}
					rules={[...rules.required]}
				>
					<SelectKhoanThu multiple selectMa />
				</Form.Item>
				<Form.Item
					name='ghiChu'
					label={intl.formatMessage({ id: 'thongtinthu.svmienkhoanthu.ghi_chu' })}
					rules={[...rules.text, ...rules.length(250)]}
				>
					<Input placeholder={intl.formatMessage({ id: 'thongtinthu.svmienkhoanthu.nhap_ghi_chu' })} />
				</Form.Item>

				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{edit
							? intl.formatMessage({ id: 'global.button.luulai' })
							: intl.formatMessage({ id: 'global.button.themmoi' })}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
				</div>
			</Form>
		</Card>
	);
};

export default FormSvMienKhoanThu;
