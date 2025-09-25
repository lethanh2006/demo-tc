import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, InputNumber, Row, Select } from 'antd';
import { useModel } from 'umi';

import SelectDonVi from '@/pages/ToChucNhanSu/DonVi/Select';
import { SettingKey } from '@/services/Setting/constants';
import { ToChucNhanSu } from '@/services/ToChucNhanSu/typing';
import rules from '@/utils/rules';
import { nanoid } from 'nanoid';
import { useEffect } from 'react';

const FormThemMoi = () => {
	const { updateSettingModel } = useModel('danhmuc.loaibangluong');
	const {
		recordCauHinhQuyTrinhThanhToan,
		editCauHinhQuyTrinhThanhToan,
		setVisibleCauHinhQuyTrinhThanhToan,
		setDataCauHinhQuyTrinhThanhToan,
		dataCauHinhQuyTrinhThanhToan,
		visibleCauHinhQuyTrinhThanhToan,
	} = useModel('setting');
	const [form] = Form.useForm();

	const onFinish = async (values: any) => {
		try {
			const dataRes = [...dataCauHinhQuyTrinhThanhToan];
			if (editCauHinhQuyTrinhThanhToan) {
				dataRes?.forEach((item, index) => {
					if (item?.id === recordCauHinhQuyTrinhThanhToan?.id) {
						dataRes?.splice(index, 1, { ...values, id: recordCauHinhQuyTrinhThanhToan?.id ?? nanoid() });
					}
				});
			} else {
				dataRes?.push({ ...values, id: nanoid() });
			}
			setDataCauHinhQuyTrinhThanhToan(dataRes);
			updateSettingModel({ key: SettingKey.QUY_TRINH_DUYET_LUONG, value: dataRes });
			setVisibleCauHinhQuyTrinhThanhToan(false);
		} catch (e) {
			console.log(e);
		}
	};

	useEffect(() => {
		if (editCauHinhQuyTrinhThanhToan) form.setFieldsValue({ ...recordCauHinhQuyTrinhThanhToan });
		else
			form.setFieldsValue({
				buoc: dataCauHinhQuyTrinhThanhToan?.length + 1,
				yeuCauTruongDonVi: false,
				quyenSua: false,
			});
	}, [recordCauHinhQuyTrinhThanhToan, visibleCauHinhQuyTrinhThanhToan]);
	return (
		<>
			<Card title={editCauHinhQuyTrinhThanhToan ? 'Chỉnh sửa' : 'Thêm mới'}>
				<Form id={'CauHinhQuyTrinh'} onFinish={onFinish} layout={'vertical'} form={form}>
					<Row gutter={[12, 0]}>
						<Col span={24}>
							<Form.Item label={'Bước'} name={'buoc'}>
								<InputNumber style={{ width: '100%' }} disabled min={0} placeholder={'Bước'} />
							</Form.Item>
						</Col>
						<Col span={24}>
							<Form.Item name={'tenDonVi'} hidden />
							<Form.Item name={'idDonVi'} label={'Đơn vị'} rules={[...rules.required]}>
								<SelectDonVi
									selectId
									onChange={(val, option) => {
										const rawData: ToChucNhanSu.IDonVi = option?.rawData as ToChucNhanSu.IDonVi;
										form.setFieldsValue({
											tenDonVi: rawData?.ten,
										});
									}}
								/>
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item name={'yeuCauTruongDonVi'} label={'Chức vụ duyệt'}>
								<Select
									options={[
										{ value: true, label: 'Trưởng đơn vị' },
										{ value: false, label: 'Nhân sự khác' },
									]}
									placeholder={'Chọn chức vụ duyệt'}
								/>
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item
								name={'quyenSua'}
								label={'Quyền chỉnh sửa thông tin'}
								tooltip='Khi có quyền sửa thông tin cán bộ có thể chỉnh sửa thông tin của bảng lương.'
							>
								<Select
									options={[
										{ value: true, label: 'Có quyền' },
										{ value: false, label: 'Không có quyền' },
									]}
									placeholder={'Chọn quyền'}
								/>
							</Form.Item>
						</Col>
					</Row>
				</Form>
				<div style={{ textAlign: 'center', marginTop: 24 }}>
					<Button form='CauHinhQuyTrinh' style={{ marginRight: 8 }} htmlType='submit' type='primary'>
						{!editCauHinhQuyTrinhThanhToan ? 'Thêm mới ' : 'Lưu lại'}
					</Button>

					<Button
						onClick={() => {
							setVisibleCauHinhQuyTrinhThanhToan(false);
							resetFieldsForm(form);
						}}
					>
						Đóng
					</Button>
				</div>
			</Card>
		</>
	);
};
export default FormThemMoi;
