import MyDatePicker from '@/components/MyDatePicker';
import SelectUuDai from '@/pages/DanhMuc/UuDaiThanhToan/components/Select';
import SelectKhoanThu from '@/pages/TaiChinh/Thu/KhoanThu/components/Select';
import dayjs from '@/utils/dayjs';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { QuestionCircleOutlined } from '@ant-design/icons';
import { Button, Col, Form, Input, InputNumber, Modal, Row, Tooltip } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

const ModalCauHinhThuTruocHP = (props: { visibleForm: boolean; setVisibleForm: (val: boolean) => void }) => {
	const [form] = Form.useForm();
	const intl = useIntl();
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
			title={intl.formatMessage({ id: 'thongtinthu.dotthutruoc.cauhinh.title' })}
			footer={null}
			width={600}
		>
			<div style={{ marginBottom: 18 }}>
				{intl.formatMessage({ id: 'thongtinthu.dotthutruoc.cauhinh.description' })}
			</div>

			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinthu.mucthu.namhoc' })}>
							<Input value={recNamHoc?.ten} disabled />
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item
							name='maKhoanThu'
							label={intl.formatMessage({ id: 'thongtinthu.mucthu.loaikhoanthu' })}
							rules={[...rules.required]}
						>
							<SelectKhoanThu
								selectMa
								onChange={() => {
									form.resetFields(['uuDaiId']);
								}}
							/>
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item
							name='uuDaiId'
							label={intl.formatMessage({ id: 'thongtinthu.dotthutruoc.uudai' })}
							rules={[...rules.required]}
						>
							<SelectUuDai condition={{ maKhoanThuApDung: maKhoanThu, maNamHoc: recNamHoc?.ma }} />
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item
							name='soLanToiDaApDung'
							label={intl.formatMessage({ id: 'thongtinthu.dotthutruoc.solan' })}
							tooltip={intl.formatMessage({ id: 'thongtinthu.dotthutruoc.solan.tooltip' })}
							rules={[...rules.required, ...rules.number(undefined, 1)]}
						>
							<InputNumber
								min={1}
								step={1}
								style={{ width: '100%' }}
								placeholder={intl.formatMessage({ id: 'thongtinthu.dotthutruoc.solan.placeholder' })}
							/>
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item
							tooltip={intl.formatMessage({ id: 'thongtinthu.dotthutruoc.sotinchi.tooltip' })}
							name='soTinChiNhanUuDai'
							label={intl.formatMessage({ id: 'thongtinthu.mucthu.sotinchi' }, { default: 'Số tín chỉ' })}
							rules={[...rules.required, ...rules.number(undefined, 1)]}
						>
							<InputNumber
								style={{ width: '100%' }}
								placeholder={intl.formatMessage({ id: 'thongtinthu.mucthu.nhapsotinchi' })}
							/>
						</Form.Item>
					</Col>

					<Col span={24}>
						<div className='fw500'>
							{intl.formatMessage({ id: 'thongtinthu.dotthutruoc.thoigian' })}
							<Tooltip title={intl.formatMessage({ id: 'thongtinthu.dotthutruoc.thoigian.tooltip' })}>
								<QuestionCircleOutlined />
							</Tooltip>
						</div>
					</Col>

					<Col span={24} md={12}>
						<Form.Item
							name='thoiGianBatDau'
							label={intl.formatMessage({ id: 'thongtinthu.khoanthu.thoigianbatdau' })}
							rules={[...rules.required]}
						>
							<MyDatePicker format='HH:mm DD/MM/YYYY' showTime={{ showHour: true, showMinute: true }} />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item
							name='thoiGianKetThuc'
							label={intl.formatMessage({ id: 'thongtinthu.khoanthu.thoigianketthuc' })}
							rules={[
								...rules.required,
								...rules.sauThoiDiem(thoiGianBatDau, intl.formatMessage({ id: 'thongtinthu.khoanthu.thoigianbatdau' })),
							]}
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
						{!record?._id
							? intl.formatMessage({ id: 'global.button.themmoi' })
							: intl.formatMessage({ id: 'global.button.luulai' })}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default ModalCauHinhThuTruocHP;
