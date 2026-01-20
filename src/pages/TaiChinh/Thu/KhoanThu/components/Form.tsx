import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import { maKhoanThuHocPhi } from '@/services/TaiChinh/Thu/constant';
import { ELoaiXuatHoaDon, EMaLoaiTinhThueKhoanThu, LoaiTinhThueKhoanThu } from '@/services/TaiChinh/constant';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Checkbox, Col, Form, Input, InputNumber, Row, Select } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';
import SelectNguonThu from '../../NguonThu/components/Select';

const FormKhoanThu = (props: any) => {
	const intl = useIntl();
	const [form] = Form.useForm();
	const { postModel, putModel, record, edit, setVisibleForm, formSubmiting, visibleForm } = useModel('thu.khoanthu');
	const loaiTinhThue: EMaLoaiTinhThueKhoanThu =
		Form.useWatch('loaiTinhThue', form) ?? EMaLoaiTinhThueKhoanThu.KHONG_TINH_THUE;
	const title: string = props.title;

	useEffect(() => {
		if (!visibleForm)
			resetFieldsForm(form, {
				loaiTinhThue: EMaLoaiTinhThueKhoanThu.KHONG_TINH_THUE,
				xuatHoaDon: ELoaiXuatHoaDon.XUAT_TRUC_TIEP_DONG,
			});
		else if (record?._id) form.setFieldsValue(record);
		else
			form.setFieldsValue({
				loaiTinhThue: EMaLoaiTinhThueKhoanThu.KHONG_TINH_THUE,
				xuatHoaDon: ELoaiXuatHoaDon.XUAT_TRUC_TIEP_DONG,
			});
	}, [record?._id, visibleForm]);

	const onFinish = async (values: KhoanThu.IRecord) => {
		const payload = {
			...values,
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
		<Card
			title={`${edit ? intl.formatMessage({ id: 'global.button.chinhsua' }) : intl.formatMessage({ id: 'global.button.themmoi' })} ${title?.toLowerCase()}`}
		>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]}>
					<Col xs={24} md={12}>
						<Form.Item
							name='maNguonThu'
							label={intl.formatMessage({ id: 'thongtinthu.khoanthu.nguonthu' })}
							rules={[...rules.required]}
						>
							<SelectNguonThu selectMa disabled={record?.ma === maKhoanThuHocPhi} />
						</Form.Item>
					</Col>
					<Col xs={24} md={12}>
						<Form.Item
							name='ma'
							label={intl.formatMessage({ id: 'thongtinthu.khoanthu.ma' })}
							rules={[...rules.required, ...rules.text, ...rules.length(20)]}
						>
							<Input placeholder={intl.formatMessage({ id: 'thongtinthu.khoanthu.maplaceholder' })} disabled={edit} />
						</Form.Item>
					</Col>
					<Col xs={24}>
						<Form.Item
							name='name'
							label={intl.formatMessage({ id: 'thongtinthu.khoanthu.ten' })}
							rules={[...rules.required, ...rules.text, ...rules.length(250)]}
						>
							<Input placeholder={intl.formatMessage({ id: 'thongtinthu.khoanthu.tenplaceholder' })} />
						</Form.Item>
					</Col>

					{/* <Col span={24} md={12}>
						<Form.Item name='dinhKy' label={intl.formatMessage({ id: 'thongtinthu.khoanthu.form.dinh_ky' })}>
							<Select
								placeholder={intl.formatMessage({ id: 'thongtinthu.khoanthu.form.chon_loai_dinh_ky' })}
								allowClear
								options={Object.values(EDinhKy)?.map((item) => ({
									key: item,
									value: item,
									label: `Theo ${item.toLowerCase()}`,
								}))}
							/>
						</Form.Item>
					</Col> */}
					<Col span={24}>
						<Form.Item name='thuTheoDot' label='' valuePropName='checked'>
							<Checkbox>{intl.formatMessage({ id: 'thongtinthu.khoanthu.thutheodot' })}</Checkbox>
						</Form.Item>
					</Col>

					<Col xs={12}>
						<Form.Item name='loaiTinhThue' label={intl.formatMessage({ id: 'thongtinthu.khoanthu.loaidichvu' })}>
							<Select
								placeholder={intl.formatMessage({ id: 'thongtinthu.khoanthu.chonloaidichvu' })}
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
							<Form.Item
								name='mucThue'
								label={intl.formatMessage({ id: 'thongtinthu.khoanthu.mucthue' })}
								rules={[...rules.required]}
							>
								<InputNumber
									placeholder={intl.formatMessage({ id: 'thongtinthu.khoanthu.nhapmucthue' })}
									addonAfter='%'
									min={0}
									max={100}
									style={{ width: '100%' }}
								/>
							</Form.Item>
						</Col>
					) : null}
				</Row>

				<Row gutter={[12, 0]}>
					<Col span={24} md={12}>
						<Form.Item
							label={intl.formatMessage({ id: 'thongtinthu.khoanthu.donvitinh' })}
							name='unitLabel'
							rules={[...rules.text, ...rules.length(20)]}
						>
							<Input placeholder={intl.formatMessage({ id: 'thongtinthu.khoanthu.nhapdonvitinh' })} />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinthu.khoanthu.xuathoadon' })} name='xuatHoaDon'>
							<Select
								allowClear={record?.xuatHoaDon ? false : true}
								placeholder={intl.formatMessage({ id: 'thongtinthu.khoanthu.chonxuathoadon' })}
								options={Object.values(ELoaiXuatHoaDon).map((item) => ({
									key: item,
									value: item,
									label: item,
								}))}
							/>
						</Form.Item>
					</Col>
					{/* <Col span={24}>
						<Form.Item name='thuocTinhLoc' label={intl.formatMessage({ id: 'thongtinthu.khoanthu.form.doi_tuong_ap_dung' })}>
							<Select
								mode='multiple'
								placeholder={intl.formatMessage({ id: 'thongtinthu.khoanthu.form.chon_doi_tuong_ap_dung' })}
								options={Object.values(EMaDoiTuongApDung)?.map((item) => ({
									key: item,
									value: item,
									label: EDoiTuongApDung[item],
								}))}
								showArrow
							/>
						</Form.Item>
					</Col> */}
				</Row>

				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{!edit
							? intl.formatMessage({ id: 'global.button.themmoi' })
							: intl.formatMessage({ id: 'global.button.luulai' })}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
				</div>
			</Form>
		</Card>
	);
};

export default FormKhoanThu;
