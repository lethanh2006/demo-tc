import FormItemUrlOrUpload from '@/components/Upload/FormItemUrlOrUpload';
import { BankNameV2, SupportBankTypeMap } from '@/services/base/constant';
import { ELoaiHinhThucThanhToan } from '@/services/DanhMuc/HinhThucThanhToan/constant';
import { buildUpLoadFile } from '@/services/uploadFile';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Divider, Form, Input, Row, Select, Space, Switch } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const FormHinhThucThanhToan = (props: { title?: string; [key: string]: any }) => {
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
	console.log({ kyHieuBank, currentBankBin, SupportBankTypeMap });

	const BankSession = () => <Divider>{currentBank?.shortName}</Divider>;

	const onFinish = async (values: any) => {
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
		<Card title={`${edit ? 'Chỉnh sửa' : 'Thêm mới'} ${title?.toLowerCase()}`}>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24}>
						<Form.Item name='maNganHangVNPay' label='Ngân hàng' rules={[...rules.required]}>
							{/* <Input placeholder='Nhập mã ngân hàng' /> */}
							<Select
								placeholder='Chọn ngân hàng'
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
							></Select>
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item
							name='tenNganHang'
							label='Tên tài khoản thụ hưởng'
							rules={[...rules.required, ...rules.text, ...rules.length(512)]}
						>
							<Input placeholder='Nhập tên tài khoản' />
						</Form.Item>
					</Col>

					<Col span={24} md={12}>
						<Form.Item
							name='loaiKenhThanhToan'
							label='QR thanh toán'
							rules={[...rules.required]}
							tooltip='Nếu loại thanh toán là Động, hệ thống sẽ tự động sinh Số tài khoản và Mã QR thanh toán cho từng giao dịch'
						>
							<Select
								placeholder='Chọn hình thức QR'
								options={Object.values(ELoaiHinhThucThanhToan).map((i) => ({ key: i, value: i, label: i }))}
							></Select>
						</Form.Item>
					</Col>

					{loaiKenhThanhToan === ELoaiHinhThucThanhToan.CO_DINH && (
						<>
							<Col span={24} md={12}>
								<Form.Item
									name='soTaiKhoanThanhToanCoDinh'
									label='Số tài khoản nhận tiền cố định'
									rules={[...rules.required, ...rules.length(15), ...rules.text]}
								>
									<Input placeholder='Nhập số tài khoản' />
								</Form.Item>
							</Col>
							{/* <Col span={24} md={12}>
								<FormItemUrlOrUpload form={form} field='linkQR' label='Mã QR thanh toán cố định' isRequired />
							</Col> */}
						</>
					)}
					<Col span={24} md={12}>
						<FormItemUrlOrUpload form={form} accept='.pdf' field='huongDanThanhToan' label='Hướng dẫn thanh toán' />
					</Col>
					<Col span={24} md={12}>
						<Form.Item name='isMacDinh' label='Hình thức thanh toán mặc định?' valuePropName='checked'>
							<Switch />
						</Form.Item>
					</Col>
					<Divider>Cấu hình kỹ thuật</Divider>
					<Col span={24} md={12}>
						<Form.Item
							name='code'
							label='Mã kênh thanh toán'
							tooltip='Mã định danh cho các kênh thanh toán trong hệ thống'
							rules={[...rules.required, ...rules.text, ...rules.length(32)]}
						>
							<Input placeholder='Nhập mã kênh' />
						</Form.Item>
					</Col>
					{loaiKenhThanhToan === ELoaiHinhThucThanhToan.DONG && (
						<Col span={24} md={12}>
							<Form.Item
								name='tienToSTK'
								label='Mã tiền tố tài khoản'
								rules={[...rules.length(15), ...rules.text]}
								tooltip='Tiền tố tài khoản ngân hàng khi sinh mã QR động'
							>
								<Input placeholder='Nhập tiền tố tài khoản' />
							</Form.Item>
						</Col>
					)}
					{kyHieuBank === BankNameV2.BIDV && (
						<>
							<Col span={24} md={12}>
								<Form.Item
									name='serviceProfileBidv'
									label='BIDV Service profile'
									rules={[...rules.required, ...rules.text]}
								>
									<Input placeholder='Nhập service profile' />
								</Form.Item>
							</Col>
						</>
					)}
					{/* TODO: bổ sung các cấu hình còn thiếu */}
				</Row>

				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{!edit ? 'Thêm mới' : 'Lưu lại'}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>Hủy</Button>
				</div>
			</Form>
		</Card>
	);
};

export default FormHinhThucThanhToan;
