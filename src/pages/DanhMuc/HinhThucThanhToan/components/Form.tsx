import FormItemUrlOrUpload from '@/components/Upload/FormItemUrlOrUpload';
import { BankNameV2, SupportBankTypeMap } from '@/services/base/constant';
import { ELoaiHinhThucThanhToan } from '@/services/DanhMuc/HinhThucThanhToan/constant';
import { buildUpLoadFile } from '@/services/uploadFile';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Divider, Form, Input, Row, Select, Space, Switch } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const FormHinhThucThanhToan = (props: { title?: string; [key: string]: any }) => {
    const intl = useIntl();
	const [form] = Form.useForm();
	const { record, setVisibleForm, edit, postModel, putModel, formSubmiting, visibleForm, setFormSubmiting } =
		useModel('danhmuc.hinhthucthanhtoan');
	const { bankList, getBankListModel } = useModel('vietqr.api');
	const { title } = props;
	const loaiKenhThanhToan: ELoaiHinhThucThanhToan = Form.useWatch('loaiKenhThanhToan', form);

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form, { loaiKenhThanhToan: ELoaiHinhThucThanhToan.DONG, isMacDinh: false });
		else if (record?._id) form.setFieldsValue(record);
	}, [record?._id, visibleForm]);

	useEffect(() => {
		getBankListModel();
	}, []);

	const currentBankBin: string = Form.useWatch('maNganHangVNPay', form);
	const currentBank = bankList.find((item) => item.bin === currentBankBin);
	const kyHieuBank = SupportBankTypeMap[currentBank?.code!];

	const onFinish = async (values: any) => {
		console.log('???', values);
		if (!!values.linkQR && typeof values.linkQR !== 'string') {
			setFormSubmiting(true);
			await buildUpLoadFile(values, 'linkQR')
				.then((linkQR) => (values.linkQR = linkQR))
				.catch(() => (values.linkQR = null))
				.finally(() => setFormSubmiting(false));
		}

		if (!!values.huongDanThanhToan && typeof values.huongDanThanhToan !== 'string') {
			setFormSubmiting(true);
			await buildUpLoadFile(values, 'huongDanThanhToan')
				.then((huongDanThanhToan) => (values.huongDanThanhToan = huongDanThanhToan))
				.catch(() => (values.huongDanThanhToan = null))
				.finally(() => setFormSubmiting(false));
		}

		if (edit) {
			putModel(record?._id ?? '', values)
				.then()
				.catch((er) => console.log(er));
		} else
			postModel(values)
				.then()
				.catch((er) => console.log(er));
	};

	const onChangeBank = (bin: string) => {
		const bank = bankList.find((item) => item.bin === bin);
		form.setFieldsValue({
			maNganHang: bank?.shortName,
			kyHieuBank: SupportBankTypeMap[bank?.code!],
		});
	};

	return (
		<Card title={`${edit ? intl.formatMessage({ id: 'global.button.chinhsua' }) : intl.formatMessage({ id: 'global.button.themmoi' })} ${title?.toLowerCase()}`}>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24}>
						<Form.Item name='maNganHang' hidden />
						<Form.Item name='kyHieuBank' hidden />
						<Form.Item name='maNganHangVNPay' label={intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.form.nganhang' })} rules={[...rules.required]}>
							{/* <Input placeholder='Nhập mã ngân hàng' /> */}
							<Select
								placeholder={intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.form.chonnganhang' })}
								onChange={onChangeBank}
								options={bankList.map((item) => ({
									value: item.bin,
									label: (
										<Space>
											<img
												height={24}
												width={64}
												style={{ objectFit: 'contain' }}
												src={item.logo}
												alt={item.shortName}
											/>
											<span>
												{item.shortName} - {item.name}
											</span>
										</Space>
									),
								}))}
							/>
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item
							name='tenNganHang'
							label={intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.form.tentaikhoanthuhuong' })}
							rules={[...rules.required, ...rules.text, ...rules.length(512)]}
						>
							<Input placeholder={intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.form.nhaptentaikhoan' })} />
						</Form.Item>
					</Col>

					<Col span={24} md={12}>
						<Form.Item
							name='loaiKenhThanhToan'
							label={intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.form.qrthanhtoan' })}
							rules={[...rules.required]}
							tooltip={intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.form.qr_tooltip' })}
						>
							<Select
								placeholder={intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.form.chonhinhthucqr' })}
								options={Object.values(ELoaiHinhThucThanhToan).map((i) => ({ key: i, value: i, label: i }))}
							></Select>
						</Form.Item>
					</Col>

					{loaiKenhThanhToan === ELoaiHinhThucThanhToan.CO_DINH && (
						<>
							<Col span={24} md={12}>
								<Form.Item
									name='soTaiKhoanThanhToanCoDinh'
									label={intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.form.stkcodinh' })}
									rules={[...rules.required, ...rules.length(15), ...rules.text]}
								>
									<Input placeholder={intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.form.nhapstk' })} />
								</Form.Item>
							</Col>
							{/* <Col span={24} md={12}>
								<FormItemUrlOrUpload form={form} field='linkQR' label='Mã QR thanh toán cố định' isRequired />
							</Col> */}
						</>
					)}
					<Col span={24} md={12}>
						<FormItemUrlOrUpload form={form} accept='.pdf' field='huongDanThanhToan' label={intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.form.huongdanthanhtoan' })} />
					</Col>
					<Col span={24} md={12}>
						<Form.Item name='isMacDinh' label={intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.form.ismacdinh' })} valuePropName='checked'>
							<Switch />
						</Form.Item>
					</Col>
					<Divider>{intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.form.cauhinhkythuat' })}</Divider>
					<Col span={24} md={12}>
						<Form.Item
							name='code'
							label={intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.form.makenhthanhtoan' })}
							tooltip={intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.form.makenh_tooltip' })}
							rules={[...rules.required, ...rules.text, ...rules.length(32)]}
						>
							<Input placeholder={intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.form.nhapmakenh' })} />
						</Form.Item>
					</Col>
					{loaiKenhThanhToan === ELoaiHinhThucThanhToan.DONG && (
						<Col span={24} md={12}>
							<Form.Item
								name='tienToSTK'
								label={intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.form.matientostk' })}
								rules={[...rules.length(15), ...rules.text]}
								tooltip={intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.form.matiento_tooltip' })}
							>
								<Input placeholder={intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.form.nhaptientostk' })} />
							</Form.Item>
						</Col>
					)}
					{kyHieuBank === BankNameV2.BIDV && (
						<>
							<Col span={24} md={12}>
								<Form.Item
									name='serviceProfileBidv'
									label={intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.form.bidv_service_profile' })}
									rules={[...rules.required, ...rules.text]}
								>
									<Input placeholder={intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.form.nhap_bidv_service_profile' })} />
								</Form.Item>
							</Col>
						</>
					)}
					{/* TODO: bổ sung các cấu hình còn thiếu */}
				</Row>

				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{!edit ? intl.formatMessage({ id: 'global.button.themmoi' }) : intl.formatMessage({ id: 'global.button.luulai' })}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
				</div>
			</Form>
		</Card>
	);
};

export default FormHinhThucThanhToan;
