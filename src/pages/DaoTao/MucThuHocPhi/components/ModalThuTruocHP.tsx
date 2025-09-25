import MyDatePicker from '@/components/MyDatePicker';
import SelectUuDai from '@/pages/DanhMuc/UuDaiThanhToan/components/Select';
import SelectKhoanThu from '@/pages/TaiChinh/Thu/KhoanThu/components/Select';
import { unitPrefix } from '@/services/base/constant';
import dayjs from '@/utils/dayjs';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { QuestionCircleOutlined } from '@ant-design/icons';
import { Button, Col, Form, Input, InputNumber, Modal, Row, Tooltip } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const ModalCauHinhThuTruocHP = (props: { visibleForm: boolean; setVisibleForm: (val: boolean) => void }) => {
	const [form] = Form.useForm();
	const { formSubmiting, record, putModel, postModel } = useModel('thu.dotthutruochocphi');
	const { record: recNamHoc } = useModel('daotao.namhoc');
	const { visibleForm, setVisibleForm } = props;
	const thoiGianBatDau: Date = Form.useWatch('thoiGianBatDau', form);
	const maKhoanThu: string = Form.useWatch('maKhoanThu', form);

	useEffect(() => {
		if (!visibleForm) {
			resetFieldsForm(form);
		} else if (record?._id) form.setFieldsValue(record);
	}, [record?._id, visibleForm]);

	const onFinish = async (values: DotThuTruocHocPhi.IRecord) => {
		if (!recNamHoc?._id) return;

		if (record?._id) {
			putModel(record?._id ?? '', values)
				.then(() => setVisibleForm(false))
				.catch((er) => console.log(er));
		} else {
			postModel({ ...values, maNamHoc: recNamHoc?.ma, tenNamHoc: recNamHoc?.ten })
				.then(() => setVisibleForm(false))
				.catch((er) => console.log(er));
		}
	};

	return (
		<Modal
			open={visibleForm}
			onCancel={() => setVisibleForm(false)}
			title='Cấu hình ưu đãi nộp trước học phí'
			footer={null}
			width={600}
		>
			<div style={{ marginBottom: 18 }}>
				Sinh viên nộp học phí 1 lần cho cả năm học, tương đương với học phí cho số tín chỉ nhất định sẽ được{' '}
				{unitPrefix} miễn giảm học phí trên tổng số tiền nộp
			</div>

			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24}>
						<Form.Item label='Năm học'>
							<Input value={recNamHoc?.ten} disabled />
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item name='maKhoanThu' label='Loại khoản thu' rules={[...rules.required]}>
							<SelectKhoanThu
								selectMa
								onChange={() => {
									form.resetFields(['uuDaiId']);
								}}
							/>
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item name='uuDaiId' label='Ưu đãi sử dụng' rules={[...rules.required]}>
							<SelectUuDai condition={{ maKhoanThuApDung: maKhoanThu, maNamHoc: recNamHoc?.ma }} />
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item
							name='soLanToiDaApDung'
							label='Số lần áp dụng ưu đãi'
							tooltip='Tương ứng với số Đợt thu áp dụng ưu đãi. Giới hạn áp dụng trong phạm vi năm học hiện tại'
							rules={[...rules.required, ...rules.number(undefined, 1)]}
						>
							<InputNumber min={1} step={1} style={{ width: '100%' }} placeholder='Nhập số lần áp dụng ưu đãi' />
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item
							tooltip='Số tín chỉ sinh viên phải nộp trước để được nhận ưu đãi. Số tiền sinh viên phải nộp dựa trên số tín chỉ nộp trước và định mức tín chỉ theo ngành'
							name='soTinChiNhanUuDai'
							label='Số tín chỉ'
							rules={[...rules.required, ...rules.number(undefined, 1)]}
						>
							<InputNumber style={{ width: '100%' }} placeholder='Nhập số tín chỉ' />
						</Form.Item>
					</Col>

					<Col span={24}>
						<div className='fw500'>
							Thời gian nộp trước để được nhận ưu đãi{' '}
							<Tooltip title='Sinh viên chỉ nhận được ưu đãi nếu nộp trước học phí trong khoảng thời gian này'>
								<QuestionCircleOutlined />
							</Tooltip>
						</div>
					</Col>

					<Col span={24} md={12}>
						<Form.Item name='thoiGianBatDau' label='Thời gian bắt đầu' rules={[...rules.required]}>
							<MyDatePicker format='HH:mm DD/MM/YYYY' showTime={{ showHour: true, showMinute: true }} />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item
							name='thoiGianKetThuc'
							label='Thời gian kết thúc'
							rules={[...rules.required, ...rules.sauThoiDiem(thoiGianBatDau, 'Thời gian bắt đầu')]}
						>
							<MyDatePicker
								format='HH:mm DD/MM/YYYY'
								showTime={{ showHour: true, showMinute: true }}
								disabledDate={(val) => dayjs(val).isBefore(thoiGianBatDau)}
							/>
						</Form.Item>
					</Col>
				</Row>
				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{!record?._id ? 'Thêm mới' : 'Lưu lại'}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>Hủy</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default ModalCauHinhThuTruocHP;
