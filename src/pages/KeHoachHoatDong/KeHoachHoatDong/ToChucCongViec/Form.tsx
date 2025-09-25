import MyDatePicker from '@/components/MyDatePicker';
// import SelectDonVi from '@/pages/DanhMuc/DonVi/Select';
// import SelectNhanSuDebounce from '@/pages/ToChucNhanSu/NhanSu/select';
// import { ELoaiHoSo } from '@/services/ToChucNhanSu/constant';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import dayjs from '@/utils/dayjs';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Col, Descriptions, Form, Input, Row } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const FormToChucCongViec = (props: { onOk: (val: KeHoachNam.IToChucCongViec) => void; getData: () => void }) => {
	const [form] = Form.useForm();
	const { onOk, getData } = props;
	const { formSubmiting, setVisibleForm, visibleForm, record, putModel, postModel, edit, isView } =
		useModel('kehoachnam.tochuccongviec');
	const { record: recKeHoachHoatDong } = useModel('kehoachnam.kehoachhoatdong');
	// const { danhSach: danhSachCanBo } = useModel('tochucnhansu.nhansu');
	// const { danhSach: danhSachDonVi } = useModel('danhmuc.donvi');
	const thoiGianBatDau = Form.useWatch('thoiGianBatDau', form);
	const [caNhanPhoiHop, setCaNhamPhoiHop] = useState<KeHoachNam.TCaNhanPhoiHop[]>();
	const [caNhanPhuTrach, setCanNhanPhuTrach] = useState<KeHoachNam.TCaNhanPhoiHop>();
	const [donViDauMoi, setDonViDauMoi] = useState<KeHoachNam.TDonVi>();
	const [donViPhoiHop, setDonViPhoiHop] = useState<KeHoachNam.TDonVi[]>();

	useEffect(() => {
		if (!visibleForm) {
			resetFieldsForm(form);
		} else if (edit && record?.index)
			form.setFieldsValue({
				...record,
				caNhanPhoiHop: record.caNhanPhoiHop?.map((item: any) => item.nhanSuSsoId),
				caNhanPhuTrach: record.caNhanPhuTrach?.nhanSuSsoId,
				donViDauMoi: record.donViDauMoi?.maDonVi,
				donViPhoiHop: record.donViPhoiHop?.map((item: any) => item.maDonVi),
			});
		setCaNhamPhoiHop(record?.caNhanPhoiHop);
		setCanNhanPhuTrach(record?.caNhanPhuTrach);
		setDonViDauMoi(record?.donViDauMoi);
		setDonViPhoiHop(record?.donViPhoiHop);
	}, [visibleForm, record?.index]);

	const onFinish = async (values: any) => {
		values.caNhanPhoiHop = caNhanPhoiHop;
		values.caNhanPhuTrach = caNhanPhuTrach;
		values.donViDauMoi = donViDauMoi;
		values.donViPhoiHop = donViPhoiHop;

		if (!recKeHoachHoatDong?._id) {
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
				{isView ? (
					<>
						<Descriptions column={{ xs: 1, sm: 1, md: 2 }}>
							<Descriptions.Item label='Tên công việc'>{record?.ten ?? '--'}</Descriptions.Item>
							<Descriptions.Item label='Cá nhân phụ trách'>{record?.caNhanPhuTrach?.ten ?? '--'}</Descriptions.Item>
							<Descriptions.Item label='Đơn vị đầu mối' span={2}>
								{record?.donViDauMoi?.tenDonVi ?? '--'}
							</Descriptions.Item>
							<Descriptions.Item label='Đơn vị phối hợp' span={2}>
								{record?.donViPhoiHop?.map((item: any) => item?.tenDonVi).join(', ') ?? '--'}
							</Descriptions.Item>
							<Descriptions.Item label='Cá nhân phối hợp' span={2}>
								{record?.caNhanPhoiHop?.map((item: any) => item?.ten).join(', ') ?? '--'}
							</Descriptions.Item>
							<Descriptions.Item label='Thời gian bắt đầu'>
								{record?.thoiGianBatDau ? dayjs(record?.thoiGianBatDau).format('DD/MM/YYYY') : '--'}
							</Descriptions.Item>
							<Descriptions.Item label='Thời gian kết thúc'>
								{record?.thoiGianKetThuc ? dayjs(record?.thoiGianKetThuc).format('DD/MM/YYYY') : '--'}
							</Descriptions.Item>
							<Descriptions.Item label='Yêu cầu, kết quả chính cần đạt' span={2}>
								{record?.thongTinYeuCauCanDat?.map((item) => item?.yeuCauCanDat).join(', ') ?? '--'}
							</Descriptions.Item>
						</Descriptions>
					</>
				) : (
					<>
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
									fieldValue='maDonVi'
								/> */}
							</Form.Item>
						</Col>
						<Col xs={24}>
							<Form.Item name='caNhanPhuTrach' label='Cá nhân phụ trách nhiệm vụ'>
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
							<Form.Item name='donViPhoiHop' label='Đơn vị phối hợp'>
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
									fieldValue='maDonVi'
								/> */}
							</Form.Item>
						</Col>
						<Col xs={24}>
							<Form.Item name='caNhanPhoiHop' label='Cá nhân phối hợp nhiệm vụ'>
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
							<Form.Item name='thoiGianBatDau' label='Thời gian bắt đầu'>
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
								<MyDatePicker disabledDate={(cur) => dayjs(cur).isBefore(thoiGianBatDau)} />
							</Form.Item>
						</Col>
						<Col xs={24}>
							<div className='fw500' style={{ marginBottom: 8 }}>
								Yêu cầu, kết quả chính cần đạt
							</div>
							<Form.List
								name='thongTinYeuCauCanDat'
								rules={[
									{
										validator: async (_, yeuCauCanDat) => {
											if (!yeuCauCanDat || yeuCauCanDat.length < 1) {
												return Promise.reject(new Error('Ít nhất một yêu cầu kết quả'));
											}
										},
									},
								]}
							>
								{(fields, { add, remove }, { errors }) => (
									<>
										{fields.map((field, index) => (
											<Row gutter={[12, 12]} key={field.key}>
												<Col span={21}>
													<Form.Item name={[index, 'yeuCauCanDat']} rules={[...rules.required]}>
														<Input disabled={isView} placeholder='Nhập yêu cầu, kết quả cần đạt' />
													</Form.Item>
												</Col>
												<Col span={3}>
													<Button
														disabled={isView}
														danger
														type='link'
														title='Xóa yêu cầu'
														icon={<DeleteOutlined />}
														onClick={() => remove(field.name)}
													/>
												</Col>
												<Form.ErrorList errors={errors} />
											</Row>
										))}
										<Form.ErrorList errors={errors} />
										<Button disabled={isView} onClick={() => add()} icon={<PlusOutlined />} size='small' type='default'>
											Thêm yêu cầu
										</Button>
									</>
								)}
							</Form.List>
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

export default FormToChucCongViec;
