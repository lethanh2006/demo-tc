import FormItemUrlOrUpload from '@/components/Upload/FormItemUrlOrUpload';
import { Button, Card, Checkbox, Col, Form, Input, Row } from 'antd';
import { useModel } from 'umi';
import FormItemYeuCauKeHoachNam from '../YeuCauKeHoachNam/FormItemYeuCau';

const FormKeHoachNam = (props: any) => {
	const { title } = props;
	const [form] = Form.useForm();
	const { record, setVisibleForm, edit, formSubmiting, isView } = useModel('kehoachnam.kehoachnam');

	const onFinish = async (values: any) => {};

	return (
		<Card title={`${edit ? 'Chỉnh sửa' : isView ? 'Chi tiết' : 'Thêm mới'} ${title?.toLowerCase()}`}>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24} md={12}>
						<Form.Item label='Tên hoạt động theo Kế hoạch năm'>
							<Input value={record?.noiDung} disabled />
							<small style={{ color: 'red' }}>
								<i>(Lưu ý: Khi KHHĐ phát sinh mới nhập chữ)</i>
							</small>
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Mã hoạt động'>
							<Input value={record?.maHoatDong} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Lĩnh vực chung'>
							<Input value={record?.linhVucChung?.ten} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Lĩnh vực chi tiết'>
							<Input value={record?.linhVucChiTiet?.ten} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={6}>
						<Form.Item label='Bắt đầu'>
							<Input value={record?.tuThang} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={6}>
						<Form.Item label='Kết thúc'>
							<Input value={record?.denThang} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Đơn vị đầu mối'>
							<Input value={record?.donViDauMoi?.tenDonVi} disabled />
						</Form.Item>
					</Col>

					<Col span={24}>
						<Form.Item label='Đơn vị phối hợp'>
							<Input value={record?.donViPhoiHop?.map((item) => item?.tenDonVi).join(', ')} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Đơn vị khác'>
							<Input value={record?.donViPhoiHopKhac} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Nguồn kinh phí'>
							<Input value={record?.nguonKinhPhi?.map((item) => item?.ten)} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<FormItemUrlOrUpload disabled={isView} form={form} initValue={record?.url} />
					</Col>
					<Col span={24} md={12}>
						<Form.Item valuePropName='checked'>
							<Checkbox value={record?.phongKeToanDuyet} disabled={isView}>
								Phòng kế toán duyệt
							</Checkbox>
						</Form.Item>
					</Col>

					<Col xs={24} md={24}>
						<FormItemYeuCauKeHoachNam disabled={true} />
					</Col>
				</Row>

				<div className='form-footer'>
					{!isView ? (
						<Button loading={formSubmiting} htmlType='submit' type='primary'>
							{!edit ? 'Thêm mới' : 'Lưu lại'}
						</Button>
					) : null}

					<Button onClick={() => setVisibleForm(false)}>Hủy</Button>
				</div>
			</Form>
		</Card>
	);
};

export default FormKeHoachNam;
