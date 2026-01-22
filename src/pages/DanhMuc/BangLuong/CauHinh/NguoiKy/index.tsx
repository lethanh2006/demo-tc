import { useModel } from 'umi';

import { SettingKey } from '@/services/Setting/constants';
import rules from '@/utils/rules';
import { Button, Col, Form, Input, Row } from 'antd';
import { useEffect } from 'react';
import { useIntl } from 'umi';

const NguoiKy = () => {
    const intl = useIntl();
	const { fetchSettingMapModel, settingMap, updateSettingModel } = useModel('danhmuc.loaibangluong');
	const [form] = Form.useForm();

	const getData = () => {
		fetchSettingMapModel(SettingKey.NGUOI_KY).then(() => {
			form.setFieldsValue({ [SettingKey.NGUOI_KY]: settingMap?.NGUOI_KY?.value });
		});
	};

	const onFinish = async (value: any) => {
		try {
			updateSettingModel({ key: SettingKey.NGUOI_KY, value: value?.[SettingKey.NGUOI_KY] });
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
							name={[SettingKey.NGUOI_KY, 'phongTCHC']}
							label={intl.formatMessage({ id: 'bangluong.nguoiky.phongtchc' })}
							rules={[...rules.required]}
						>
							<Input placeholder={intl.formatMessage({ id: 'bangluong.nguoiky.phongtchc' })} />
						</Form.Item>
					</Col>
					<Col span={8}>
						<Form.Item name={[SettingKey.NGUOI_KY, 'lapBang']} label={intl.formatMessage({ id: 'bangluong.nguoiky.lapbang' })} rules={[...rules.required]}>
							<Input placeholder={intl.formatMessage({ id: 'bangluong.nguoiky.lapbang' })} />
						</Form.Item>
					</Col>
					<Col span={8}>
						<Form.Item
							name={[SettingKey.NGUOI_KY, 'thuTruongDonVi']}
							label={intl.formatMessage({ id: 'bangluong.nguoiky.thutruong' })}
							rules={[...rules.required]}
						>
							<Input placeholder={intl.formatMessage({ id: 'bangluong.nguoiky.thutruong' })} />
						</Form.Item>
					</Col>{' '}
					<Col span={8}>
						<Form.Item
							name={[SettingKey.NGUOI_KY, 'keToanTruong']}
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
