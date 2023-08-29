import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import { EDinhKy, EDoiTuongApDung, EMaDinhKy, EMaDoiTuongApDung } from '@/services/TaiChinh/constant';
import rules from '@/utils/rules';
import { inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import { MinusOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Card, Col, Form, Input, InputNumber, Row, Select } from 'antd';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import SelectKhoanThu from '../../KhoanThu/components/SelectKhoanThu';

const FormItem = (props: any) => {
	const [form] = Form.useForm();
	const { khoanThu: khoanThuCoDinh } = props;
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
	const [donViTienTe, setDonViTienTe] = useState<string>('VNĐ');
	const [unitAmount, setUnitAmount] = useState<number>(0);

	const onChangeKhoanThu = (value: string) => {
		const kt = danhSachKhoanThu?.find((item) => item._id === value);
		setRecordKhoanThu(kt);
		if (kt?.dinhKy === EDinhKy.NAM_HOC && !danhSachNamHoc.length)
			getAllNamHocModel(['id', 'ten_nam_hoc']).then(setDanhSachNamHoc);
		else if (kt?.dinhKy === EDinhKy.HOC_KY && !danhSachHocKy.length)
			getAllHocKyModel(['id', 'ma_ky_nam_hoc']).then(setDanhSachHocKy);

		const loc = kt?.thuocTinhLoc;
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
		form.setFieldsValue({ khoanThu: khoanThuCoDinh ?? record?.product });
		form.setFieldsValue({ product: khoanThuCoDinh ?? recordKhoanThu?._id });
		setUnitAmount(record?.unitAmount ?? 0);
	}, [record?._id, visibleForm]);

	useEffect(() => {
		setDonViTienTe(record?.currency ?? 'VNĐ');
		if (record?.product || khoanThuCoDinh) onChangeKhoanThu(khoanThuCoDinh ?? record?.product);
		else setRecordKhoanThu(undefined);
	}, [record?._id, khoanThuCoDinh]);

	const onFinish = async (values: MucThu.Record) => {
		const payload = {
			...values,
			kichHoat: true,
			currency: donViTienTe,
		};

		if (edit) {
			putModel(record?._id ?? '', payload, () => getModel({ product: khoanThuCoDinh }))
				.then()
				.catch((er) => console.log(er));
		} else
			postModel(payload, () => getModel({ product: khoanThuCoDinh }))
				.then(() => {
					if (!khoanThuCoDinh) setRecordKhoanThu(undefined);
				})
				.catch((er) => console.log(er));
	};

	const selectAfter = (
		<Select
			value={donViTienTe}
			onChange={(value) => setDonViTienTe(value)}
			style={{ width: 80 }}
			options={['VNĐ', 'USD'].map((item) => ({ key: item, value: item, label: item }))}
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
								label: item,
						  }))
						: dinhKy === EDinhKy.QUY
						? _.range(1, 5).map((item) => ({
								key: item,
								value: item,
								label: item,
						  }))
						: dinhKy === EDinhKy.THANG
						? _.range(1, 13).map((item) => ({
								key: item,
								value: item,
								label: item,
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
							<Input placeholder='Tên mức thu' />
						</Form.Item>
					</Col>
					<Col md={12}>
						<Form.Item name='ma' label='Mã mức thu' rules={[...rules.required, ...rules.text, ...rules.length(20)]}>
							<Input placeholder='Mã mức thu' />
						</Form.Item>
					</Col>

					<Col md={12}>
						<Form.Item name='unitAmount' label='Mức thu' rules={[...rules.required]}>
							<InputNumber
								onChange={(val) => {
									if (val) setUnitAmount(val);
								}}
								placeholder='Mức thu'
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
						<Form.Item name='product' label='Loại khoản thu' rules={[...rules.required]} >
							<SelectKhoanThu onChange={onChangeKhoanThu} disabled={!!khoanThuCoDinh} />
						</Form.Item>
					</Col>
				</Row>

				{recordKhoanThu?.dinhKy ? (
					<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
						<Col span={24}>
							<b>Định kỳ</b>
						</Col>
						<Col md={12}>{selectDinhKy(recordKhoanThu.dinhKy)}</Col>
					</Row>
				) : null}

				{recordKhoanThu?.thuocTinhLoc && recordKhoanThu.thuocTinhLoc?.length ? (
					<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
						<Col span={24}>
							<b>Đối tượng áp dụng</b>
						</Col>
						{Object.entries(EMaDoiTuongApDung).map(([val, item]) =>
							recordKhoanThu?.thuocTinhLoc?.includes(item) ? selectDoiTuongApDung(item) : null,
						)}
					</Row>
				) : null}

				<Row>
					<Col span={24}>Danh sách mức thu khác</Col>
					<Col span={24}>
						<Form.List name='mucThu'>
							{(fields, { add, remove }, { errors }) => (
								<>
									{fields.map((field, index) => (
										<Form.Item label={`Mức thu ${index + 1}`} required={false} key={field.key}>
											<Form.Item noStyle {...field} rules={[...rules.required]}>
												<InputNumber
													style={{ width: '95%', marginRight: 4 }}
													addonAfter={selectAfter}
													formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
													min={0}
													max={unitAmount}
													placeholder='Mức thu'
												/>
											</Form.Item>
											{fields.length > 0 ? (
												<Button type='primary' danger onClick={() => remove(field.name)} icon={<MinusOutlined />} />
											) : null}
										</Form.Item>
									))}

									<Button type='dashed' onClick={() => add()} style={{ width: '100%' }} icon={<PlusOutlined />}>
										Thêm mức thu khác
									</Button>

									<Form.ErrorList errors={errors} />
								</>
							)}
						</Form.List>
					</Col>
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
