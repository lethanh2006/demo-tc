import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import { ECurrency, EDinhKy, EDoiTuongApDung, EMaDinhKy, EMaDoiTuongApDung } from '@/services/TaiChinh/constant';
import rules from '@/utils/rules';
import { inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Card, Col, Form, Input, InputNumber, Row, Select } from 'antd';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { useModel } from 'umi';
import SelectKhoanThu from '../../KhoanThu/components/SelectKhoanThu';

const FormItem = (props: any) => {
	const [form] = Form.useForm();
	const { maKhoanThu: khoanThuCoDinh } = props;
	const title: string = props.title;
	const { record, setVisibleForm, edit, postModel, putModel, getModel, formSubmiting, visibleForm } =
		useModel('mucthu');
	const { danhSach: danhSachKhoanThu, record: recordKhoanThu, setRecord: setRecordKhoanThu } = useModel('khoanthu');
	const {
		getAllNamHocModel,
		getAllLopTinChiModel,
		getAllLopHanhChinhModel,
		getAllNganhModel,
		getAllKhoaModel,
		getAllHocKyModel,
		getAllHinhThucDaoTaoModel,
		getAllNienKhoaModel,
	} = useModel('odoo');
	const [danhSachNamHoc, setDanhSachNamHoc] = useState<OdooObject.INamHoc[]>([]);
	const [danhSachHeDaoTao, setDanhSachHeDaoTao] = useState<OdooObject.IHinhThucDaoTao[]>([]);
	const [danhSachNienKhoa, setDanhSachNienKhoa] = useState<OdooObject.IKhoaSinhVien[]>([]);
	const [danhSachNganh, setDanhSachNganh] = useState<OdooObject.INganh[]>([]);
	const [danhSachKhoa, setDanhSachKhoa] = useState<OdooObject.IKhoa[]>([]);
	const [danhSachHocKy, setDanhSachHocKy] = useState<OdooObject.IHocKy[]>([]);
	const [danhSachLopHanhChinh, setDanhSachLopHanhChinh] = useState<OdooObject.ILopHanhChinh[]>([]);
	const [danhSachLopTinChi, setDanhSachLopTinChi] = useState<OdooObject.ILopTinChi[]>([]);
	const [donViTienTe, setDonViTienTe] = useState<ECurrency>(ECurrency.VND);
	const unitAmount = Form.useWatch('unitAmount', form);

	const getData = () => getModel({ maKhoanThu: khoanThuCoDinh });

	const onChangeKhoanThu = () => {
		if (recordKhoanThu?.dinhKy === EDinhKy.NAM_HOC && !danhSachNamHoc.length)
			getAllNamHocModel(['id', 'ten_nam_hoc']).then(setDanhSachNamHoc);
		else if (recordKhoanThu?.dinhKy === EDinhKy.HOC_KY && !danhSachHocKy.length)
			getAllHocKyModel(['id', 'ma_ky_nam_hoc']).then(setDanhSachHocKy);

		const loc = recordKhoanThu?.thuocTinhLoc;
		if (loc?.includes(EMaDoiTuongApDung.LOP_TIN_CHI) && !danhSachLopTinChi.length)
			getAllLopTinChiModel(['id', 'ma_lop']).then(setDanhSachLopTinChi);
		if (loc?.includes(EMaDoiTuongApDung.LOP_HANH_CHINH) && !danhSachLopHanhChinh.length)
			getAllLopHanhChinhModel(['id', 'ten_lop_hanh_chinh']).then(setDanhSachLopHanhChinh);
		if (loc?.includes(EMaDoiTuongApDung.NGANH) && !danhSachNganh.length)
			getAllNganhModel(['id', 'name']).then(setDanhSachNganh);
		if (loc?.includes(EMaDoiTuongApDung.KHOA) && !danhSachKhoa.length)
			getAllKhoaModel(['id', 'ten_don_vi', 'ma_don_vi']).then(setDanhSachKhoa);
		if (loc?.includes(EMaDoiTuongApDung.NIEN_KHOA) && !danhSachNienKhoa.length)
			getAllNienKhoaModel(['id', 'ten_hien_thi']).then(setDanhSachNienKhoa);
		if (loc?.includes(EMaDoiTuongApDung.HINH_THUC_DAO_TAO) && !danhSachHeDaoTao.length)
			getAllHinhThucDaoTaoModel(['id', 'ten_hinh_thuc_dao_tao']).then(setDanhSachHeDaoTao);
	};

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record?._id) form.setFieldsValue(record);
		setDonViTienTe(record?.currency ?? ECurrency.VND);
	}, [record?._id, visibleForm]);

	useEffect(() => {
		if (recordKhoanThu?._id) onChangeKhoanThu();
	}, [recordKhoanThu?._id]);

	const onFinish = async (values: MucThu.Record) => {
		const payload = {
			...values,
			maKhoanThu: khoanThuCoDinh ?? values.maKhoanThu,
			kichHoat: true,
			currency: donViTienTe,
		};

		if (edit) {
			putModel(record?._id ?? '', payload, getData)
				.then()
				.catch((er) => console.log(er));
		} else
			postModel(payload, getData)
				.then()
				.catch((er) => console.log(er));
	};

	const selectAfter = (
		<Select
			value={donViTienTe}
			onChange={(value) => setDonViTienTe(value)}
			style={{ width: 80 }}
			options={Object.values(ECurrency).map((item) => ({ key: item, value: item, label: item }))}
		/>
	);

	const selectDoiTuongApDung = (maDoiTuongApDung: EMaDoiTuongApDung) => {
		return (
			<Col md={12} key={maDoiTuongApDung}>
				<Form.Item
					name={['loc', maDoiTuongApDung]}
					label={EDoiTuongApDung[maDoiTuongApDung]}
					rules={[...rules.required]}
				>
					<Select
						placeholder={`Chọn ${EDoiTuongApDung[maDoiTuongApDung].toLowerCase()}`}
						showSearch
						optionFilterProp='label'
						options={
							maDoiTuongApDung === EMaDoiTuongApDung.LOP_TIN_CHI
								? danhSachLopTinChi.map((item) => ({
										key: item.id,
										value: item.id.toString(),
										label: item.ma_lop,
								  }))
								: maDoiTuongApDung === EMaDoiTuongApDung.LOP_HANH_CHINH
								? danhSachLopHanhChinh.map((item) => ({
										key: item.id,
										value: item.id.toString(),
										label: item.ten_lop_hanh_chinh,
								  }))
								: maDoiTuongApDung === EMaDoiTuongApDung.NGANH
								? danhSachNganh.map((item) => ({
										key: item.id,
										value: item.id.toString(),
										label: item.name?.[1],
								  }))
								: maDoiTuongApDung === EMaDoiTuongApDung.KHOA
								? danhSachKhoa.map((item) => ({
										key: item.id,
										value: item.id.toString(),
										label: item.ma_don_vi + ' - ' + item.ten_don_vi,
								  }))
								: maDoiTuongApDung === EMaDoiTuongApDung.HINH_THUC_DAO_TAO
								? danhSachHeDaoTao.map((item) => ({
										key: item.id,
										value: item.id.toString(),
										label: item.ten_hinh_thuc_dao_tao,
								  }))
								: maDoiTuongApDung === EMaDoiTuongApDung.NIEN_KHOA
								? danhSachNienKhoa.map((item) => ({
										key: item.id,
										value: item.id.toString(),
										label: item.ten_hien_thi,
								  }))
								: undefined
						}
					/>
				</Form.Item>
			</Col>
		);
	};

	const selectDinhKy = (dinhKy: EDinhKy) => (
		<Form.Item name={EMaDinhKy[dinhKy]} label={dinhKy} rules={[...rules.required]}>
			<Select
				options={
					dinhKy === EDinhKy.NAM
						? _.range(2023, 2033).map((item) => ({
								key: item,
								value: item,
								label: item.toString(),
						  }))
						: dinhKy === EDinhKy.QUY
						? _.range(1, 5).map((item) => ({
								key: item,
								value: item,
								label: item.toString(),
						  }))
						: dinhKy === EDinhKy.THANG
						? _.range(1, 13).map((item) => ({
								key: item,
								value: item,
								label: item.toString(),
						  }))
						: dinhKy === EDinhKy.NAM_HOC
						? danhSachNamHoc.map((item) => ({
								key: item.id,
								value: item.id,
								label: item.ten_nam_hoc,
						  }))
						: danhSachHocKy.map((item) => ({
								key: item.id,
								value: item.id,
								label: item.ma_ky_nam_hoc,
						  }))
				}
				placeholder={`Chọn ${dinhKy?.toLowerCase()}`}
				showSearch
				optionFilterProp='label'
			/>
		</Form.Item>
	);

	return (
		<Card title={`${edit ? 'Chỉnh sửa' : 'Thêm mới'} ${title?.toLowerCase()}`}>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col md={12}>
						<Form.Item name='name' label='Tên mức thu' rules={[...rules.required, ...rules.text, ...rules.length(250)]}>
							<Input placeholder='Nhập tên mức thu' />
						</Form.Item>
					</Col>
					<Col md={12}>
						<Form.Item name='ma' label='Mã mức thu' rules={[...rules.required, ...rules.text, ...rules.length(20)]}>
							<Input placeholder='Nhập mã mức thu' disabled={edit} />
						</Form.Item>
					</Col>

					<Col md={12}>
						<Form.Item name='unitAmount' label='Mức thu' rules={[...rules.required]}>
							<InputNumber
								placeholder='Nhập mức thu'
								min={0}
								max={1000000000000}
								addonAfter={selectAfter}
								style={{ width: '100%' }}
								formatter={inputFormat}
								parser={inputParse}
							/>
						</Form.Item>
					</Col>

					<Col md={12}>
						{!!khoanThuCoDinh ? (
							<Form.Item label='Loại khoản thu'>
								<Input
									value={
										recordKhoanThu?._id ? `${recordKhoanThu?.name ?? ''} - ${recordKhoanThu.ma ?? ''}` : khoanThuCoDinh
									}
									disabled
								/>
							</Form.Item>
						) : (
							<Form.Item name='maKhoanThu' label='Loại khoản thu' rules={[...rules.required]}>
								<SelectKhoanThu
									onChange={(val) => setRecordKhoanThu(danhSachKhoanThu.find((item) => item.ma === val))}
									selectMa
								/>
							</Form.Item>
						)}
					</Col>
				</Row>

				{recordKhoanThu?.dinhKy ? (
					<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
						<Col span={24}>
							<div className='fw500'>Định kỳ</div>
						</Col>
						<Col md={12}>{selectDinhKy(recordKhoanThu.dinhKy)}</Col>
					</Row>
				) : null}

				{recordKhoanThu?.thuocTinhLoc && recordKhoanThu.thuocTinhLoc?.length ? (
					<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
						<Col span={24}>
							<div className='fw500'>Đối tượng áp dụng</div>
						</Col>
						{Object.entries(EMaDoiTuongApDung).map(([val, item]) =>
							recordKhoanThu?.thuocTinhLoc?.includes(item) ? selectDoiTuongApDung(item) : null,
						)}
					</Row>
				) : null}

				<Row gutter={[8, 0]}>
					<Col span={24}>
						<div className='fw500'>Danh sách mức thu khác</div>
					</Col>

					<Form.List name='mucThu'>
						{(fields, { add, remove }, { errors }) => (
							<>
								{fields.map((field, index) => (
									<React.Fragment key={field.key}>
										<Col span={22}>
											<Form.Item {...field} rules={[...rules.required]} label={`Mức thu ${index + 1}`}>
												<InputNumber
													style={{ width: '100%' }}
													addonAfter={selectAfter}
													parser={inputParse}
													formatter={inputFormat}
													min={0}
													max={unitAmount}
													placeholder='Nhập mức thu'
												/>
											</Form.Item>
										</Col>
										<Col span={2} style={{ display: 'flex', alignItems: 'center' }}>
											<Button type='link' danger onClick={() => remove(field.name)} icon={<DeleteOutlined />} />
										</Col>
									</React.Fragment>
								))}

								<Button type='dashed' onClick={() => add()} style={{ width: '100%' }} icon={<PlusOutlined />}>
									Thêm mức thu khác
								</Button>

								<Form.ErrorList errors={errors} />
							</>
						)}
					</Form.List>
				</Row>

				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{!edit ? 'Thêm mới ' : 'Lưu lại'}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>Hủy</Button>
				</div>
			</Form>
		</Card>
	);
};

export default FormItem;
