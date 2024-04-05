import TinyEditor from '@/components/TinyEditor';
import FormItemUrlOrUpload from '@/components/Upload/FormItemUrlOrUpload';
import { ArrowLeftOutlined, ArrowRightOutlined } from '@ant-design/icons';
import { Button, Checkbox, Col, Form, Input, Row, Steps } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import FormItemYeuCauKeHoachNam from '../../KeHoachNam/YeuCauKeHoachNam/FormItemYeuCau';
import FormItemDuToanKinhPhi from '../DuToanKinhPhi/FormItemDuToanKinhPhi';
import FormItemToChucCongViec from '../ToChucCongViec/FormItemCongViec';

const FormKeHoachHoatDong = (props: any) => {
	const [form] = Form.useForm();
	const { getData } = props;
	const { record, isView, edit, setVisibleForm } = useModel('kehoachnam.kehoachhoatdong');
	const { record: recDotKeHoachNam } = useModel('kehoachnam.dotkehoachnam');
	const [currentStep, setCurrentStep] = useState(0);

	const onChangeStep = (step: number) => {
		setCurrentStep(step);
	};

	const onFinish = async (values: any) => {};

	return (
		<>
			<Steps
				current={currentStep}
				style={{ marginBottom: 18, paddingTop: 0 }}
				onChange={onChangeStep}
				type='navigation'
			>
				<Steps.Step title='Thông tin kế hoạch chuyên môn' />
				<Steps.Step title='Chi tiết kế hoạch' />
				{record?.keHoachNam?.maNguonKinhPhi?.length ? <Steps.Step title='Dự toán kinh phí' /> : null}
			</Steps>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row hidden={currentStep === 1 || currentStep === 2} gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24} md={12}>
						<Form.Item label='Đợt kế hoạch năm'>
							<Input value={recDotKeHoachNam?.ten} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Tên hoạt động theo Kế hoạch năm'>
							<Input value={record?.keHoachNam?.noiDung} disabled />
							<small style={{ color: 'red' }}>
								<i>(Lưu ý: Khi KHHĐ phát sinh mới nhập chữ)</i>
							</small>
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Mã hoạt động'>
							<Input value={record?.keHoachNam?.maHoatDong} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Lĩnh vực chung'>
							<Input value={record?.keHoachNam?.linhVucChung?.ten} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Lĩnh vực chi tiết'>
							<Input value={record?.keHoachNam?.linhVucChiTiet?.ten} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={6}>
						<Form.Item label='Bắt đầu'>
							<Input value={record?.keHoachNam?.tuThang} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={6}>
						<Form.Item label='Kết thúc'>
							<Input value={record?.keHoachNam?.denThang} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Đơn vị đầu mối'>
							<Input value={record?.keHoachNam?.donViDauMoi?.tenDonVi} disabled />
						</Form.Item>
					</Col>

					<Col span={24}>
						<Form.Item label='Đơn vị phối hợp'>
							<Input value={record?.keHoachNam?.donViPhoiHop?.map((item) => item?.tenDonVi).join(', ')} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Đơn vị khác'>
							<Input value={record?.keHoachNam?.donViPhoiHopKhac} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Nguồn kinh phí'>
							<Input value={record?.keHoachNam?.nguonKinhPhi?.map((item) => item?.ten)} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<FormItemUrlOrUpload disabled={isView} form={form} initValue={record?.keHoachNam?.url} />
					</Col>
					<Col span={24} md={12}>
						<Form.Item valuePropName='checked'>
							<Checkbox value={record?.keHoachNam?.phongKeToanDuyet} disabled={isView}>
								Phòng kế toán duyệt
							</Checkbox>
						</Form.Item>
					</Col>

					<Col xs={24} md={24}>
						<Form.Item>
							<FormItemYeuCauKeHoachNam disabled={isView} getData={() => {}} />
						</Form.Item>
					</Col>
				</Row>

				<Row hidden={currentStep === 0 || currentStep === 2} gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24} md={12}>
						<Form.Item label='Số kế hoạch'>
							<Input value={record?.soKeHoachHoatDong} disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Tên hoạt động thực tế'>
							<Input value={record?.ten} disabled />
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item label='Mục đích yêu cầu'>
							<TinyEditor value={record?.mucTieuYeuCau} disabled height={300} hideMenubar miniToolbar />
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item label='Thời gian, địa điểm, thành phần'>
							<TinyEditor value={record?.thoiGianDiaDiemThanhPhan} disabled height={300} hideMenubar miniToolbar />
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item label='Phân công nghiệm vụ'>
							<TinyEditor value={record?.phanCongNhiemVu} disabled height={300} hideMenubar miniToolbar />
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item label=' '>
							<FormItemToChucCongViec disabled={isView || edit} getData={getData} />
						</Form.Item>
					</Col>
					{/* <Col span={24}>
						<Form.Item label='Thành phần'>
							<TinyEditor disabled value={record?.thanhPhan} height={300} hideMenubar miniToolbar />
						</Form.Item>
					</Col> */}
				</Row>

				<Form.Item hidden={currentStep === 0 || currentStep === 1}>
					<FormItemDuToanKinhPhi disabled={isView} getData={getData} />
				</Form.Item>

				<Row gutter={12} style={{ marginTop: 18 }}>
					<Col span={12} style={{ textAlign: 'right' }}>
						{currentStep > 0 ? (
							<Button icon={<ArrowLeftOutlined />} onClick={() => setCurrentStep((step) => step - 1)}>
								Quay lại
							</Button>
						) : (
							<Button onClick={() => setVisibleForm(false)}>Hủy</Button>
						)}
					</Col>
					<Col span={12} style={{ textAlign: 'left' }}>
						{(record?.keHoachNam?.maNguonKinhPhi?.length && currentStep < 2) ||
						(!record?.keHoachNam?.maNguonKinhPhi?.length && currentStep < 1) ? (
							<Button icon={<ArrowRightOutlined />} onClick={() => setCurrentStep((step) => step + 1)} type='primary'>
								Tiếp theo
							</Button>
						) : (
							<>
								<Button style={{ marginRight: 12 }} onClick={() => setVisibleForm(false)}>
									Hủy
								</Button>
								{/* {!isView ? (
									<Button loading={formSubmiting} htmlType='submit' type='primary' style={{ marginRight: 12 }}>
										{!edit ? 'Thêm mới' : 'Lưu lại'}
									</Button>
								) : null} */}
							</>
						)}
					</Col>
				</Row>
			</Form>
		</>
	);
};

export default FormKeHoachHoatDong;
