import { ESettingKey } from '@/services/base/constant';
import rules from '@/utils/rules';
import { inputFormat, inputParse } from '@/utils/utils';
import { Button, Col, Form, InputNumber, Row } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const CauHinhPhuCap = () => {
	const intl = useIntl();
	const { getByKeyModel, settings, updateSettingModel } = useModel('tienich.caidat');
	const [form] = Form.useForm();

	const getData = () => {
		getByKeyModel(ESettingKey.PHU_CAP_AN_TRUA).then(() => {
			form.setFieldsValue({ [ESettingKey.PHU_CAP_AN_TRUA]: settings?.PHU_CAP_AN_TRUA?.value });
		});
	};

	const onFinish = async (value: any) => {
		try {
			updateSettingModel({ key: ESettingKey.PHU_CAP_AN_TRUA, value: value?.[ESettingKey.PHU_CAP_AN_TRUA] });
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
							name={[ESettingKey.PHU_CAP_AN_TRUA, 'dinhMuc']}
							label={intl.formatMessage({ id: 'bangluong.cauhinh.dinhmuc' })}
							rules={[...rules.required]}
						>
							<InputNumber
								formatter={inputFormat}
								parser={inputParse}
								style={{ width: '100%' }}
								min={0}
								placeholder={intl.formatMessage({ id: 'bangluong.placeholder.nhapluongcoban' })}
							/>
						</Form.Item>
					</Col>
					<Col span={8}>
						<Form.Item
							name={[ESettingKey.PHU_CAP_AN_TRUA, 'tyLeNgayCongToiThieu']}
							label={intl.formatMessage({ id: 'bangluong.cauhinh.songaycongtoithieu' })}
							rules={[...rules.required]}
						>
							<InputNumber
								// formatter={inputFormat}
								// parser={inputParse}
								style={{ width: '100%' }}
								max={100}
								min={0}
								placeholder={intl.formatMessage({ id: 'bangluong.placeholder.nhapkhautru' })}
							/>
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
export default CauHinhPhuCap;
