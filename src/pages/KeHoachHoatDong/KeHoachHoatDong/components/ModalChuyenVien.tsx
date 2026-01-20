import SelectAllNhanSu from '@/pages/ToChucNhanSu/NhanSu/SelectAllNhanSu';
import { ETrangThaiDieuPhoiPhongTaiChinh, mapTrangThaiDieuPhoiPhongTaiChinh } from '@/services/KeHoachNam/constants';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Col, Form, Modal, Row, Select } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';

const ModalGuiChuyenVien = (props: { onOk: () => void; isKeHoachNam?: boolean }) => {
	const intl = useIntl();
	const { onOk, isKeHoachNam } = props;
	const [form] = Form.useForm();
	const { record: recKHHĐ, visibleGuiChuyenVien, setVisibleGuiChuyenVien } = useModel('kehoachnam.kehoachhoatdong');
	const { record: recKHN, putModel } = useModel('kehoachnam.kehoachnam');
	const { formSubmiting, dieuPhoiLanhLaoDuyetModel } = useModel('kehoachnam.dutoankinhphi');
	const { danhSach: danhSachCanBo } = useModel('tochucnhansu.nhansu');
	const [truongPhoDonVi, setTruongPhoDonVi] = useState<any>();

	useEffect(() => {
		if (!visibleGuiChuyenVien) resetFieldsForm(form);
		else if (recKHHĐ?._id) {
			setTruongPhoDonVi(recKHHĐ?.thongTinChuyenVienDuyet);
			form.setFieldsValue(recKHHĐ);
		} else if (recKHN?._id) {
			setTruongPhoDonVi(recKHN?.thongTinChuyenVienDuyet);
			form.setFieldsValue(recKHN);
		}
	}, [visibleGuiChuyenVien, recKHHĐ?._id]);

	const onFinish = async (value: any) => {
		if (isKeHoachNam) {
			await putModel(
				recKHN?._id ?? '',
				{
					...recKHN,
					thongTinChuyenVienDuyet: truongPhoDonVi,
				},
				onOk,
			)
				.then(() => {
					setVisibleGuiChuyenVien(false);
				})
				.catch((er) => console.log(er));
		} else {
			await dieuPhoiLanhLaoDuyetModel(
				recKHHĐ?._id ?? '',
				{
					trangThaiDieuPhoiPhongTaiChinh: value.trangThaiDieuPhoiPhongTaiChinh,
					thongTinChuyenVienDuyet: truongPhoDonVi,
				},
				onOk,
			)
				.then(() => {
					setVisibleGuiChuyenVien(false);
				})
				.catch((er) => console.log(er));
		}
	};

	return (
		<Modal
			open={visibleGuiChuyenVien}
			onCancel={() => setVisibleGuiChuyenVien(false)}
			title={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.choncanboxuly' })}
			footer={null}
			destroyOnClose
		>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]}>
					<Col xs={24} md={24}>
						<Form.Item
							name={['thongTinChuyenVienDuyet', 'ssoId']}
							label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.canbo' })}
							rules={[...rules.required]}
						>
							<SelectAllNhanSu
								condition={{ maDonViChinh: '08' }}
								onChange={(val) => {
									const data = danhSachCanBo?.find((item) => val?.includes(item?.ssoId));
									const obj = {
										ssoId: data?.ssoId,
										maCanBo: data?.maCanBo,
										hoTen: data?.hoTen,
									};
									setTruongPhoDonVi(obj);
								}}
								placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.choncanbo' })}
							/>
						</Form.Item>
					</Col>
					{!isKeHoachNam ? (
						<Col xs={24} md={24}>
							<Form.Item
								initialValue={ETrangThaiDieuPhoiPhongTaiChinh.CHUA_XU_LY}
								name='trangThaiDieuPhoiPhongTaiChinh'
								label={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.trangthaixuly' })}
								rules={[...rules.required]}
							>
								<Select
									placeholder={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.chontrangthai' })}
									options={Object.values(ETrangThaiDieuPhoiPhongTaiChinh).map((item) => ({
										label: mapTrangThaiDieuPhoiPhongTaiChinh[item],
										value: item,
									}))}
								/>
							</Form.Item>
						</Col>
					) : null}
				</Row>

				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.xacnhan' })}
					</Button>
					<Button onClick={() => setVisibleGuiChuyenVien(false)}>
						{intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.huy' })}
					</Button>
				</div>
			</Form>
		</Modal>
	);
};

export default ModalGuiChuyenVien;
