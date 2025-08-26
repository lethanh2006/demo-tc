import MyDateRangePicker from '@/components/MyDatePicker/RangePicker';
import useCheckAccess from '@/hooks/useCheckAccess';
import SelectPhanVungDuLieu from '@/pages/Core/PhanVungDuLieu/Select';
import SelectPhanVungCuaToi from '@/pages/Core/PhanVungUser/Select';
import SelectHinhThucThanhToan from '@/pages/DanhMuc/HinhThucThanhToan/components/Select';
import SelectHocKy from '@/pages/DaoTao/HocKy/Select';
import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';
import rules from '@/utils/rules';
import { blobToBase64, resetFieldsForm } from '@/utils/utils';
import { Button, Checkbox, Col, Form, Input, Row } from 'antd';
import moment from 'moment';
import { useEffect } from 'react';
import { useModel } from 'umi';
import SelectKhoanThu from '../../KhoanThu/components/Select';
import SelectMucThu from '../../MucThu/components/Select';
import SelectNguonThu from '../../NguonThu/components/Select';

const FormDotThu = (props: { afterAddNew: (rec: DotThu.IRecord) => void; getData?: () => void }) => {
	const [form] = Form.useForm();
	const { record, setVisibleForm, edit, postModel, putModel, formSubmiting, visibleForm, setRecord, setEdit } =
		useModel('thu.dotthu');
	const { danhSach: dsNguonThu } = useModel('thu.nguonthu');
	const { danhSach: dsKhoanThu } = useModel('thu.khoanthu');
	const { danhSach: dsMucThu } = useModel('thu.mucthu');

	const danhSachMaNguonThu = Form.useWatch('danhSachMaNguonThu', form);
	const danhSachMaKhoanThu = Form.useWatch('danhSachMaKhoanThu', form);
	const { afterAddNew, getData } = props;
	const allPhanVung = useCheckAccess('tai-chinh|all-partition');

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
			});
	}, [record?._id, visibleForm]);

	const onFinish = async (values: DotThu.IRecord & { thoiGian: string[]; urlFile: any }) => {
		const { urlFile, thoiGian, ...val } = values;
		const fileBase64 = urlFile?.fileList?.length ? await blobToBase64(urlFile.fileList[0].originFileObj) : undefined;

		const payload = {
			...record,
			...val,
			fileBase64,
			thoiGianBatDau: thoiGian?.[0] || null,
			thoiGianKetThuc: thoiGian?.[1] || null,
			danhSachNguonThu: (val.danhSachMaNguonThu || []).map((ma) => dsNguonThu.find((x) => x.ma === ma)).filter(Boolean),
			danhSachKhoanThu: (val.danhSachMaKhoanThu || []).map((ma) => dsKhoanThu.find((x) => x.ma === ma)).filter(Boolean),
			danhSachMucThu: (val.danhSachMaMucThu || []).map((ma) => dsMucThu.find((x) => x.ma === ma)).filter(Boolean),
		};
		console.log('🚀 ~ onFinish ~ payload:', payload);

		// if (edit) {
		// 	putModel(record?._id ?? '', payload as any, getData, undefined, false)
		// 		.then()
		// 		.catch((er) => console.log(er));
		// } else
		// 	postModel(payload as any, getData, false)
		// 		.then((rec) => {
		// 			setRecord(rec);
		// 			setEdit(true);
		// 			if (afterAddNew) afterAddNew(rec);
		// 		})
		// 		.catch((er) => console.log(er));
	};

	return (
		<Form onFinish={onFinish} form={form} layout='vertical'>
			<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
				<Col span={24}>
					<Form.Item name='tenDot' label='Tên đợt thu' rules={[...rules.required, ...rules.text, ...rules.length(150)]}>
						<Input placeholder='Nhập tên đợt thu' />
					</Form.Item>
				</Col>

				<Col span={24} md={12}>
					<Form.Item name='maHocKy' label='Kỳ học' rules={[...rules.required]}>
						<SelectHocKy selectMa />
					</Form.Item>
				</Col>
				<Col span={24} md={12}>
					<Form.Item name='thoiGian' label='Thời gian thu'>
						<MyDateRangePicker
							showTime={{ showHour: true, showMinute: true, minuteStep: 15 }}
							format='HH:mm DD/MM/YYYY'
							allowClear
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
						<SelectMucThu multiple selectMa filters={{ khoanThus: danhSachMaKhoanThu }} hasCreate={false} allowClear />
					</Form.Item>
				</Col>

				<Col span={24} md={12}>
					<Form.Item name='kenhThanhToanId' label='Hình thức thanh toán KTM' rules={[...rules.required]}>
						<SelectHinhThucThanhToan />
					</Form.Item>
				</Col>
				<Col span={24} md={12}>
					<Form.Item
						name='dataPartitionCode'
						label='Phân vùng dữ liệu'
						rules={allPhanVung ? undefined : [...rules.required]}
					>
						{allPhanVung ? <SelectPhanVungDuLieu hideAll allowClear /> : <SelectPhanVungCuaToi hideAll hasDefault />}
					</Form.Item>
				</Col>

				<Col span={24} md={12}>
					<Form.Item name='suDungVi' label='' valuePropName='checked'>
						<Checkbox>Cho phép sinh viên sử dụng số dư ví để thanh toán?</Checkbox>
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
	);
};

export default FormDotThu;
