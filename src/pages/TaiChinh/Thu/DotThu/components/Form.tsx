import MyDateRangePicker from '@/components/MyDatePicker/RangePicker';
import SelectUuDai from '@/pages/DanhMuc/UuDaiThanhToan/components/Select';
import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';
import rules from '@/utils/rules';
import { blobToBase64, resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, Input, Row } from 'antd';
import moment from 'moment';
import { useEffect } from 'react';
import { useModel } from 'umi';
import SelectKhoanThu from '../../KhoanThu/components/Select';
import SelectMucThu from '../../MucThu/components/Select';
import SelectNguonThu from '../../NguonThu/components/Select';

const FormDotThu = (props: any) => {
	const [form] = Form.useForm();
	const { record, setVisibleForm, edit, postModel, putModel, formSubmiting, visibleForm } = useModel('thu.dotthu');
	const title: string = props.title;
	const danhSachMaNguonThu = Form.useWatch('danhSachMaNguonThu', form);
	const danhSachMaKhoanThu = Form.useWatch('danhSachMaKhoanThu', form);

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record?._id)
			form.setFieldsValue({
				...record,
				thoiGian:
					record?.thoiGianBatDau && record?.thoiGianKetThuc
						? [moment(record?.thoiGianBatDau), moment(record?.thoiGianKetThuc)]
						: [],
				danhSachMaNguonThu: record?.danhSachNguonThu?.map((item) => item.ma) ?? [],
				danhSachMaKhoanThu: record?.danhSachKhoanThu?.map((item) => item.ma) ?? [],
				danhSachMaMucThu: record?.danhSachMucThu?.map((item) => item.ma) ?? [],
				maUuDaiList: record.uuDaiList?.map((item) => item.maUuDai) ?? [],
			});
	}, [record?._id, visibleForm]);

	const onFinish = async (values: DotThu.IRecord & { thoiGian: string[]; urlFile: any; maUuDaiList: string[] }) => {
		const { urlFile, thoiGian, ...val } = values;
		const fileBase64 = urlFile?.fileList?.length ? await blobToBase64(urlFile.fileList[0].originFileObj) : undefined;

		const payload = {
			...record,
			...val,
			fileBase64,
			kichHoat: true,
			thoiGianBatDau: values.thoiGian[0],
			thoiGianKetThuc: values.thoiGian[1],
			uuDaiList: val.maUuDaiList?.map((maUuDai) => ({ maUuDai })),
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
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24}>
						<Form.Item
							name='tenDot'
							label='Tên đợt thu'
							rules={[...rules.required, ...rules.text, ...rules.length(250)]}
						>
							<Input placeholder='Nhập tên đợt thu' />
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item name='thoiGian' label='Thời gian' rules={[...rules.required]}>
							<MyDateRangePicker
								showTime={{ showHour: true, showMinute: true, minuteStep: 15 }}
								format='HH:mm DD/MM/YYYY'
							/>
						</Form.Item>
					</Col>

					<Col span={24}>
						<Form.Item name='danhSachMaNguonThu' label='Nguồn thu'>
							<SelectNguonThu
								multiple
								selectMa
								onChange={() => {
									form.setFieldsValue({ danhSachMaKhoanThu: [], danhSachMaMucThu: [] });
								}}
								allowClear
							/>
						</Form.Item>
					</Col>

					<Col span={24}>
						<Form.Item name='danhSachMaKhoanThu' label='Loại khoản thu'>
							<SelectKhoanThu
								multiple
								selectMa
								onChange={() => {
									form.setFieldsValue({ danhSachMaMucThu: [] });
								}}
								filters={{ nguonThus: danhSachMaNguonThu }}
								allowClear
							/>
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item name='danhSachMaMucThu' label='Mức thu'>
							<SelectMucThu
								multiple
								selectMa
								filters={{ khoanThus: danhSachMaKhoanThu }}
								hasCreate={false}
								allowClear
							/>
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item name='maUuDaiList' label='Ưu đãi áp dụng'>
							<SelectUuDai multiple selectMa allowClear />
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

export default FormDotThu;
