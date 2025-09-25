import { AutoCompleteCanBo } from '@/pages/ToChucNhanSu/NhanSu/Select';
import { SettingKey } from '@/services/Setting/constants';
import { ThongTinNhanSu } from '@/services/ToChucNhanSu/NhanSu/typings';
import dayjs from '@/utils/dayjs';
import { inputFormat, inputFormatLamTron, inputParse, resetFieldsForm } from '@/utils/utils';
import { InfoCircleOutlined } from '@ant-design/icons';
import { Button, Card, Col, Divider, Form, Input, InputNumber, Row } from 'antd';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const FormThemMoi = (props: { getData?: () => void }) => {
	const { fetchSettingMapModel, settingMap } = useModel('danhmuc.loaibangluong');
	const { getData } = props;
	const { edit, isView, setVisibleForm, visibleForm, record, putModel, postModel, formSubmiting } = useModel(
		'tochucnhansu.phucap.phucaphocvien',
	);
	const [luongCoBan, setLuongCoBan] = useState<number>(0);

	const [form] = Form.useForm();

	const heSoLuong = Form.useWatch('heSoLuong', form);
	const heSoPhuCap = Form.useWatch('heSoPhuCap', form);
	const luongHeSo = Form.useWatch('luongHeSo', form);
	const tienPhuCap = Form.useWatch('tienPhuCap', form);
	const soThangDuocHuong = Form.useWatch('soThangDuocHuong', form);
	const tyLe = Form.useWatch('tyLe', form);
	const truyLinh = Form.useWatch('truyLinh', form);

	const getDataDinhMuc = () => {
		fetchSettingMapModel(SettingKey.LUONG_CO_BAN).then(() => {
			// form.setFieldsValue({ dinhMuc: settingMap?.PHU_CAP_AN_TRUA?.value?.dinhMuc });
			setLuongCoBan(settingMap?.LUONG_CO_BAN?.value);
		});
	};

	const onFinish = _.debounce(async (values: any) => {
		try {
			delete values?.canBo;
			const payload = { ...values };
			if (edit) {
				putModel(record?._id ?? '', { ...payload }, getData);
			} else {
				postModel({ ...payload, nam: dayjs().year(), thang: dayjs().month() + 1 }, getData);
			}
		} catch (e) {
			console.log(e);
		}
	}, 200);

	// useEffect(() => {
	// 	if (heSoLuong || heSoPhuCap) {
	// 		form.setFieldsValue({ luongHeSo: heSoLuong * luongCoBan, tienPhuCap: heSoPhuCap * luongCoBan });
	// 	}
	// }, [heSoLuong, heSoPhuCap]);

	// useEffect(() => {
	// 	if (luongHeSo || tienPhuCap) {
	// 		form.setFieldsValue({ thanhTien: (tienPhuCap + luongHeSo) * tyLe * soThangDuocHuong });
	// 	}
	// }, [luongHeSo, tienPhuCap, tyLe, soThangDuocHuong]);

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record) form.setFieldsValue({ ...record, canBo: record?.maCanBo });
	}, [record, visibleForm]);

	useEffect(() => {
		if (!settingMap?.LUONG_CO_BAN?.value) getDataDinhMuc();
		else setLuongCoBan(settingMap?.LUONG_CO_BAN?.value);
	}, [edit, isView, visibleForm]);

	useEffect(() => {
		if (truyLinh !== undefined) {
			form.setFieldsValue({
				thanhTien: Math.round((record?.thanhTien ?? 0) - record?.truyLinh + truyLinh),
			});
		}
	}, [truyLinh, record]);

	return (
		<Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
			<Form id={'FormPCAnTrua'} onFinish={onFinish} layout={'vertical'} form={form}>
				<Row gutter={[12, 0]}>
					<Col sm={24} xl={12}>
						<Form.Item name={'ssoId'} hidden />
						<Form.Item name={'maCanBo'} hidden />
						<Form.Item name={'canBo'} label={'Mã cán bộ'}>
							<AutoCompleteCanBo
								disabled={isView || edit}
								onChange={(value, option) => {
									const rawData: ThongTinNhanSu.IRecord = option?.rawData as ThongTinNhanSu.IRecord;
									form.setFieldsValue({
										hoTen: rawData?.hoTen,
										ssoId: rawData?.ssoId,
										tenDonVi: rawData?.donViChinh?.ten,
										idDonVi: rawData?.donViChinh?._id,
										maCanBo: rawData?.maCanBo,
									});
								}}
							/>
						</Form.Item>
					</Col>
					<Col sm={24} xl={12}>
						<Form.Item name={'hoTen'} label={'Họ và tên'}>
							<Input disabled placeholder={'Họ và tên'} />
						</Form.Item>
					</Col>
					<Col sm={24} xl={12}>
						<Form.Item name={'idDonVi'} hidden />
						<Form.Item name={'tenDonVi'} label={'Đơn vị'}>
							<Input disabled placeholder={'Đơn vị'} />
						</Form.Item>
					</Col>
					<Divider orientation={'left'}>Lương ngạch bậc</Divider>
					<Col sm={24} xl={12}>
						<Form.Item name={'heSoLuong'} label={'Hệ số (1)'}>
							<InputNumber
								disabled
								style={{ width: '100%' }}
								formatter={inputFormat}
								parser={inputParse}
								placeholder={'Hệ số'}
							/>
						</Form.Item>
					</Col>
					<Col sm={24} xl={12}>
						<Form.Item
							name={'luongHeSo'}
							label={'Thành tiền (2)'}
							tooltip={{
								title: <div>Hệ số * Lương cơ sở</div>,
								icon: <InfoCircleOutlined />,
							}}
						>
							<InputNumber
								disabled={true}
								style={{ width: '100%' }}
								formatter={inputFormat}
								// parser={inputParse}
								min={0}
								step={0.1}
								placeholder={'Thành tiền'}
							/>
						</Form.Item>
					</Col>
					<Divider orientation={'left'}>Phụ cấp chức vụ</Divider>
					<Col sm={24} xl={12}>
						<Form.Item name={'heSoPhuCap'} label={'Hệ số (3)'}>
							<InputNumber
								disabled
								style={{ width: '100%' }}
								formatter={inputFormat}
								parser={inputParse}
								placeholder={'Hệ số'}
							/>
						</Form.Item>
					</Col>
					<Col sm={24} xl={12}>
						<Form.Item
							name={'tienPhuCap'}
							label={'Thành tiền (4)'}
							tooltip={{
								title: <div>Hệ số * Lương cơ sở</div>,
								icon: <InfoCircleOutlined />,
							}}
						>
							<InputNumber
								disabled={true}
								style={{ width: '100%' }}
								formatter={inputFormat}
								// parser={inputParse}
								min={0}
								step={0.1}
								placeholder={'Thành tiền'}
							/>
						</Form.Item>
					</Col>

					<Col sm={24} xl={12}>
						<Form.Item name={'tyLe'} label={'Phụ cấp Học viện(Tỷ lệ)(5)'}>
							<InputNumber
								disabled
								style={{ width: '100%' }}
								formatter={inputFormat}
								// parser={inputParse}
								min={0}
								max={100}
								step={0.1}
								placeholder={'phụ cấp Học viện(Tỷ lệ)(%)'}
							/>
						</Form.Item>
					</Col>
					<Col sm={24} xl={12}>
						<Form.Item name={'soThangDuocHuong'} label={'Số tháng được hưởng(6)'}>
							<InputNumber
								disabled
								style={{ width: '100%' }}
								formatter={inputFormatLamTron}
								// parser={inputParse}
								min={0}
								max={100}
								step={0.1}
								placeholder={'Số tháng được hưởng'}
							/>
						</Form.Item>
					</Col>
					<Col sm={24} xl={12}>
						<Form.Item name={'truyLinh'} label={'Truy lĩnh'}>
							<InputNumber
								disabled={isView}
								style={{ width: '100%' }}
								formatter={inputFormat}
								parser={inputParse}
								placeholder={'Truy lĩnh'}
							/>
						</Form.Item>
					</Col>
					<Col sm={24} xl={12}>
						<Form.Item
							name={'thanhTien'}
							label={'Tổng tiền'}
							tooltip={{
								title: <div>(Lương ngạch bậc + Phụ cấp chức vụ) * Phụ cấp học viện * Số tháng được hưởng</div>,
								icon: <InfoCircleOutlined />,
							}}
						>
							<InputNumber
								disabled
								style={{ width: '100%' }}
								formatter={inputFormat}
								parser={inputParse}
								placeholder={'Thành tiền'}
							/>
						</Form.Item>
					</Col>
					<Col sm={24} xl={24}>
						<Form.Item name={'ghiChu'} label={'Ghi chú'}>
							<Input.TextArea disabled={isView} rows={3} placeholder={'Ghi chú'} />
						</Form.Item>
					</Col>
				</Row>
			</Form>
			<div style={{ textAlign: 'center', marginTop: 24 }}>
				{!isView && (
					<Button
						disabled={formSubmiting}
						form='FormPCAnTrua'
						style={{ marginRight: 8 }}
						htmlType='submit'
						type='primary'
					>
						{!edit ? 'Thêm mới ' : 'Lưu lại'}
					</Button>
				)}
				<Button
					onClick={() => {
						setVisibleForm(false);
						resetFieldsForm(form);
					}}
				>
					Đóng
				</Button>
			</div>
		</Card>
	);
};
export default FormThemMoi;
