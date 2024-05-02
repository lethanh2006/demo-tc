import SelectAllNhanSu from '@/pages/ToChucNhanSu/NhanSu/SelectAllNhanSu';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Col, Form, Modal, Row } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const ModalGuiLanhDaoDuyet = (props: {
	onOk: () => void;
	visibleForm: boolean;
	setVisibleForm: (val: boolean) => void;
}) => {
	const { onOk, visibleForm, setVisibleForm } = props;
	const [form] = Form.useForm();
	const { record: recKHHĐ } = useModel('kehoachnam.kehoachhoatdong');
	const { formSubmiting, dieuPhoiLanhLaoDuyetModel } = useModel('kehoachnam.dutoankinhphi');
	const { danhSach: danhSachCanBo } = useModel('tochucnhansu.nhansu');

	const [truongPhoDonVi, setTruongPhoDonVi] = useState<any>();

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
	}, [visibleForm]);

	const onFinish = async (value: any) => {
		await dieuPhoiLanhLaoDuyetModel(
			recKHHĐ?._id ?? '',
			{
				thongTinChuyenVienDuyet: truongPhoDonVi,
			},
			onOk,
		)
			.then(() => {
				setVisibleForm(false);
			})
			.catch((er) => console.log(er));
	};

	return (
		<Modal
			visible={visibleForm}
			onCancel={() => setVisibleForm(false)}
			title='Chọn chuyên viên duyệt dự toán kinh phí kế hoạch hoạt động'
			footer={null}
			destroyOnClose
		>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]}>
					<Col xs={24} md={24}>
						<Form.Item name={['thongTinLanhDaoDuyet', 'canBoSsoId']} label='Chuyên viên' rules={[...rules.required]}>
							<SelectAllNhanSu
								condition={{ maDonViChinh: '08' }}
								onChange={(val) => {
									const data = danhSachCanBo?.find((item) => val?.includes(item?.ssoId));
									const obj = {
										ssoId: data?.ssoId,
										maCanBo: data?.maCanBo,
										hoTen: data?.hoTen,
										thoiGianDuyet: new Date(),
									};
									setTruongPhoDonVi(obj);
								}}
								placeholder='Chọn lãnh đạo'
							/>
						</Form.Item>
					</Col>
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

export default ModalGuiLanhDaoDuyet;
