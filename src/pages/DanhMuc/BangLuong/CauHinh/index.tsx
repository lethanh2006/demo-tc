import { Button, Card, Col, Form, InputNumber, Row, Spin } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';
import rules from '@/utils/rules';
import { inputFormat, inputParse } from '@/utils/utils';
import { SettingKey } from '@/services/Setting/constants';

const CauHinh = () => {
	const { fetchSettingMapModel, settingMap, updateSettingModel, loading } = useModel('danhmuc.loaibangluong');
	const [form] = Form.useForm();

	const getData = () => {
		fetchSettingMapModel(SettingKey.LUONG_CO_BAN).then(() => {
			form.setFieldsValue({ [SettingKey.LUONG_CO_BAN]: settingMap?.LUONG_CO_BAN?.value });
		});
		fetchSettingMapModel(SettingKey.KHAU_TRU).then(() => {
			form.setFieldsValue({ [SettingKey.KHAU_TRU]: settingMap?.KHAU_TRU?.value });
		});
	};

	const onFinish = async (value: any) => {
		try {
			updateSettingModel({ key: SettingKey.LUONG_CO_BAN, value: value?.[SettingKey.LUONG_CO_BAN] });
			updateSettingModel({ key: SettingKey.KHAU_TRU, value: value?.[SettingKey.KHAU_TRU] });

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
			<Card title={'Cấu hình bảng lương'}>
				<Spin spinning={loading}>
					<Form onFinish={onFinish} layout={'vertical'} form={form}>
						<Row gutter={[12, 12]}>
							<Col span={8}>
								<Form.Item name={SettingKey.LUONG_CO_BAN} label={'Lương cơ bản'} rules={[...rules.required]}>
									<InputNumber
										formatter={inputFormat}
										parser={inputParse}
										style={{ width: '100%' }}
										min={0}
										placeholder={'Nhập lương cơ bản'}
									/>
								</Form.Item>
							</Col>{' '}
							<Col span={8}>
								<Form.Item name={SettingKey.KHAU_TRU} label={'Khấu trừ(%)'} rules={[...rules.required]}>
									<InputNumber
										// formatter={inputFormat}
										// parser={inputParse}
										style={{ width: '100%' }}
										max={100}
										min={0}
										placeholder={'Nhập khấu trừ'}
									/>
								</Form.Item>
							</Col>
						</Row>
						<div className='form-footer'>
							<Button htmlType='submit' type='primary'>
								Lưu lại
							</Button>
						</div>
					</Form>
				</Spin>
			</Card>
		</>
	);
};
export default CauHinh;
