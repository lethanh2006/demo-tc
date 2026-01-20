import SelectNamHoc from '@/pages/DaoTao/NamHoc/Select';
import { titleMucThuTaiChinh } from '@/services/DaoTao/MucThuHocPhi/constant';
import type { MucThuHocPhi } from '@/services/DaoTao/MucThuHocPhi/typing';
import { maKhoanThuHocPhi } from '@/services/TaiChinh/Thu/constant';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, InputNumber, Row } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';
import SelectMucThu from '../../../TaiChinh/Thu/MucThu/components/Select';
import SelectCoSoDaoTao from '../../CoSoDaoTao/Select';
import SelectKhoaSinhVien from '../../KhoaSinhVien/Select';
import SelectNganhCoSo from '../../Nganh/Select';
import SelectTinhChatCt from '../../TinhChatChuongTrinh/Select';

const FormMucThuHocPhi = (props: { getData?: () => void; title?: string; [key: string]: any }) => {
	const [form] = Form.useForm();
	const { record, setVisibleForm, edit, putModel, putManyModel, formSubmiting, visibleForm } =
		useModel('daotao.mucthuhocphi');
	const { record: recNamHoc } = useModel('daotao.namhoc');
	const { danhSach: danhSachMucThu } = useModel('thu.mucthu');
	const intl = useIntl();
	const { title } = props;
	const maMucThuCoBan: string = Form.useWatch('maMucThuCoBan', form);
	const maNamHoc: string = Form.useWatch('maNamHoc', form);

	const getData = () => props.getData && props.getData();

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record?._id)
			form.setFieldsValue({ ...record, danhSachMaKhoa: [record.maKhoaSinhVien], danhSachMaNganh: [record.maNganh] });
		else {
			const value: any = { maNamHoc: recNamHoc?.ma };
			Object.keys(titleMucThuTaiChinh).map((key) => (value[key] = 1));
			form.setFieldsValue(value);
		}
	}, [record?._id, visibleForm]);

	const onFinish = async (values: MucThuHocPhi.IRecord) => {
		const mucThuCoBan = danhSachMucThu.find((item) => item.ma === maMucThuCoBan);
		const payload = { ...values, currency: mucThuCoBan?.currency, unitAmount: mucThuCoBan?.unitAmount };

		if (edit) {
			putModel(record?._id ?? '', payload, getData)
				.then()
				.catch((er) => console.log(er));
		} else {
			putManyModel(payload, getData)
				.then()
				.catch((er) => console.log(er));
		}
	};

	return (
		<Card title={`${intl.formatMessage({ id: 'thongtinthu.mucthu.capnhat' })} ${title?.toLowerCase()}`}>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24} md={12}>
						<Form.Item
							name='maNamHoc'
							label={intl.formatMessage({ id: 'thongtinthu.mucthu.namhoc' })}
							rules={[...rules.required]}
						>
							<SelectNamHoc selectMa disabled />
						</Form.Item>
					</Col>

					<Col span={24}>
						<div className='fw500'>{intl.formatMessage({ id: 'thongtinthu.mucthu.doituongsinhvien' })}</div>
					</Col>

					<Col span={12}>
						<Form.Item
							name='maTinhChat'
							label={intl.formatMessage({ id: 'thongtinthu.mucthu.tinhchatCTDT' })}
							rules={[...rules.required]}
						>
							<SelectTinhChatCt hideAll />
						</Form.Item>
					</Col>

					<Col span={12}>
						<Form.Item
							name='maCSDT'
							label={intl.formatMessage({ id: 'thongtinthu.mucthu.csdt' })}
							rules={[...rules.required]}
						>
							<SelectCoSoDaoTao hideAll />
						</Form.Item>
					</Col>

					<Col span={24}>
						<Form.Item
							name='danhSachMaNganh'
							label={intl.formatMessage({ id: 'thongtinthu.mucthu.nganh' })}
							rules={[...rules.required]}
						>
							<SelectNganhCoSo allowClear selectMa multiple disabled={edit} />
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item
							name='danhSachMaKhoa'
							label={intl.formatMessage({ id: 'thongtinthu.mucthu.khoa' })}
							extra={intl.formatMessage(
								{ id: 'thongtinthu.mucthu.khoa_extra' },
								{ default: 'Để trống là mặc định theo ngành' },
							)}
						>
							<SelectKhoaSinhVien allowClear selectMa multiple disabled={edit} />
						</Form.Item>
					</Col>

					<Col span={24}>
						<Form.Item
							name='maMucThuCoBan'
							label={<div className='fw500'>{intl.formatMessage({ id: 'thongtinthu.mucthu.mucthucoban' })}</div>}
							rules={[...rules.required]}
						>
							<SelectMucThu selectMa condition={{ maKhoanThu: maKhoanThuHocPhi, namHoc: maNamHoc }} />
						</Form.Item>
					</Col>
					<Col span={24}>
						<div className='fw500' style={{ marginTop: 8 }}>
							{intl.formatMessage({ id: 'thongtinthu.mucthu.hesothu' })}
						</div>
					</Col>
					{Object.entries(titleMucThuTaiChinh).map(([field, name]) => (
						<Col span={12} md={8} key={field}>
							<Form.Item name={field} label={`${name}`} rules={[...rules.number(10, 0, true), ...rules.required]}>
								<InputNumber
									placeholder={intl.formatMessage({ id: 'thongtinthu.mucthu.nhaphesothu' })}
									min={0}
									max={10}
									style={{ width: '100%' }}
								/>
							</Form.Item>
						</Col>
					))}
				</Row>

				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{intl.formatMessage({ id: 'global.button.capnhat' })}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
				</div>
			</Form>
		</Card>
	);
};

export default FormMucThuHocPhi;
