import type { KhoanChi } from '@/services/TaiChinh/Chi/KhoanChi/typings';
import {
	EDinhKy,
	EDoiTuongApDung,
	EDoiTuongApDungCanBo,
	EMaDoiTuongApDung,
	EMaDoiTuongApDungCanBo,
	EPhamViKhoanChi,
} from '@/services/TaiChinh/constant';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Checkbox, Col, Form, Input, Row, Select } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';
import SelectNguonChi from '../../TaiChinhNguonChi/components/SelectnguonChi';

const FormKhoanChi = () => {
	const intl = useIntl();
	const [form] = Form.useForm();
	const { postModel, putModel, record, edit, setVisibleForm, formSubmiting, visibleForm } = useModel('chi.khoanchi');
	const phamVi: EPhamViKhoanChi = Form.useWatch('phamVi', form);

	useEffect(() => {
		if (!visibleForm) {
			resetFieldsForm(form);
		} else if (record?._id) form.setFieldsValue(record);
	}, [record?._id, visibleForm]);

	const onFinish = async (values: KhoanChi.IRecord) => {
		if (edit) {
			putModel(record?._id ?? '', values)
				.then()
				.catch((er) => console.log(er));
		} else
			postModel({ ...values, kichHoat: true })
				.then()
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
					<Col xs={24}>
						<Form.Item
							name='ten'
							label={intl.formatMessage({ id: 'thongtinchi.khoanchi.ten' })}
							rules={[...rules.required, ...rules.text, ...rules.length(250)]}
						>
							<Input placeholder={intl.formatMessage({ id: 'thongtinchi.khoanchi.tenplaceholder' })} />
						</Form.Item>
					</Col>
					<Col xs={12}>
						<Form.Item
							name='ma'
							label={intl.formatMessage({ id: 'thongtinchi.khoanchi.ma' })}
							rules={[...rules.required, ...rules.text, ...rules.length(20)]}
						>
							<Input placeholder={intl.formatMessage({ id: 'thongtinchi.khoanchi.maplaceholder' })} />
						</Form.Item>
					</Col>
					<Col xs={12}>
						<Form.Item name='chiTheoDot' valuePropName='checked' label=' '>
							<Checkbox>{intl.formatMessage({ id: 'thongtinchi.khoanchi.chitheodot' })}</Checkbox>
						</Form.Item>
					</Col>
					<Col xs={24}>
						<Form.Item
							name='donViKhoanChi'
							label={intl.formatMessage({ id: 'thongtinchi.khoanchi.donvi' })}
							rules={[...rules.text]}
						>
							<Input placeholder={intl.formatMessage({ id: 'thongtinchi.khoanchi.donviplaceholder' })} />
						</Form.Item>
					</Col>
					<Col xs={24}>
						<Form.Item
							name='maNguonChi'
							label={intl.formatMessage({ id: 'thongtinchi.khoanchi.nguonchi' })}
							rules={[...rules.required]}
						>
							<SelectNguonChi selectMa />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item name='dinhKy' label={intl.formatMessage({ id: 'thongtinchi.khoanchi.dinhky' })}>
							<Select
								placeholder={intl.formatMessage({ id: 'thongtinchi.khoanchi.dinhky' })}
								allowClear
								options={Object.values(EDinhKy)?.map((item) => ({
									key: item,
									value: item,
									label: intl.formatMessage({ id: 'thongtinchi.khoanchi.theo' }, { val: item.toLowerCase() }),
								}))}
							/>
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item
							initialValue={EPhamViKhoanChi.SINH_VIEN}
							name='phamVi'
							label={intl.formatMessage({ id: 'thongtinchi.khoanchi.phamvi' })}
							rules={[...rules.required]}
						>
							<Select
								placeholder={intl.formatMessage({ id: 'thongtinchi.khoanchi.phamvi' })}
								options={Object.values(EPhamViKhoanChi)?.map((item) => ({
									key: item,
									value: item,
									label: item,
								}))}
							/>
						</Form.Item>
					</Col>
					<Col xs={24}>
						<Form.Item
							name='thuocTinhLoc'
							label={intl.formatMessage({ id: 'thongtinchi.khoanchi.doituongapdung' })}
							rules={[...rules.required]}
						>
							{phamVi === EPhamViKhoanChi.SINH_VIEN ? (
								<Select
									mode='multiple'
									placeholder={intl.formatMessage({ id: 'thongtinchi.khoanchi.doituongapdung' })}
									options={Object.values(EMaDoiTuongApDung)
										?.filter((item) => item !== EMaDoiTuongApDung.HOC_KY)
										?.map((item) => ({
											key: item,
											value: item,
											label: EDoiTuongApDung[item],
										}))}
								/>
							) : (
								<Select
									mode='multiple'
									placeholder={intl.formatMessage({ id: 'thongtinchi.khoanchi.doituongapdung' })}
									options={Object.values(EMaDoiTuongApDungCanBo)?.map((item) => ({
										key: item,
										value: item,
										label: EDoiTuongApDungCanBo[item],
									}))}
								/>
							)}
						</Form.Item>
					</Col>
				</Row>

				<Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
					<Button loading={formSubmiting} style={{ marginRight: 8 }} htmlType='submit' type='primary'>
						{!edit
							? intl.formatMessage({ id: 'thongtinchi.khoanchi.themmoi' })
							: intl.formatMessage({ id: 'global.button.luulai' })}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.dong' })}</Button>
				</Form.Item>
			</Form>
		</Card>
	);
};

export default FormKhoanChi;
