import { Button, Col, Form, InputNumber, Row } from 'antd';
import { SettingKey } from '@/services/Setting/constants';
import rules from '@/utils/rules';
import { inputFormat, inputParse } from '@/utils/utils';
import { useEffect } from 'react';
import { useModel } from '@@/plugin-model/useModel';

const CauHinhPhuCap = () => {
	const { fetchSettingMapModel, settingMap, updateSettingModel } = useModel('danhmuc.loaibangluong');
	const [form] = Form.useForm();

	const getData = () => {
		fetchSettingMapModel(SettingKey.PHU_CAP_AN_TRUA).then(() => {
			form.setFieldsValue({ [SettingKey.PHU_CAP_AN_TRUA]: settingMap?.PHU_CAP_AN_TRUA?.value });
		});
	};

	const onFinish = async (value: any) => {
		try {
			updateSettingModel({ key: SettingKey.PHU_CAP_AN_TRUA, value: value?.[SettingKey.PHU_CAP_AN_TRUA] });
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
						<Form.Item name={[SettingKey.PHU_CAP_AN_TRUA, 'dinhMuc']} label={'Định mức'} rules={[...rules.required]}>
							<InputNumber
								formatter={inputFormat}
								parser={inputParse}
								style={{ width: '100%' }}
								min={0}
								placeholder={'Nhập lương cơ bản'}
							/>
						</Form.Item>
					</Col>
					<Col span={8}>
						<Form.Item
							name={[SettingKey.PHU_CAP_AN_TRUA, 'tyLeNgayCongToiThieu']}
							label={'Số ngày công / tháng tối thiểu(%)'}
							rules={[...rules.required]}
						>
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
		</>
	);
};
export default CauHinhPhuCap;
