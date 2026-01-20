import { AutoCompleteCanBo } from '@/pages/ToChucNhanSu/NhanSu/Select';
import { SettingKey } from '@/services/Setting/constants';
import { ThongTinNhanSu } from '@/services/ToChucNhanSu/NhanSu/typings';
import dayjs from '@/utils/dayjs';
import { inputFormat, resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, Input, InputNumber, Row } from 'antd';
import _ from 'lodash';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';
import { TablePhuCapKhoan } from './TablePhuCapKhoan';

const FormThemMoi = (props: { getData?: () => void }) => {
	const intl = useIntl();
	const { getData } = props;
	const { fetchSettingMapModel, settingMap } = useModel('danhmuc.loaibangluong');
	const { edit, isView, setVisibleForm, visibleForm, record, putModel, postModel, formSubmiting } = useModel(
		'tochucnhansu.phucap.phucapkhoan',
	);

	const [form] = Form.useForm();

	const tyLe = Form.useWatch('tyLe', form);
	const dinhMuc = Form.useWatch('dinhMuc', form);

	const getDataDinhMuc = () => {
		fetchSettingMapModel(SettingKey.PHU_CAP_AN_TRUA).then(() => {
			form.setFieldsValue({ dinhMuc: settingMap?.PHU_CAP_AN_TRUA?.value?.dinhMuc });
		});
	};

	const onFinish = _.debounce(async (values: any) => {
		try {
			delete values?.canBo;
			const payload = { ...values };
			if (edit) {
				putModel(record?._id ?? '', { ...payload }, getData);
			} else {
				postModel({ ...payload, nam: dayjs().year(), thang: dayjs().month() + 1 }, getData);
			}
		} catch (e) {
			console.log(e);
		}
	}, 200);

	useEffect(() => {
		if (tyLe && dinhMuc) {
			form.setFieldsValue({ thanhTien: (dinhMuc * tyLe) / 100 });
		}
	}, [tyLe, dinhMuc]);

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record) form.setFieldsValue({ ...record, canBo: record?.maCanBo });
	}, [record, visibleForm]);

	useEffect(() => {
		if (!edit) {
			if (!settingMap?.PHU_CAP_AN_TRUA?.value) getDataDinhMuc();
			else form.setFieldsValue({ dinhMuc: settingMap?.PHU_CAP_AN_TRUA?.value?.dinhMuc });
		}
	}, [edit, isView, visibleForm]);

	return (
		<Card
			title={
				edit
					? intl.formatMessage({ id: 'global.button.chinhsua' })
					: intl.formatMessage({ id: 'global.button.themmoi' })
			}
		>
			<Form id={'FormPCAnTrua'} onFinish={onFinish} layout={'vertical'} form={form}>
				<Row gutter={[12, 0]}>
					<Col sm={24} xl={12}>
						<Form.Item name={'ssoId'} hidden />
						<Form.Item name={'maCanBo'} hidden />
						<Form.Item name={'canBo'} label={intl.formatMessage({ id: 'thongtinchi.bangluong.macanbo' })}>
							<AutoCompleteCanBo
								disabled={isView || edit}
								onChange={(value, option) => {
									const rawData: ThongTinNhanSu.IRecord = option?.rawData as ThongTinNhanSu.IRecord;
									form.setFieldsValue({
										hoTen: rawData?.hoTen,
										ssoId: rawData?.ssoId,
										tenDonVi: rawData?.donViChinh?.ten,
										idDonVi: rawData?.donViChinh?._id,
										maCanBo: rawData?.maCanBo,
									});
								}}
							/>
						</Form.Item>
					</Col>
					<Col sm={24} xl={12}>
						<Form.Item name={'hoTen'} label={intl.formatMessage({ id: 'thongtinchi.bangluong.hoten' })}>
							<Input disabled placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.hoten' })} />
						</Form.Item>
					</Col>
					<Col sm={24} xl={12}>
						<Form.Item name={'idDonVi'} hidden />
						<Form.Item name={'tenDonVi'} label={intl.formatMessage({ id: 'thongtinchi.bangluong.donvi' })}>
							<Input disabled placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.donvi' })} />
						</Form.Item>
					</Col>
					<Col sm={24} xl={12}>
						<Form.Item name={'thanhTien'} label={intl.formatMessage({ id: 'thongtinchi.bangluong.tongtien' })}>
							<InputNumber
								style={{ width: '100%' }}
								formatter={inputFormat}
								disabled
								placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.tongtien' })}
							/>
						</Form.Item>
					</Col>
					<Col span={24} style={{ marginBottom: 12 }}>
						<TablePhuCapKhoan data={record?.phuCap} />
					</Col>
					<Col sm={24} xl={24}>
						<Form.Item name={'ghiChu'} label={intl.formatMessage({ id: 'thongtinchi.bangluong.ghichu' })}>
							<Input.TextArea
								disabled={isView}
								rows={3}
								placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.ghichu' })}
							/>
						</Form.Item>
					</Col>
				</Row>
			</Form>
			<div style={{ textAlign: 'center', marginTop: 24 }}>
				{!isView && (
					<Button
						disabled={formSubmiting}
						form='FormPCAnTrua'
						style={{ marginRight: 8 }}
						htmlType='submit'
						type='primary'
					>
						{!edit
							? intl.formatMessage({ id: 'global.button.themmoi' })
							: intl.formatMessage({ id: 'global.button.luulai' })}
					</Button>
				)}
				<Button
					onClick={() => {
						setVisibleForm(false);
						resetFieldsForm(form);
					}}
				>
					{intl.formatMessage({ id: 'global.button.dong' })}
				</Button>
			</div>
		</Card>
	);
};
export default FormThemMoi;
