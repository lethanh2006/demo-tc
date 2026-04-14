import CauHinhPhuCap from '@/pages/DanhMuc/BangLuong/CauHinh/CauHinhPhuCap';
import CauHinhQuyTrinh from '@/pages/DanhMuc/BangLuong/CauHinh/CauHinhQuyTrinh';
import NguoiKy from '@/pages/DanhMuc/BangLuong/CauHinh/NguoiKy';
import { ESettingKey } from '@/services/base/constant';
import { ipTaiChinh } from '@/utils/ip';
import rules from '@/utils/rules';
import { inputFormat, inputParse } from '@/utils/utils';
import { Button, Card, Col, Collapse, Form, InputNumber, message, Row, Spin } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';
const { Panel } = Collapse;

const CauHinh = () => {
	const intl = useIntl();
	const { getByKeyModel, settings, loading, updateSettingModel } = useModel('tienich.caidat');

	const [form] = Form.useForm();

	const getData = async () => {
		getByKeyModel(ESettingKey.LUONG_CO_BAN, ipTaiChinh).then(() => {
			form.setFieldsValue({ [ESettingKey.LUONG_CO_BAN]: settings?.LUONG_CO_BAN?.value });
		});
		getByKeyModel(ESettingKey.LUONG_CO_BAN_2, ipTaiChinh).then(() => {
			form.setFieldsValue({ [ESettingKey.LUONG_CO_BAN_2]: settings?.LUONG_CO_BAN_2?.value });
		});
		getByKeyModel(ESettingKey.KHAU_TRU, ipTaiChinh).then(() => {
			form.setFieldsValue({ [ESettingKey.KHAU_TRU]: settings?.KHAU_TRU?.value });
		});
		getByKeyModel(ESettingKey.NGAY_QUYET_TOAN, ipTaiChinh).then(() => {
			form.setFieldsValue({ [ESettingKey.NGAY_QUYET_TOAN]: settings?.NGAY_QUYET_TOAN?.value });
		});
		getByKeyModel(ESettingKey.PHU_CAP_KHAC, ipTaiChinh).then(() => {
			form.setFieldsValue({ [ESettingKey.PHU_CAP_KHAC]: settings?.PHU_CAP_KHAC?.value });
		});
	};

	const onFinish = async (value: any) => {
		try {
			await Promise.all([
				updateSettingModel({ key: ESettingKey.LUONG_CO_BAN, value: value?.[ESettingKey.LUONG_CO_BAN] }).catch((er) =>
					console.log(er),
				),
				updateSettingModel({ key: ESettingKey.LUONG_CO_BAN_2, value: value?.[ESettingKey.LUONG_CO_BAN_2] }).catch(
					(er) => console.log(er),
				),
				updateSettingModel({ key: ESettingKey.KHAU_TRU, value: value?.[ESettingKey.KHAU_TRU] }).catch((er) =>
					console.log(er),
				),
				updateSettingModel({ key: ESettingKey.NGAY_QUYET_TOAN, value: value?.[ESettingKey.NGAY_QUYET_TOAN] }).catch(
					(er) => console.log(er),
				),
				updateSettingModel({ key: ESettingKey.PHU_CAP_KHAC, value: value?.[ESettingKey.PHU_CAP_KHAC] }).catch((er) =>
					console.log(er),
				),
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
										<Form.Item
											name={ESettingKey.LUONG_CO_BAN}
											label={intl.formatMessage({ id: 'bangluong.field.luongcoban' })}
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
									<Col span={24} md={6}>
										<Form.Item
											name={ESettingKey.LUONG_CO_BAN_2}
											label={intl.formatMessage({ id: 'bangluong.field.luongcoban2' })}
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
									<Col span={24} md={6}>
										<Form.Item
											name={ESettingKey.KHAU_TRU}
											label={intl.formatMessage({ id: 'bangluong.field.khautruphantram' })}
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
									<Col span={24} md={6}>
										<Form.Item
											name={ESettingKey.NGAY_QUYET_TOAN}
											label={intl.formatMessage({ id: 'bangluong.field.ngayquyettoan' })}
											rules={[...rules.required]}
										>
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
											name={ESettingKey.PHU_CAP_KHAC}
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
