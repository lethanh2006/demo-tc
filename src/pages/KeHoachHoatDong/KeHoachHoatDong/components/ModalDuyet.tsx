import { ETrangThaiKeHoachHoatDong } from '@/services/KeHoachNam/constants';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { ExclamationCircleFilled } from '@ant-design/icons';
import { Button, Col, Form, Input, Modal, Row } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';
import YKienNoiBoDuToanPage from '../DuToanKinhPhi/YKienNoiBoDuToan';

const ConfirmDuyetKeHoachHoatDong = (props: {
	onOk: () => void;
	visibleForm: boolean;
	setVisibleForm: (val: boolean) => void;
	trangThai?: ETrangThaiKeHoachHoatDong;
}) => {
	const { onOk, visibleForm, setVisibleForm, trangThai } = props;
	const [form] = Form.useForm();
	const { record, formSubmiting, duyetKeHoachHoatDongModel } = useModel('kehoachnam.kehoachhoatdong');

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
	}, [visibleForm]);

	const onFinish = async (value: any) => {
		await duyetKeHoachHoatDongModel(record?._id ?? '', {
			...value,
			phongTaiChinhDuyet: trangThai,
		})
			.then(() => {
				setVisibleForm(false);
				if (onOk) onOk();
			})
			.catch((er) => console.log(er));
	};

	return (
		<Modal
			visible={visibleForm}
			onCancel={() => setVisibleForm(false)}
			title={`Xác nhận ${
				trangThai === ETrangThaiKeHoachHoatDong.YEU_CAU_DON_VI_CHINH_SUA ? 'yêu cầu chỉnh sửa' : 'duyệt'
			} dự toán`}
			footer={null}
			width={700}
			destroyOnClose
		>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]}>
					<Col xs={24} md={24}>
						<div
							style={{
								display: 'flex',
								flexDirection: 'column',
								gap: 8,
								alignItems: 'center',
								marginBottom: 24,
							}}
						>
							<div style={{ color: 'orange', fontSize: 48 }}>
								<ExclamationCircleFilled />
							</div>
							<div>
								Bạn có chắc chắn{' '}
								{trangThai === ETrangThaiKeHoachHoatDong.YEU_CAU_DON_VI_CHINH_SUA
									? 'gửi yêu cầu chỉnh sửa'
									: 'muốn duyệt'}{' '}
								dự toán ?
							</div>
						</div>
					</Col>
					{trangThai === ETrangThaiKeHoachHoatDong.YEU_CAU_DON_VI_CHINH_SUA ? (
						<>
							<Col xs={24} md={24}>
								<Form.Item name='noiDungGopY' label='Ý kiến' rules={[...rules.required]}>
									<Input.TextArea rows={3} placeholder='Nhập ý kiến' />
								</Form.Item>
							</Col>
							<Col xs={24} md={24}>
								<YKienNoiBoDuToanPage isYeuCauChinhSua />
							</Col>
						</>
					) : null}
				</Row>

				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						Xác nhận
					</Button>
					<Button onClick={() => setVisibleForm(false)}>Hủy</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default ConfirmDuyetKeHoachHoatDong;
