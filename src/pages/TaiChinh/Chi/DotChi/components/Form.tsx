import type { DotChi } from '@/services/TaiChinh/Chi/DotChi/typings';
import dayjs from '@/utils/dayjs';
import rules from '@/utils/rules';
import { Button, Card, Col, DatePicker, Form, Input, Row, Select } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const FormDotChi = () => {
	const intl = useIntl();
	const [form] = Form.useForm();
	const { record, setVisibleForm, edit, postModel, putModel, getModel, formSubmiting } = useModel('chi.dotchi');
	const { danhSach: danhSachKhoanChi, getAllModel: getAllKhoanChi } = useModel('chi.khoanchi');
	const { danhSach: danhSachMucChi, getAllModel: getAllMucChi } = useModel('chi.mucchi');

	const onChangeKhoanChi = (khoanChi: string) => {
		getAllMucChi(false, undefined, { khoanChi });
	};

	useEffect(() => {
		getAllKhoanChi();
	}, []);

	useEffect(() => {
		if (record?._id)
			form.setFieldsValue({
				...record,
				thoiGian:
					record.thoiGianBatDau && record.thoiGianKetThuc
						? [dayjs(record.thoiGianBatDau), dayjs(record.thoiGianKetThuc)]
						: [],
				khoanChi: record.khoanChi?._id,
				danhSachMucChi: record?.danhSachMucChi?.map((item) => item._id),
			});
		else form.resetFields();
	}, [record?._id]);

	useEffect(() => {
		if (record?.khoanChi?._id) onChangeKhoanChi(record.khoanChi._id);
	}, [record?._id]);

	const onFinish = async (values: DotChi.Record & { thoiGian: any[] }) => {
		const payload = {
			...record,
			...values,
			description: '',
			kichHoat: false,
			thoiGianBatDau: values.thoiGian[0].toISOString(),
			thoiGianKetThuc: values.thoiGian[1].toISOString(),
		};

		if (edit) {
			putModel(record?._id ?? '', payload, getModel)
				.then()
				.catch((er) => console.log(er));
		} else
			postModel(payload, getModel)
				.then(() => form.resetFields())
				.catch((er) => console.log(er));
	};

	return (
		<Card
			title={
				edit
					? intl.formatMessage({ id: 'global.button.chinhsua' })
					: intl.formatMessage({ id: 'global.button.themmoi' })
			}
		>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24}>
						<Form.Item
							name='tenDot'
							label={intl.formatMessage({ id: 'thongtinchi.dotchi.ten' })}
							rules={[...rules.required, ...rules.text, ...rules.length(250)]}
						>
							<Input placeholder={intl.formatMessage({ id: 'thongtinchi.dotchi.tenplaceholder' })} />
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item
							name='thoiGian'
							label={intl.formatMessage({ id: 'thongtinchi.dotchi.thoigian' })}
							rules={[...rules.required]}
						>
							<DatePicker.RangePicker style={{ width: '100%' }} format='DD/MM/YYYY' />
						</Form.Item>
					</Col>

					<Col span={24}>
						<Form.Item
							name={'khoanChi'}
							label={intl.formatMessage({ id: 'thongtinchi.dotchi.khoanchi' })}
							rules={[...rules.required]}
						>
							<Select
								options={danhSachKhoanChi?.map((item) => ({
									key: item._id,
									value: item._id,
									label: [item.ma, item.ten].join(' - '),
								}))}
								onChange={onChangeKhoanChi}
								placeholder={intl.formatMessage({ id: 'thongtinchi.dotchi.chonkhoanchi' })}
							/>
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item
							name={'danhSachMucChi'}
							label={intl.formatMessage({ id: 'thongtinchi.dotchi.mucchi' })}
							rules={[...rules.required]}
						>
							<Select
								options={danhSachMucChi?.map((item) => ({
									key: item._id,
									value: item._id,
									label: [item.ma, item.ten].join(' - '),
								}))}
								mode='multiple'
								placeholder={intl.formatMessage({ id: 'thongtinchi.dotchi.chonmucchi' })}
							/>
						</Form.Item>
					</Col>
				</Row>

				<Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
					<Button loading={formSubmiting} style={{ marginRight: 8 }} htmlType='submit' type='primary'>
						{!edit
							? intl.formatMessage({ id: 'thongtinchi.dotchi.themdotchi' })
							: intl.formatMessage({ id: 'global.button.luulai' })}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.dong' })}</Button>
				</Form.Item>
			</Form>
		</Card>
	);
};

export default FormDotChi;
