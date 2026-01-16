import MyDatePicker from '@/components/MyDatePicker';
import SelectSinhVienDebounce from '@/pages/DaoTao/SinhVien/Select';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, Input, Row } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';
import SelectDotThu from '../../DotThu/components/Select';
import FormItemHoaDonChiTiet from '../ChiTiet/FormItem';

const FormChiTietThu = (props: {
	isDotThuCoDinh?: boolean;
	getData?: () => void;
	title?: string;
	[key: string]: any;
}) => {
	const intl = useIntl();
	const [form] = Form.useForm();
	const { record: recDotThu } = useModel('thu.dotthu');
	const { postModel, putModel, record, edit, setVisibleForm, formSubmiting, visibleForm } = useModel('thu.hoadon');
	const { danhSach: danhSachSinhVien, setRecord: setSinhVien } = useModel('daotao.sinhvien');
	const { title = '', getData, isDotThuCoDinh = false } = props;

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record?._id) form.setFieldsValue(record);
		else form.setFieldsValue({ idDotThu: recDotThu?._id });
	}, [record?._id, visibleForm]);

	const onFinish = async (values: HoaDon.IRecord) => {
		const payload: any = {
			...record,
			...values,
		};

		if (edit) {
			delete payload.billItems;
			putModel(record?._id ?? '', payload, getData)
				.then()
				.catch((er) => console.log(er));
		} else {
			payload.idDotThu = isDotThuCoDinh ? recDotThu?._id : values.idDotThu;
			postModel(payload, getData)
				.then()
				.catch((er) => console.log(er));
		}
	};

	const onChangeSinhVien = (ssoId: any) => {
		const sinhVien = danhSachSinhVien.find((item) => item.ssoId === ssoId);
		setSinhVien(sinhVien);
		form.setFieldsValue({
			userCode: sinhVien?.ma,
			userEmail: sinhVien?.email,
			userPhone: sinhVien?.soDienThoai,
			userFullname: sinhVien?.ten,
		});
	};

	return (
		<Card
			title={`${edit ? intl.formatMessage({ id: 'global.button.themmoi' }) : intl.formatMessage({ id: 'global.button.chinhsua' })} ${title?.toLowerCase()} ${record?.identityCode ?? ''}`}
		>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={12}>
						{isDotThuCoDinh ? (
							<Form.Item label={intl.formatMessage({ id: 'thongtinthu.phieuthu.tudong.dot_thu' })}>
								<Input disabled value={recDotThu?.tenDot} />
							</Form.Item>
						) : (
							<Form.Item
								name='idDotThu'
								label={intl.formatMessage({ id: 'thongtinthu.phieuthu.tudong.dot_thu' })}
								rules={[...rules.required]}
							>
								<SelectDotThu disabled={edit} />
							</Form.Item>
						)}
					</Col>
					<Form.Item name='userFullname' hidden />
					<Col span={12}>
						<Form.Item
							name='userSsoId'
							label={intl.formatMessage({ id: 'thongtinthu.phieuthu.form.sinh_vien' })}
							rules={[...rules.required]}
						>
							<SelectSinhVienDebounce onChange={onChangeSinhVien} disabled={edit} />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item
							name='userCode'
							label={intl.formatMessage({ id: 'thongtinthu.phieuthu.kiemtra_congno.ma_sv' })}
							rules={[...rules.required, ...rules.text, ...rules.length(20)]}
						>
							<Input
								placeholder={intl.formatMessage({ id: 'thongtinthu.phieuthu.kiemtra_congno.ma_sv' })}
								disabled={edit}
							/>
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item
							name='userEmail'
							label={intl.formatMessage({ id: 'thongtinthu.phieuthu.email' })}
							rules={[...rules.email]}
						>
							<Input placeholder={intl.formatMessage({ id: 'thongtinthu.phieuthu.email' })} />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item
							name='userPhone'
							label={intl.formatMessage({ id: 'thongtinthu.phieuthu.phone' })}
							rules={[...rules.soDienThoai]}
						>
							<Input placeholder={intl.formatMessage({ id: 'thongtinthu.phieuthu.phone' })} />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item
							name='ngayHetHanThanhToan'
							label={intl.formatMessage({ id: 'thongtinthu.phieuthu.expired_date' })}
						>
							<MyDatePicker />
						</Form.Item>
					</Col>

					<Col span={24}>
						<Form.Item
							name='billItems'
							label={intl.formatMessage({ id: 'thongtinthu.phieuthu.payment_detail' })}
							rules={!record?._id ? [...rules.required] : undefined}
						>
							<FormItemHoaDonChiTiet getData={getData} />
						</Form.Item>
					</Col>

					<Col span={24}>
						<Form.Item
							name='ghiChu'
							label={intl.formatMessage({ id: 'thongtinthu.phieuthu.note' })}
							rules={[...rules.text, ...rules.length(250)]}
						>
							<Input placeholder={intl.formatMessage({ id: 'thongtinthu.phieuthu.note_placeholder' })} />
						</Form.Item>
					</Col>
				</Row>

				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{!edit
							? intl.formatMessage({ id: 'global.button.themmoi' })
							: intl.formatMessage({ id: 'global.button.luulai' })}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
				</div>
			</Form>
		</Card>
	);
};

export default FormChiTietThu;
