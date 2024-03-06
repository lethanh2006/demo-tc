import MyDatePicker from '@/components/MyDatePicker';
// import SelectDonVi from '@/pages/DanhMuc/DonVi/Select';
// import SelectNhanSuDebounce from '@/pages/ToChucNhanSu/NhanSu/select';
// import { ELoaiHoSo } from '@/services/ToChucNhanSu/constant';

import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Col, Form, Input, Row } from 'antd';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const FormToChucCongViec = (props: {
	onOk: (val: KeHoachNam.IToChucCongViec) => void;
	recCongViec: any;
	setRecCongViec: any;
	getData: () => void;
}) => {
	const [form] = Form.useForm();
	const { onOk, recCongViec, setRecCongViec, getData } = props;
	const { formSubmiting, setVisibleForm, visibleForm, record, putModel, postModel, edit } =
		useModel('kehoachnam.tochuccongviec');
	const { record: recKeHoachHoatDong } = useModel('kehoachnam.kehoachhoatdong');
	// const { danhSach: danhSachCanBo } = useModel('tochucnhansu.nhansu');
	// const { danhSach: danhSachDonVi } = useModel('tochucnhansu.donvi');
	const thoiGianBatDau = Form.useWatch('thoiGianBatDau', form);
	const [caNhanPhoiHop, setCaNhamPhoiHop] = useState<KeHoachNam.TCaNhanPhoiHop[]>();
	const [caNhanPhuTrach, setCanNhanPhuTrach] = useState<KeHoachNam.TCaNhanPhoiHop>();
	const [donViDauMoi, setDonViDauMoi] = useState<KeHoachNam.TDonVi>();
	const [donViPhoiHop, setDonViPhoiHop] = useState<KeHoachNam.TDonVi[]>();

	useEffect(() => {
		if (!visibleForm) {
			resetFieldsForm(form);
		} else if (recCongViec?.index)
			form.setFieldsValue({
				...recCongViec,
				caNhanPhoiHop: recCongViec.caNhanPhoiHop?.map((item: any) => item.nhanSuSsoId),
				caNhanPhuTrach: recCongViec.caNhanPhuTrach.nhanSuSsoId,
				donViDauMoi: recCongViec.donViDauMoi.maDonVi,
				donViPhoiHop: recCongViec.donViPhoiHop?.map((item: any) => item.maDonVi),
			});
		setCaNhamPhoiHop(recCongViec?.caNhanPhoiHop);
		setCanNhanPhuTrach(recCongViec?.caNhanPhuTrach);
		setDonViDauMoi(recCongViec?.donViDauMoi);
		setDonViPhoiHop(recCongViec?.donViPhoiHop);
	}, [visibleForm, recCongViec?.index]);

	const onFinish = async (values: any) => {
		values.caNhanPhoiHop = caNhanPhoiHop;
		values.caNhanPhuTrach = caNhanPhuTrach;
		values.donViDauMoi = donViDauMoi;
		values.donViPhoiHop = donViPhoiHop;

		if (!record?._id) {
			onOk(values);
		} else {
			if (edit) {
				putModel(record?._id ?? '', values, getData)
					.then()
					.catch((err) => console.log(err));
			} else {
				postModel({ ...values, keHoachHoatDongNamId: recKeHoachHoatDong?._id }, getData)
					.then()
					.catch((err) => console.log(err));
			}
		}
	};

	return (
		<Form onFinish={onFinish} form={form} layout='vertical'>
			<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
				<Col xs={24}>
					<Form.Item name='ten' label='Tên công việc' rules={[...rules.required]}>
						<Input placeholder='Nhập tên công việc' />
					</Form.Item>
				</Col>
				<Col xs={24}>
					<Form.Item name='donViDauMoi' label='Đơn vị đầu mối' rules={[...rules.required]}>
						{/* <SelectDonVi
							onChange={(val) => {
								const data = danhSachDonVi?.find((item) => item.maDonVi === val);
								if (data) {
									setDonViDauMoi({
										maDonVi: data.maDonVi,
										tenDonVi: data.ten,
									});
								}
							}}
						/> */}
					</Form.Item>
				</Col>
				<Col xs={24}>
					<Form.Item name='caNhanPhuTrach' label='Cá nhân phụ trách nhiệm vụ' rules={[...rules.required]}>
						{/* <SelectNhanSuDebounce
							condition={{ loaiHoSo: ELoaiHoSo.CAN_BO }}
							onChange={(val) => {
								const data = danhSachCanBo?.find((item) => item.ssoId === val);
								if (data) {
									setCanNhanPhuTrach({
										nhanSuSsoId: data.ssoId,
										ten: data.hoTen ?? data.ten,
										maCanBo: data.maCanBo,
									});
								}
							}}
						/> */}
					</Form.Item>
				</Col>
				<Col xs={24}>
					<Form.Item name='donViPhoiHop' label='Đơn vị phối hợp' rules={[...rules.required]}>
						{/* <SelectDonVi
							multiple
							onChange={(val) => {
								const data = danhSachDonVi
									?.filter((item) => val?.includes(item?.maDonVi))
									?.map((item) => {
										return {
											tenDonVi: item?.ten,
											maDonVi: item?.maDonVi,
										};
									});
								setDonViPhoiHop(data);
							}}
						/> */}
					</Form.Item>
				</Col>
				<Col xs={24}>
					<Form.Item name='caNhanPhoiHop' label='Cá nhân phối hợp nhiệm vụ' rules={[...rules.required]}>
						{/* <SelectNhanSuDebounce
							condition={{ loaiHoSo: ELoaiHoSo.CAN_BO }}
							multiple
							onChange={(val) => {
								const data = danhSachCanBo
									?.filter((item) => val?.includes(item?.ssoId))
									?.map((item) => {
										return {
											nhanSuSsoId: item.ssoId,
											ten: item.hoTen,
											maCanBo: item.maCanBo,
										};
									});
								setCaNhamPhoiHop(data as KeHoachNam.TCaNhanPhoiHop[]);
							}}
						/> */}
					</Form.Item>
				</Col>
				<Col xs={24} md={12}>
					<Form.Item name='thoiGianBatDau' label='Thời gian bắt đầu' rules={[...rules.required]}>
						<MyDatePicker
							onChange={(val) => {
								form.validateFields(['thoiGianKetThuc']);
							}}
						/>
					</Form.Item>
				</Col>
				<Col xs={24} md={12}>
					<Form.Item
						name='thoiGianKetThuc'
						label='Thời gian kết thúc'
						rules={[...rules.required, ...rules.sauNgay(thoiGianBatDau, 'Thời gian bắt đầu')]}
					>
						<MyDatePicker disabledDate={(cur) => moment(cur).isBefore(thoiGianBatDau)} />
					</Form.Item>
				</Col>
				<Col xs={24}>
					<Form.Item name='yeuCauCanDat' label='Yêu cầu, kết quả chính cần đạt' rules={[...rules.required]}>
						<Input.TextArea placeholder='Nhập yêu cầu , kết quả chính cần đạt' rows={3} />
					</Form.Item>
				</Col>
			</Row>

			<div className='form-footer'>
				<Button loading={formSubmiting} htmlType='submit' type='primary'>
					{!recCongViec?.index ? 'Thêm mới ' : 'Lưu lại'}
				</Button>
				<Button onClick={() => (setVisibleForm(false), setRecCongViec(''))}>Hủy</Button>
			</div>
		</Form>
	);
};

export default FormToChucCongViec;
