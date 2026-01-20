import { SelectHeSoHieuQua } from '@/pages/ToChucNhanSu/HeSoDanhGiaKQCongViec/Select';
import rules from '@/utils/rules';
import { inputFormat, inputFormatLamTron } from '@/utils/utils';
import { InfoCircleOutlined } from '@ant-design/icons';
import { Button, Card, Col, Form, FormInstance, Input, InputNumber, Row } from 'antd';
import { useEffect } from 'react';
import { useIntl } from 'umi';

interface IProps {
	formProps: FormInstance;
	setVisibleForm: (val: boolean) => void;
	edit: boolean;
	isView: boolean;
	record: any;
	fieldName?: string;
}
const FormDanhSachLuongTangThem = (props: IProps) => {
	const intl = useIntl();
	const { isView, edit, setVisibleForm, formProps, record, fieldName } = props;
	const [form] = Form.useForm();

	const heSoDanhGia = Form.useWatch('heSoDanhGia', form);
	const tyLe = Form.useWatch('tyLe', form);
	const mucChi = Form.useWatch('mucChi', form);
	const soThangDuocHuong = Form.useWatch('soThangDuocHuong', form);

	const tongHeSo = record?.phuCap?.reduce(
		(accumulator: any, currentValue: { heSo: any }) => accumulator + currentValue?.heSo,
		0,
	);

	const onFinish = async (values: any) => {
		try {
			const data = formProps.getFieldValue(fieldName ?? 'thongTinPhuCapTangThem') ?? [];
			const payload = {
				...values,
				// id: nanoid(),
			};

			if (edit) {
				data?.forEach((val: { thang: any }, index: any) => {
					if (val?.thang === record?.thang) {
						data?.splice(index, 1, { ...record, ...payload });
					}
				});
			} else {
				// data?.push({ ...payload });
			}

			formProps.setFieldsValue({
				[fieldName ?? 'thongTinPhuCapTangThem']: data,
			});

			setVisibleForm(false);
		} catch (e) {
			console.log(e);
		}
	};

	useEffect(() => {
		if (record) {
			form.setFieldsValue({ ...record });
		}
	}, [edit, record]);

	useEffect(() => {
		form.setFieldsValue({
			thanhTien: Math.round(mucChi * (tongHeSo + heSoDanhGia) * soThangDuocHuong * (tyLe / 100)),
		});
	}, [heSoDanhGia, tyLe, tongHeSo]);

	return (
		<Card
			title={
				isView
					? intl.formatMessage({ id: 'thongtinchi.bangluong.xemchitiet' })
					: intl.formatMessage({ id: 'global.button.chinhsua' })
			}
		>
			<Form onFinish={onFinish} layout={'vertical'} form={form}>
				<Row gutter={[12, 0]}>
					<Col span={12}>
						<Form.Item name={'thang'} label={intl.formatMessage({ id: 'thongtinchi.bangluong.thang' })}>
							<Input disabled placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.thang' })} />
						</Form.Item>
					</Col>
					<Col span={12}>
						{/*<Form.Item name={'heSoDanhGia'} label={'Hệ số đánh giá kết quả làm việc'} rules={[...rules.required]}>*/}
						{/*	<InputNumber disabled={isView} style={{ width: '100%' }} placeholder={'Hệ số'} min={0} />*/}
						{/*</Form.Item>*/}
						<Form.Item name={'tenHeSoDanhGia'} hidden />
						<Form.Item name={'heSoDanhGia'} hidden />
						<Form.Item
							name={'heSoDanhGiaId'}
							label={intl.formatMessage({ id: 'thongtinchi.bangluong.hesodanhgiakketquacongviec' })}
							rules={[...rules.required]}
						>
							<SelectHeSoHieuQua
								disabled={isView}
								onChange={(value, option) => {
									const rawData: HeSoDanhGiaHieuQuaCongViec.IRecord =
										option?.rawData as HeSoDanhGiaHieuQuaCongViec.IRecord;
									if (rawData) {
										form.setFieldsValue({
											tenHeSoDanhGia: rawData?.ten,
											heSoDanhGia: rawData?.heSo,
										});
									}
								}}
							/>
						</Form.Item>
					</Col>
					{record?.phuCap?.map((val: any) => {
						return (
							<Col span={12}>
								<Form.Item label={val?.loaiPhuCapTangThem?.ten}>
									<InputNumber
										disabled
										value={val?.heSo}
										style={{ width: '100%' }}
										placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.siso' })}
									/>
								</Form.Item>
							</Col>
						);
					})}

					{/*<Col span={12}>*/}
					{/*	<Form.Item name={'gioTinh'} label={'Hệ số ngạch bậc'}>*/}
					{/*		<InputNumber style={{ width: '100%' }} placeholder={'Giờ tính'} />*/}
					{/*	</Form.Item>*/}
					{/*</Col>*/}
					{/*<Col span={12}>*/}
					{/*	<Form.Item name={'gioQuyDoi'} label={'Hệ số học hàm học vị'}>*/}
					{/*		<InputNumber style={{ width: '100%' }} placeholder={'Giờ quy đổi'} />*/}
					{/*	</Form.Item>*/}
					{/*</Col>*/}
					<Col span={12}>
						<Form.Item name={'tyLe'} label={intl.formatMessage({ id: 'thongtinchi.bangluong.tylehuong' })}>
							<InputNumber
								disabled
								style={{ width: '100%' }}
								placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.tylehuong' })}
							/>
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item name={'mucChi'} label={intl.formatMessage({ id: 'thongtinchi.bangluong.mucchi' })}>
							<InputNumber
								disabled
								formatter={inputFormat}
								style={{ width: '100%' }}
								placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.mucchi' })}
							/>
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item
							name={'soThangDuocHuong'}
							label={intl.formatMessage({ id: 'thongtinchi.bangluong.sothanghuong' })}
						>
							<InputNumber
								disabled
								formatter={inputFormatLamTron}
								style={{ width: '100%' }}
								placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.sotien' })}
							/>
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item
							name={'thanhTien'}
							label={intl.formatMessage({ id: 'thongtinchi.bangluong.sotien' })}
							tooltip={{
								title: <div>{intl.formatMessage({ id: 'thongtinchi.bangluong.congthucluongtangthem' })}</div>,
								icon: <InfoCircleOutlined />,
							}}
						>
							<InputNumber
								disabled
								formatter={inputFormat}
								style={{ width: '100%' }}
								placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.sotien' })}
							/>
						</Form.Item>
					</Col>

					<Col span={24}>
						<Form.Item name={'ghiChu'} label={intl.formatMessage({ id: 'thongtinchi.bangluong.ghichu' })}>
							<Input.TextArea
								disabled={isView}
								rows={3}
								placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.ghichu' })}
							/>
						</Form.Item>
					</Col>
				</Row>
				<Form.Item style={{ textAlign: 'center', marginTop: 24 }}>
					{!isView && (
						<Button style={{ marginRight: 8 }} htmlType='submit' type='primary'>
							{!edit
								? intl.formatMessage({ id: 'global.button.themmoi' })
								: intl.formatMessage({ id: 'global.button.luulai' })}
						</Button>
					)}
					<Button
						onClick={() => {
							setVisibleForm(false);
							form.resetFields();
						}}
					>
						{intl.formatMessage({ id: 'global.button.dong' })}
					</Button>
				</Form.Item>
			</Form>
		</Card>
	);
};
export default FormDanhSachLuongTangThem;
