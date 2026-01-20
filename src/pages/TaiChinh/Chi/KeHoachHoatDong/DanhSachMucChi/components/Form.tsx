import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, Input, InputNumber, Row } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const FormMucChi = (props: any) => {
	const intl = useIntl();
	const { title, getData } = props;
	const [form] = Form.useForm();
	const { record: recChi } = useModel('kehoachnam.chikehoachhoatdong');
	const { formSubmiting, setVisibleForm, visibleForm, record, edit, isView, putModel, postModel } =
		useModel('kehoachnam.danhsachchi');

	useEffect(() => {
		if (!visibleForm) {
			resetFieldsForm(form);
		} else if (edit && record?.index) form.setFieldsValue(record);
	}, [visibleForm, record?.index]);

	const onFinish = async (values: KeHoachNam.IDanhSachChi) => {
		const data = {
			...values,
			doiTuong: values.doiTuong ?? '',
		};
		if (edit) {
			putModel(record?._id ?? '', data, getData)
				.then()
				.catch((er) => console.log(er));
		} else
			postModel({ ...data, chiKeHoachHoatDongId: recChi?._id }, getData)
				.then()
				.catch((er) => console.log(er));
	};

	return (
		<Card
			title={`${
				edit
					? intl.formatMessage({ id: 'global.button.chinhsua' })
					: intl.formatMessage({ id: 'global.button.themmoi' })
			} ${title?.toLowerCase()}`}
		>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col xs={24} md={12}>
						<Form.Item
							name='mucChi'
							label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.mucchi' })}
							rules={[...rules.required]}
						>
							<Input placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.nhapmucchi' })} />
						</Form.Item>
					</Col>
					<Col xs={24} md={12}>
						<Form.Item name='trinhDo' label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.trinhdo' })}>
							<Input placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.nhaptrinhdo' })} />
						</Form.Item>
					</Col>
					<Col xs={24} md={12}>
						<Form.Item name='hinhThuc' label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.hinhthuc' })}>
							<Input placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.nhaphinhthuc' })} />
						</Form.Item>
					</Col>
					<Col xs={24} md={12}>
						<Form.Item name='tinhChat' label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.tinhchat' })}>
							<Input placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.nhaptinhchat' })} />
						</Form.Item>
					</Col>
					<Col xs={24} md={12}>
						<Form.Item name='doiTuong' label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.doituong' })}>
							<Input placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.nhapdoituong' })} />
						</Form.Item>
					</Col>
					<Col xs={24} md={12}>
						<Form.Item name='donVi' label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.donvi' })}>
							<Input placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.nhapdonvi' })} />
						</Form.Item>
					</Col>
					<Col xs={24} md={12}>
						<Form.Item
							name='dinhMuc'
							label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.dinhmuc' })}
							rules={[...rules.required, ...rules.number(undefined, 0)]}
						>
							<InputNumber
								style={{ width: '100%' }}
								formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
								addonAfter='VNĐ'
								placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.nhapdinhmuc' })}
							/>
						</Form.Item>
					</Col>
					<Col xs={24}>
						<Form.Item name='ghiChu' label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.ghichu' })}>
							<Input.TextArea
								rows={3}
								placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.nhapghichu' })}
							/>
						</Form.Item>
					</Col>
				</Row>

				<div className='form-footer'>
					{!isView ? (
						<Button loading={formSubmiting} htmlType='submit' type='primary'>
							{!record?.index
								? intl.formatMessage({ id: 'global.button.themmoi' }) + ' '
								: intl.formatMessage({ id: 'global.button.luulai' })}
						</Button>
					) : null}
					<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
				</div>
			</Form>
		</Card>
	);
};

export default FormMucChi;
