import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import {
	EDinhKy,
	EDoiTuongApDung,
	ELoaiXuatHoaDon,
	EMaDoiTuongApDung,
	EMaLoaiTinhThueKhoanThu,
	LoaiTinhThueKhoanThu,
	LoaiXuatHoaDon,
} from '@/services/TaiChinh/constant';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Checkbox, Col, Form, Input, InputNumber, Row, Select } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import SelectNguonThu from '../../TaiChinhNguonThu/components/SelectnguonThu';
import { EMaKhoanThuMacDinh } from '@/services/TaiChinh/Thu/constant';

const FormKhoanThu = (props: any) => {
	const [form] = Form.useForm();
	const { postModel, putModel, record, edit, setVisibleForm, formSubmiting, visibleForm } = useModel('thu.khoanthu');
	const [thuTheoDot, setThuTheoDot] = useState<boolean>(record?.thuTheoDot ? record?.thuTheoDot : false);
	const loaiTinhThue: EMaLoaiTinhThueKhoanThu =
		Form.useWatch('loaiTinhThue', form) ?? EMaLoaiTinhThueKhoanThu.KHONG_TINH_THUE;
	const title: string = props.title;

	useEffect(() => {
		if (!visibleForm)
			resetFieldsForm(form, {
				loaiTinhThue: EMaLoaiTinhThueKhoanThu.KHONG_TINH_THUE,
				xuatHoaDon: ELoaiXuatHoaDon.TRUC_TIEP,
			});
		else if (record?._id) form.setFieldsValue(record);
		else
			form.setFieldsValue({
				loaiTinhThue: EMaLoaiTinhThueKhoanThu.KHONG_TINH_THUE,
				xuatHoaDon: ELoaiXuatHoaDon.TRUC_TIEP,
			});
	}, [record?._id, visibleForm]);

	const onFinish = async (values: KhoanThu.Record) => {
		const payload = {
			...values,
			thuTheoDot,
			dinhKy: values.dinhKy ?? null,
		};

		if (edit) {
			putModel(record?._id ?? '', payload)
				.then()
				.catch((er) => console.log(er));
		} else
			postModel(payload)
				.then()
				.catch((er) => console.log(er));
	};

	return (
		<Card title={`${edit ? 'Chỉnh sửa' : 'Thêm mới'} ${title?.toLowerCase()}`}>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]}>
					<Col xs={24} md={12}>
						<Form.Item name='maNguonThu' label='Nguồn thu' rules={[...rules.required]}>
							<SelectNguonThu
								selectMa
								disabled={Object.values(EMaKhoanThuMacDinh).includes(record?.ma as EMaKhoanThuMacDinh)}
							/>
						</Form.Item>
					</Col>
					<Col xs={24} md={12}>
						<Form.Item
							name='ma'
							label='Mã loại khoản thu'
							rules={[...rules.required, ...rules.text, ...rules.length(20)]}
						>
							<Input placeholder='Nhập mã loại khoản thu' disabled={edit} />
						</Form.Item>
					</Col>
					<Col xs={24}>
						<Form.Item
							name='name'
							label='Tên loại khoản thu'
							rules={[...rules.required, ...rules.text, ...rules.length(250)]}
						>
							<Input placeholder='Nhập tên loại khoản thu' />
						</Form.Item>
					</Col>

					<Col span={24} md={12}>
						<Form.Item name='dinhKy' label='Định kỳ'>
							<Select
								placeholder='Chọn loại định kỳ'
								allowClear
								options={Object.values(EDinhKy)?.map((item) => ({
									key: item,
									value: item,
									label: `Theo ${item.toLowerCase()}`,
								}))}
							/>
						</Form.Item>
					</Col>
					<Col xs={12}>
						<Form.Item name='thuTheoDot' label=' '>
							<Checkbox onChange={(e) => setThuTheoDot(e.target.checked)} checked={thuTheoDot}>
								Thu theo đợt
							</Checkbox>
						</Form.Item>
					</Col>

					<Col xs={12}>
						<Form.Item name='loaiTinhThue' label='Loại dịch vụ'>
							<Select
								placeholder='Chọn loại dịch vụ'
								options={Object.values(EMaLoaiTinhThueKhoanThu).map((value) => ({
									key: value,
									value,
									label: LoaiTinhThueKhoanThu[value],
								}))}
							/>
						</Form.Item>
					</Col>
					{loaiTinhThue === EMaLoaiTinhThueKhoanThu.TINH_THUE ? (
						<Col xs={12}>
							<Form.Item name='mucThue' label='Mức thuế GTGT' rules={[...rules.required]}>
								<InputNumber placeholder='Nhập mức thuế' addonAfter='%' min={0} max={100} style={{ width: '100%' }} />
							</Form.Item>
						</Col>
					) : null}
				</Row>

				<Row gutter={[12, 0]}>
					<Col span={24} md={12}>
						<Form.Item label='Đơn vị tính' name='unitLabel' rules={[...rules.text, ...rules.length(20)]}>
							<Input placeholder='Nhập đơn vị tính' />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label='Xuất hóa đơn' name='xuatHoaDon'>
							<Select
								allowClear={record?.xuatHoaDon ? false : true}
								placeholder='Chọn loại xuất hóa đơn'
								options={Object.values(ELoaiXuatHoaDon).map((item) => ({
									key: item,
									value: item,
									label: LoaiXuatHoaDon[item],
								}))}
							/>
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item name='thuocTinhLoc' label='Đối tượng áp dụng'>
							<Select
								mode='multiple'
								placeholder='Chọn đối tượng áp dụng'
								options={Object.values(EMaDoiTuongApDung)?.map((item) => ({
									key: item,
									value: item,
									label: EDoiTuongApDung[item],
								}))}
								showArrow
							/>
						</Form.Item>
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

export default FormKhoanThu;
