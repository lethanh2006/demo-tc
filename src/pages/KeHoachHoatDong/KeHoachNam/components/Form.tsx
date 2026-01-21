import UploadFile from '@/components/Upload/UploadFile';
import { Button, Card, Checkbox, Col, Form, Input, InputNumber, Row } from 'antd';
import { useIntl, useModel } from 'umi';
import FormItemDonViPhoiHop from '../DonViPhoiHop/FormItem';
import FormItemYeuCauKeHoachNam from '../YeuCauKeHoachNam/FormItemYeuCau';

const FormKeHoachNam = (props: any) => {
	const intl = useIntl();
	const { title } = props;
	const { record, setVisibleForm, edit, formSubmiting, isView } = useModel('kehoachnam.kehoachnam');

	return (
		<Card
			title={`${
				edit
					? intl.formatMessage({ id: 'global.button.chinhsua' })
					: isView
						? intl.formatMessage({ id: 'global.button.xemchitiet' })
						: intl.formatMessage({ id: 'global.button.themmoi' })
			} ${title?.toLowerCase()}`}
		>
			<Form layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24} md={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.tenhoatdongkhn' })}>
							<Input
								value={record?.noiDung}
								disabled
								placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.khongcothongtin' })}
							/>
							<small style={{ color: 'red' }}>
								<i>{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.luuyphatsinh' })}</i>
							</small>
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.mahoatdong' })}>
							<Input
								value={record?.maHoatDong}
								disabled
								placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.khongcothongtin' })}
							/>
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.linhvucchung' })}>
							<Input
								value={record?.linhVucChung?.ten}
								disabled
								placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.khongcothongtin' })}
							/>
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.linhvucchitiet' })}>
							<Input
								value={record?.linhVucChiTiet?.ten}
								disabled
								placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.khongcothongtin' })}
							/>
						</Form.Item>
					</Col>
					<Col span={24} md={6}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.thangbatdau' })}>
							<Input
								value={record?.tuThang}
								disabled
								placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.khongcothongtin' })}
							/>
						</Form.Item>
					</Col>
					<Col span={24} md={6}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.thangketthuc' })}>
							<Input
								value={record?.denThang}
								disabled
								placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.khongcothongtin' })}
							/>
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.donvIdauMoi' })}>
							<Input
								value={record?.donViDauMoi?.tenDonVi}
								disabled
								placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.khongcothongtin' })}
							/>
						</Form.Item>
					</Col>

					<Col span={24}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.donviphoihop' })}>
							<FormItemDonViPhoiHop data={record?.donViPhoiHop ?? []} />
						</Form.Item>
					</Col>

					<Col span={24} md={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.donviphoihopkhac' })}>
							<Input
								value={record?.donViPhoiHopKhac}
								disabled
								placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.khongcothongtin' })}
							/>
						</Form.Item>
					</Col>

					<Col span={24} md={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.tepdinhkem' })}>
							<UploadFile value={[record?.url as string]} disabled />
						</Form.Item>
					</Col>

					<Col span={24}>
						<Form.Item>
							<Checkbox checked={record?.yeuCauNguonKinhPhi} disabled>
								{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.yeucaunguonkinhphi' })}
							</Checkbox>
						</Form.Item>
					</Col>

					{record?.yeuCauNguonKinhPhi ? (
						<>
							<Col span={24} md={12}>
								<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.kinhphidukien' })}>
									<InputNumber
										formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
										style={{ width: '100%' }}
										placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.khongcothongtin' })}
										disabled
										addonAfter='VNĐ'
										value={record?.kinhPhiDuKien}
									/>
								</Form.Item>
							</Col>
							<Col span={24} md={12}>
								<Form.Item label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.nguonkinhphi' })}>
									<Input
										value={record?.nguonKinhPhi?.map((item) => item?.ten).join(', ')}
										disabled
										placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.khongcothongtin' })}
									/>
								</Form.Item>
							</Col>
						</>
					) : null}

					<Col xs={24} md={24}>
						<FormItemYeuCauKeHoachNam data={record?.danhSachYeuCau ?? []} />
					</Col>
				</Row>
			</Form>

			<div className='form-footer'>
				{!isView ? (
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{!edit
							? intl.formatMessage({ id: 'global.button.themmoi' })
							: intl.formatMessage({ id: 'global.button.luulai' })}
					</Button>
				) : null}

				<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
			</div>
		</Card>
	);
};

export default FormKeHoachNam;
