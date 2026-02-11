import { ESettingKey } from '@/services/base/constant';
import rules from '@/utils/rules';
import { Button, Col, Form, Input, Row } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const NguoiKy = () => {
	const intl = useIntl();
	const { getByKeyModel, settings, updateSettingModel } = useModel('tienich.caidat');
	const [form] = Form.useForm();

	const getData = () => {
		getByKeyModel(ESettingKey.NGUOI_KY).then(() => {
			form.setFieldsValue({ [ESettingKey.NGUOI_KY]: settings?.NGUOI_KY?.value });
		});
	};

	const onFinish = async (value: any) => {
		try {
			updateSettingModel({ key: ESettingKey.NGUOI_KY, value: value?.[ESettingKey.NGUOI_KY] });
			getData();
		} catch (e) {
			console.log(e);
		}
	};

	useEffect(() => {
		getData();
	}, []);
	return (
		<>
			<Form onFinish={onFinish} layout={'vertical'} form={form}>
				<Row gutter={[12, 12]}>
					<Col span={8}>
						<Form.Item
							name={[settings.NGUOI_KY, 'phongTCHC']}
							label={intl.formatMessage({ id: 'bangluong.nguoiky.phongtchc' })}
							rules={[...rules.required]}
						>
							<Input placeholder={intl.formatMessage({ id: 'bangluong.nguoiky.phongtchc' })} />
						</Form.Item>
					</Col>
					<Col span={8}>
						<Form.Item
							name={[settings.NGUOI_KY, 'lapBang']}
							label={intl.formatMessage({ id: 'bangluong.nguoiky.lapbang' })}
							rules={[...rules.required]}
						>
							<Input placeholder={intl.formatMessage({ id: 'bangluong.nguoiky.lapbang' })} />
						</Form.Item>
					</Col>
					<Col span={8}>
						<Form.Item
							name={[settings.NGUOI_KY, 'thuTruongDonVi']}
							label={intl.formatMessage({ id: 'bangluong.nguoiky.thutruong' })}
							rules={[...rules.required]}
						>
							<Input placeholder={intl.formatMessage({ id: 'bangluong.nguoiky.thutruong' })} />
						</Form.Item>
					</Col>
					<Col span={8}>
						<Form.Item
							name={[settings.NGUOI_KY, 'keToanTruong']}
							label={intl.formatMessage({ id: 'bangluong.nguoiky.ketoantruong' })}
							rules={[...rules.required]}
						>
							<Input placeholder={intl.formatMessage({ id: 'bangluong.nguoiky.ketoantruong' })} />
						</Form.Item>
					</Col>
				</Row>
				<div className='form-footer'>
					<Button htmlType='submit' type='primary'>
						{intl.formatMessage({ id: 'global.button.luulai' })}
					</Button>
				</div>
			</Form>
		</>
	);
};
export default NguoiKy;
