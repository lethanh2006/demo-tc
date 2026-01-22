import CauHinhPhuCap from '@/pages/DanhMuc/BangLuong/CauHinh/CauHinhPhuCap';
import CauHinhQuyTrinh from '@/pages/DanhMuc/BangLuong/CauHinh/CauHinhQuyTrinh';
import NguoiKy from '@/pages/DanhMuc/BangLuong/CauHinh/NguoiKy';
import { SettingKey } from '@/services/Setting/constants';
import rules from '@/utils/rules';
import { inputFormat, inputParse } from '@/utils/utils';
import { Button, Card, Col, Collapse, Form, InputNumber, message, Row, Spin } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';
const { Panel } = Collapse;

const CauHinh = () => {
    const intl = useIntl();
	const { fetchSettingMapModel, settingMap, updateSettingModel, loading } = useModel('danhmuc.loaibangluong');
	const [form] = Form.useForm();

	const getData = async () => {
		fetchSettingMapModel(SettingKey.LUONG_CO_BAN).then(() => {
			form.setFieldsValue({ [SettingKey.LUONG_CO_BAN]: settingMap?.LUONG_CO_BAN?.value });
		});
		fetchSettingMapModel(SettingKey.LUONG_CO_BAN_2).then(() => {
			form.setFieldsValue({ [SettingKey.LUONG_CO_BAN_2]: settingMap?.LUONG_CO_BAN_2?.value });
		});
		fetchSettingMapModel(SettingKey.KHAU_TRU).then(() => {
			form.setFieldsValue({ [SettingKey.KHAU_TRU]: settingMap?.KHAU_TRU?.value });
		});
		fetchSettingMapModel(SettingKey.NGAY_QUYET_TOAN).then(() => {
			form.setFieldsValue({ [SettingKey.NGAY_QUYET_TOAN]: settingMap?.NGAY_QUYET_TOAN?.value });
		});
		fetchSettingMapModel(SettingKey.PHU_CAP_KHAC).then(() => {
			form.setFieldsValue({ [SettingKey.PHU_CAP_KHAC]: settingMap?.PHU_CAP_KHAC?.value });
		});
	};

	const onFinish = async (value: any) => {
		try {
			await Promise.all([
				updateSettingModel({
					key: SettingKey.LUONG_CO_BAN,
					value: value?.[SettingKey.LUONG_CO_BAN],
					noNotif: true,
				}),
				updateSettingModel({
					key: SettingKey.LUONG_CO_BAN_2,
					value: value?.[SettingKey.LUONG_CO_BAN_2],
					noNotif: true,
				}),
				updateSettingModel({ key: SettingKey.KHAU_TRU, value: value?.[SettingKey.KHAU_TRU], noNotif: true }),
				updateSettingModel({
					key: SettingKey.NGAY_QUYET_TOAN,
					value: value?.[SettingKey.NGAY_QUYET_TOAN],
					noNotif: true,
				}),
				updateSettingModel({
					key: SettingKey.PHU_CAP_KHAC,
					value: value?.[SettingKey.PHU_CAP_KHAC],
					noNotif: true,
				}),
			]).then(() => {
				message.success(intl.formatMessage({ id: 'bangluong.msg.luuthanhcong' }));
				getData();
			});
			// await updateSettingModel({
			// 	key: SettingKey.LUONG_CO_BAN,
			// 	value: value?.[SettingKey.LUONG_CO_BAN],
			// 	noNotif: true,
			// });
			// await updateSettingModel({
			// 	key: SettingKey.LUONG_CO_BAN_2,
			// 	value: value?.[SettingKey.LUONG_CO_BAN_2],
			// 	noNotif: true,
			// });
			// await updateSettingModel({ key: SettingKey.KHAU_TRU, value: value?.[SettingKey.KHAU_TRU], noNotif: true });
			// await updateSettingModel({
			// 	key: SettingKey.NGAY_QUYET_TOAN,
			// 	value: value?.[SettingKey.NGAY_QUYET_TOAN],
			// 	noNotif: true,
			// });
		} catch (e) {
			console.log(e);
		}
	};

	useEffect(() => {
		getData();
	}, []);

	const onChange = (val: any) => {};

	return (
		<>
			<Card title={intl.formatMessage({ id: 'bangluong.cauhinh.title' })}>
				<Spin spinning={loading}>
					<Collapse defaultActiveKey={['1']} onChange={onChange}>
						<Panel header={intl.formatMessage({ id: 'bangluong.cauhinh.thongtinluong' })} key='1'>
							<Form onFinish={onFinish} layout={'vertical'} form={form}>
								<Row gutter={[12, 12]}>
									<Col span={24} md={6}>
										<Form.Item name={SettingKey.LUONG_CO_BAN} label={intl.formatMessage({ id: 'bangluong.field.luongcoban' })} rules={[...rules.required]}>
											<InputNumber
												formatter={inputFormat}
												parser={inputParse}
												style={{ width: '100%' }}
												min={0}
												placeholder={intl.formatMessage({ id: 'bangluong.placeholder.nhapluongcoban' })}
											/>
										</Form.Item>
									</Col>
									<Col span={24} md={6}>
										<Form.Item name={SettingKey.LUONG_CO_BAN_2} label={intl.formatMessage({ id: 'bangluong.field.luongcoban2' })} rules={[...rules.required]}>
											<InputNumber
												formatter={inputFormat}
												parser={inputParse}
												style={{ width: '100%' }}
												min={0}
												placeholder={intl.formatMessage({ id: 'bangluong.placeholder.nhapluongcoban' })}
											/>
										</Form.Item>
									</Col>
									<Col span={24} md={6}>
										<Form.Item name={SettingKey.KHAU_TRU} label={intl.formatMessage({ id: 'bangluong.field.khautruphantram' })} rules={[...rules.required]}>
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
									<Col span={24} md={6}>
										<Form.Item name={SettingKey.NGAY_QUYET_TOAN} label={intl.formatMessage({ id: 'bangluong.field.ngayquyettoan' })} rules={[...rules.required]}>
											<InputNumber
												// formatter={inputFormat}
												// parser={inputParse}
												style={{ width: '100%' }}
												max={29}
												min={0}
												placeholder={intl.formatMessage({ id: 'bangluong.placeholder.nhapngayquyettoan' })}
											/>
										</Form.Item>
									</Col>
									<Col span={24} md={6}>
										<Form.Item
											name={SettingKey.PHU_CAP_KHAC}
											label={intl.formatMessage({ id: 'bangluong.field.chenhlech' })}
											rules={[...rules.required]}
										>
											<InputNumber
												formatter={inputFormat}
												parser={inputParse}
												style={{ width: '100%' }}
												min={0}
												placeholder={intl.formatMessage({ id: 'bangluong.placeholder.nhapchenhlech' })}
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
						</Panel>

						<Panel header={intl.formatMessage({ id: 'bangluong.cauhinh.phucapantrua' })} key='2'>
							<CauHinhPhuCap />
						</Panel>
						<Panel header={intl.formatMessage({ id: 'bangluong.cauhinh.cauhinquytrinh' })} key='3'>
							<CauHinhQuyTrinh />
						</Panel>
						<Panel header={intl.formatMessage({ id: 'bangluong.cauhinh.nguoiky' })} key='4'>
							<NguoiKy />
						</Panel>
					</Collapse>
				</Spin>
			</Card>
		</>
	);
};
export default CauHinh;
