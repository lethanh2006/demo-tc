import type { KhoanChi } from '@/services/TaiChinh/Chi/KhoanChi/typings';
import {
	EDinhKy,
	EDoiTuongApDung,
	EDoiTuongApDungCanBo,
	EMaDoiTuongApDung,
	EMaDoiTuongApDungCanBo,
	EPhamViKhoanChi,
} from '@/services/TaiChinh/constant';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Checkbox, Col, Form, Input, Row, Select } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';
import SelectNguonChi from '../../TaiChinhNguonChi/components/SelectnguonChi';

const FormKhoanChi = () => {
	const [form] = Form.useForm();
	const { postModel, putModel, record, edit, setVisibleForm, formSubmiting, visibleForm } = useModel('chi.khoanchi');
	const phamVi: EPhamViKhoanChi = Form.useWatch('phamVi', form);

	useEffect(() => {
		if (!visibleForm) {
			resetFieldsForm(form);
		} else if (record?._id) form.setFieldsValue(record);
	}, [record?._id, visibleForm]);

	const onFinish = async (values: KhoanChi.IRecord) => {
		if (edit) {
			putModel(record?._id ?? '', values)
				.then()
				.catch((er) => console.log(er));
		} else
			postModel({ ...values, kichHoat: true })
				.then()
				.catch((er) => console.log(er));
	};

	return (
		<Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col xs={24}>
						<Form.Item
							name='ten'
							label='Tên khoản chi'
							rules={[...rules.required, ...rules.text, ...rules.length(250)]}
						>
							<Input placeholder='Tên khoản chi' />
						</Form.Item>
					</Col>
					<Col xs={12}>
						<Form.Item name='ma' label='Mã khoản chi' rules={[...rules.required, ...rules.text, ...rules.length(20)]}>
							<Input placeholder='Mã khoản chi' />
						</Form.Item>
					</Col>
					<Col xs={12}>
						<Form.Item name='chiTheoDot' valuePropName='checked' label=' '>
							<Checkbox>Chi theo đợt</Checkbox>
						</Form.Item>
					</Col>
					<Col xs={24}>
						<Form.Item name='donViKhoanChi' label='Đơn vị khoản chi' rules={[...rules.text]}>
							<Input placeholder='Nhập đơn vị khoản chi' />
						</Form.Item>
					</Col>
					<Col xs={24}>
						<Form.Item name='maNguonChi' label='Nguồn chi' rules={[...rules.required]}>
							<SelectNguonChi selectMa />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item name='dinhKy' label='Định kỳ'>
							<Select
								placeholder='Định kỳ'
								allowClear
								options={Object.values(EDinhKy)?.map((item) => ({
									key: item,
									value: item,
									label: `Theo ${item.toLowerCase()}`,
								}))}
							/>
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item
							initialValue={EPhamViKhoanChi.SINH_VIEN}
							name='phamVi'
							label='Phạm vi'
							rules={[...rules.required]}
						>
							<Select
								placeholder='Phạm vi'
								options={Object.values(EPhamViKhoanChi)?.map((item) => ({
									key: item,
									value: item,
									label: item,
								}))}
							/>
						</Form.Item>
					</Col>
					<Col xs={24}>
						<Form.Item name='thuocTinhLoc' label='Đối tượng áp dụng' rules={[...rules.required]}>
							{phamVi === EPhamViKhoanChi.SINH_VIEN ? (
								<Select
									mode='multiple'
									placeholder='Đối tượng áp dụng'
									options={Object.values(EMaDoiTuongApDung)
										?.filter((item) => item !== EMaDoiTuongApDung.HOC_KY)
										?.map((item) => ({
											key: item,
											value: item,
											label: EDoiTuongApDung[item],
										}))}
								/>
							) : (
								<Select
									mode='multiple'
									placeholder='Đối tượng áp dụng'
									options={Object.values(EMaDoiTuongApDungCanBo)?.map((item) => ({
										key: item,
										value: item,
										label: EDoiTuongApDungCanBo[item],
									}))}
								/>
							)}
						</Form.Item>
					</Col>
				</Row>

				<Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
					<Button loading={formSubmiting} style={{ marginRight: 8 }} htmlType='submit' type='primary'>
						{!edit ? 'Thêm khoản chi' : 'Lưu lại'}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>Đóng</Button>
				</Form.Item>
			</Form>
		</Card>
	);
};

export default FormKhoanChi;
