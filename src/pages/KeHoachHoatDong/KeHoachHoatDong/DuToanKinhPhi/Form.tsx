import UploadFile from '@/components/Upload/UploadFile';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { buildUpLoadMultiFile } from '@/services/uploadFile';
import rules from '@/utils/rules';
import { inputFormat, resetFieldsForm } from '@/utils/utils';
import { Button, Checkbox, Col, Descriptions, Form, Input, InputNumber, Row, Space } from 'antd';
import { useWatch } from 'antd/lib/form/Form';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import ThongTinChi from './ThongTinChi';

const FormDuToanKinhPhi = (props: { onOk: (val: KeHoachNam.IDuToanKinhPhi) => void }) => {
	const [form] = Form.useForm();
	const { onOk } = props;
	const { formSubmiting, setVisibleForm, visibleForm, record, edit, isView, setFormSubmiting } =
		useModel('kehoachnam.dutoankinhphi');
	const { record: recMucChi, danhSach: danhSachMucChi } = useModel('kehoachnam.danhsachchi');
	const [checkBox, setCheckBox] = useState<boolean>(false);
	const soLuongNguoi: number = useWatch('soLuongNguoi', form);
	const soLuongNgay: number = useWatch('soLuongNgay', form);
	const soLuongKhac: number = useWatch('soLuongKhac', form);
	const dinhMuc: number = useWatch('dinhMuc', form);

	useEffect(() => {
		if (!visibleForm) {
			setCheckBox(false);
			resetFieldsForm(form);
		} else if (edit && record?.index) {
			setCheckBox(record?.hoatDong === null ? true : false);
			form.setFieldsValue({
				...record,
				idChi: danhSachMucChi?.find((item) => item?._id === record?.idThongTinChiKeHoachHoatDong)?.chiKeHoachHoatDongId,
			});
		}
	}, [visibleForm, record?.index]);

	const onFinish = async (values: KeHoachNam.IDuToanKinhPhi) => {
		if (!!values.tepDinhKem && typeof values.tepDinhKem !== 'string') {
			setFormSubmiting(true);
			await buildUpLoadMultiFile(values, 'tepDinhKem')
				.then((tepDinhKem) => (values.tepDinhKem = tepDinhKem))
				.catch(() => (values.tepDinhKem = null))
				.finally(() => setFormSubmiting(false));
		}

		values.hoatDong = checkBox === false ? values.hoatDong : null;
		values.idThongTinChiKeHoachHoatDong = checkBox === true ? values.idThongTinChiKeHoachHoatDong : null;
		values.thongTinChiKeHoachHoatDong = recMucChi;

		const data = {
			...values,
			soLuongKhac: values.soLuongKhac === undefined ? null : values.soLuongKhac,
			soLuongNgay: values.soLuongNgay === undefined ? null : values.soLuongNgay,
			soLuongNguoi: values.soLuongNguoi === undefined ? null : values.soLuongNguoi,
		};

		onOk(data as any);
	};

	return (
		<Form onFinish={onFinish} form={form} layout='vertical'>
			<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
				{isView ? (
					<>
						<Descriptions column={{ xs: 1, sm: 1, md: 2 }}>
							<Descriptions.Item label='Hoạt động' span={24}>
								{!!record?.idThongTinChiKeHoachHoatDong
									? danhSachMucChi?.find((item) => item?._id === record?.idThongTinChiKeHoachHoatDong)
											?.chiKeHoachHoatDong?.tenKeHoach
									: record?.hoatDong}
							</Descriptions.Item>
							<Descriptions.Item label='Mức chi' span={24}>
								{danhSachMucChi?.find((item) => item?._id === record?.idThongTinChiKeHoachHoatDong)?.mucChi ?? '--'}
							</Descriptions.Item>
							<Descriptions.Item label='Đơn vị tính'>{record?.donViTinh ?? '--'}</Descriptions.Item>
							<Descriptions.Item label='Số lượng người'>{record?.soLuongNguoi ?? '--'}</Descriptions.Item>
							<Descriptions.Item label='Số lượng ngày'>{record?.soLuongNgay ?? '--'}</Descriptions.Item>
							<Descriptions.Item label='Số lượng khác'>{record?.soLuongKhac ?? '--'}</Descriptions.Item>
							<Descriptions.Item label='Định mức (VNĐ)'>{inputFormat(record?.dinhMuc) ?? '--'}</Descriptions.Item>
							<Descriptions.Item label='Thành tiền (VNĐ)'>
								{inputFormat(
									(record?.soLuongNguoi ?? 1) *
										(record?.soLuongNgay ?? 1) *
										(record?.soLuongKhac ?? 1) *
										(record?.dinhMuc ?? 0),
								)}
							</Descriptions.Item>
							<Descriptions.Item label='Tiến độ hoàn thành'>{record?.tienDoHoanThanh ?? '--'}</Descriptions.Item>
							<Descriptions.Item span={2} label='Chứng từ yêu cầu'>
								{record?.chungTuYeuCau ?? '--'}
							</Descriptions.Item>
							<Descriptions.Item span={2} label='Tệp đính kèm'>
								{record?.tepDinhKem?.map((item, index) => (
									<Space key={item}>
										<a href={item} target='_blank' rel='noreferrer'>
											Xem tệp {index + 1}
										</a>
									</Space>
								))}
							</Descriptions.Item>
							<Descriptions.Item span={2} label='Ghi chú'>
								{record?.ghiChu ?? '--'}
							</Descriptions.Item>
						</Descriptions>
					</>
				) : (
					<>
						<Col span={24}>
							<Checkbox checked={checkBox} onChange={(val) => setCheckBox(val.target.checked)}>
								Phụ lục số 05 (quy chế chi tiêu nội bộ)
							</Checkbox>
						</Col>

						{!checkBox ? (
							<Col xs={24}>
								<Form.Item name='hoatDong' label='Hoạt động' rules={[...rules.required, ...rules.text]}>
									<Input placeholder='Nhập hoạt động' />
								</Form.Item>
							</Col>
						) : (
							<ThongTinChi form={form} />
						)}

						<Col xs={24}>
							<Form.Item name='donViTinh' label='Đơn vị tính'>
								<Input placeholder='Nhập đơn vị tính' />
							</Form.Item>
						</Col>
						<Col xs={24} md={8}>
							<Form.Item name='soLuongNguoi' label='Số lượng người'>
								<InputNumber
									formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
									style={{ width: '100%' }}
									placeholder='Nhập số lượng'
									min={0}
								/>
							</Form.Item>
						</Col>
						<Col xs={24} md={8}>
							<Form.Item name='soLuongNgay' label='Số lượng ngày'>
								<InputNumber
									formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
									style={{ width: '100%' }}
									placeholder='Nhập số lượng'
									min={0}
								/>
							</Form.Item>
						</Col>
						<Col xs={24} md={8}>
							<Form.Item name='soLuongKhac' label='Số lượng khác'>
								<InputNumber
									formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
									style={{ width: '100%' }}
									placeholder='Nhập số lượng'
									min={0}
								/>
							</Form.Item>
						</Col>
						<Col xs={24} md={12}>
							<Form.Item name='dinhMuc' label='Định mức (VNĐ)' rules={[...rules.required]}>
								<InputNumber
									disabled={checkBox === true}
									formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
									style={{ width: '100%' }}
									placeholder='Nhập định mức'
									min={0}
								/>
							</Form.Item>
						</Col>
						<Col xs={24} md={12}>
							<Form.Item label='Thành tiền (VNĐ)'>
								<Input
									value={
										dinhMuc
											? inputFormat(_.round((soLuongNguoi ?? 1) * (soLuongNgay ?? 1) * (soLuongKhac ?? 1) * dinhMuc))
											: 0
									}
									disabled
								/>
							</Form.Item>
						</Col>
						<Col xs={24} md={12}>
							<Form.Item label='Tiến độ hoàn thành' name='tienDoHoanThanh'>
								<Input placeholder='Nhập tiến độ hoàn thành' />
							</Form.Item>
						</Col>
						<Col xs={24}>
							<Form.Item label='Chứng từ yêu cầu' name='chungTuYeuCau'>
								<Input.TextArea placeholder='Nhập chứng từ yêu cầu' rows={3} />
							</Form.Item>
						</Col>
						<Col xs={24}>
							<Form.Item label='Tệp đính kèm' name='tepDinhKem'>
								<UploadFile maxCount={5} />
							</Form.Item>
						</Col>
						<Col xs={24}>
							<Form.Item name='ghiChu' label='Ghi chú'>
								<Input.TextArea placeholder='Nhập ghi chú' rows={3} />
							</Form.Item>
						</Col>
					</>
				)}
			</Row>

			<div className='form-footer'>
				{!isView ? (
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{!record?.index ? 'Thêm mới ' : 'Lưu lại'}
					</Button>
				) : null}
				<Button onClick={() => setVisibleForm(false)}>Hủy</Button>
			</div>
		</Form>
	);
};

export default FormDuToanKinhPhi;
