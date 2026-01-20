import type { ChiTietChi } from '@/services/TaiChinh/Chi/ChiTietChi/typings';
import rules from '@/utils/rules';
import { Button, Card, Col, Form, Input, Row } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';
import TableDanhSachKhoanChi from './TableDanhSachKhoanChi';

const FormChiTietChi = () => {
	const intl = useIntl();
	const [form] = Form.useForm();
	const { postModel, putChiTietChiModel, getModel, record, edit, setVisibleForm, formSubmiting } =
		useModel('chi.chitietchi');

	useEffect(() => {
		if (record?._id) form.setFieldsValue(record);
		else form.resetFields();
	}, [record?._id]);

	const onFinish = async (values: ChiTietChi.Record) => {
		const payload: any = {
			...record,
			...values,
		};

		payload.danhSachSanPham?.forEach((item: ChiTietChi.IThongTinSanPham, index: number) => {
			payload.danhSachSanPham[index].nguonChi = item?.nguonChi?._id;
			payload.danhSachSanPham[index].khoanChi = item?.khoanChi?._id;
			payload.danhSachSanPham[index].mucChi = item?.mucChi?._id;
		});

		if (edit) {
			putChiTietChiModel(record?.ma ?? '', payload)
				.then()
				.catch((er) => console.log(er));
		} else
			postModel(payload, getModel)
				.then(() => form.resetFields())
				.catch((er) => console.log(er));
	};

	return (
		<Card
			title={
				edit
					? intl.formatMessage({ id: 'global.button.chinhsua' })
					: intl.formatMessage({ id: 'global.button.themmoi' })
			}
		>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col xs={12}>
						<Form.Item
							name={['khachHang', 'hoTen']}
							label={intl.formatMessage({ id: 'thongtinchi.chitietchi.hovaten' })}
							rules={[...rules.required]}
						>
							<Input placeholder={intl.formatMessage({ id: 'thongtinchi.chitietchi.hovatenplaceholder' })} />
						</Form.Item>
					</Col>
					<Col xs={12}>
						<Form.Item
							name={['khachHang', 'maKhachHang']}
							label={intl.formatMessage({ id: 'thongtinchi.chitietchi.masinhvien' })}
							rules={[...rules.required]}
						>
							<Input placeholder={intl.formatMessage({ id: 'thongtinchi.chitietchi.masinhvien' })} />
						</Form.Item>
					</Col>
					<Col xs={12}>
						<Form.Item
							name={['khachHang', 'cmtCccd']}
							label={intl.formatMessage({ id: 'thongtinchi.chitietchi.socccd' })}
							rules={[...rules.CMND]}
						>
							<Input placeholder={intl.formatMessage({ id: 'thongtinchi.chitietchi.socccd' })} />
						</Form.Item>
					</Col>
					<Col xs={12}>
						<Form.Item
							name={['khachHang', 'soDienThoai']}
							label={intl.formatMessage({ id: 'thongtinchi.chitietchi.sodienthoai' })}
							rules={[...rules.soDienThoai]}
						>
							<Input placeholder={intl.formatMessage({ id: 'thongtinchi.chitietchi.sodienthoai' })} />
						</Form.Item>
					</Col>

					<Col xs={24}>
						<Form.Item
							name='danhSachSanPham'
							label={intl.formatMessage({ id: 'thongtinchi.chitietchi.chitiet' })}
							rules={[...rules.required]}
						>
							<TableDanhSachKhoanChi />
						</Form.Item>
					</Col>
					<Col xs={24}>
						<Form.Item name='moTa' label={intl.formatMessage({ id: 'thongtinchi.chitietchi.mota' })}>
							<Input.TextArea rows={3} />
						</Form.Item>
					</Col>
				</Row>

				<Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
					<Button loading={formSubmiting} style={{ marginRight: 8 }} htmlType='submit' type='primary'>
						{!edit
							? intl.formatMessage({ id: 'thongtinchi.chitietchi.themchitietchi' })
							: intl.formatMessage({ id: 'global.button.luulai' })}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.dong' })}</Button>
				</Form.Item>
			</Form>
		</Card>
	);
};

export default FormChiTietChi;
