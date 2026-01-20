import { ETrangThaiKeHoachHoatDong } from '@/services/KeHoachNam/constants';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { ExclamationCircleFilled } from '@ant-design/icons';
import { Button, Col, Form, Input, Modal, Row } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';
import YKienNoiBoDuToanPage from '../DuToanKinhPhi/YKienNoiBoDuToan';

const ConfirmDuyetKeHoachHoatDong = (props: {
	onOk: () => void;
	visibleForm: boolean;
	setVisibleForm: (val: boolean) => void;
	trangThai?: ETrangThaiKeHoachHoatDong;
}) => {
	const intl = useIntl();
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

	const isYeuCauChinhSua = trangThai === ETrangThaiKeHoachHoatDong.YEU_CAU_DON_VI_CHINH_SUA;

	return (
		<Modal
			open={visibleForm}
			onCancel={() => setVisibleForm(false)}
			title={intl.formatMessage({
				id: isYeuCauChinhSua
					? 'thongtinchi.kehoachhoatdong.xacnhanycchinhsuadutoan'
					: 'thongtinchi.kehoachhoatdong.xacnhanduyetdutoan',
			})}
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
								{intl.formatMessage({
									id: isYeuCauChinhSua
										? 'thongtinchi.kehoachhoatdong.confirmycchinhsua'
										: 'thongtinchi.kehoachhoatdong.confirmduyet',
								})}
							</div>
						</div>
					</Col>
					{isYeuCauChinhSua ? (
						<>
							<Col xs={24} md={24}>
								<Form.Item
									name='noiDungGopY'
									label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.ykien' })}
									rules={[...rules.required]}
								>
									<Input.TextArea
										rows={3}
										placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.nhapykien' })}
									/>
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
						{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.xacnhan' })}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>
						{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.huy' })}
					</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default ConfirmDuyetKeHoachHoatDong;
