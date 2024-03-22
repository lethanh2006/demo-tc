import { useModel } from '@@/plugin-model/useModel';
import { Button, Col, Form, Input, Row } from 'antd';
import { SettingKey } from '@/services/Setting/constants';
import { useEffect } from 'react';
import rules from '@/utils/rules';

const NguoiKy = () => {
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
							label={'Phòng tổ chức hành chính'}
							rules={[...rules.required]}
						>
							<Input placeholder={'Phòng tổ chức hành chính'} />
						</Form.Item>
					</Col>
					<Col span={8}>
						<Form.Item name={[SettingKey.NGUOI_KY, 'lapBang']} label={'Người lập bảng'} rules={[...rules.required]}>
							<Input placeholder={'Người lập bảng'} />
						</Form.Item>
					</Col>
					<Col span={8}>
						<Form.Item
							name={[SettingKey.NGUOI_KY, 'thuTruongDonVi']}
							label={'Thủ trưởng đơn vị'}
							rules={[...rules.required]}
						>
							<Input placeholder={'Thủ trưởng đơn vị'} />
						</Form.Item>
					</Col>{' '}
					<Col span={8}>
						<Form.Item
							name={[SettingKey.NGUOI_KY, 'keToanTruong']}
							label={'Kế toán trưởng'}
							rules={[...rules.required]}
						>
							<Input placeholder={'Kế toán trưởng'} />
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
export default NguoiKy;
