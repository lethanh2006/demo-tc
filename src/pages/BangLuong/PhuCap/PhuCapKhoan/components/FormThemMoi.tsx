import { Button, Card, Col, Form, Input, InputNumber, Row } from 'antd';
import { useModel } from 'umi';
import { inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import { useEffect } from 'react';
import { AutoCompleteCanBo } from '@/pages/ToChucNhanSu/NhanSu/Select';
import { ThongTinNhanSu } from '@/services/ToChucNhanSu/NhanSu/typings';
import { SettingKey } from '@/services/Setting/constants';
import moment from 'moment';
import TablePhuCapKhoan from '@/pages/BangLuong/PhuCap/PhuCapKhoan/components/TablePhuCapKhoan';

const FormThemMoi = () => {
	const { fetchSettingMapModel, settingMap } = useModel('danhmuc.loaibangluong');
	const { edit, isView, setVisibleForm, visibleForm, record, putModel, postModel } = useModel(
		'tochucnhansu.phucap.phucapkhoan',
	);

	const [form] = Form.useForm();

	const tyLe = Form.useWatch('tyLe', form);
	const dinhMuc = Form.useWatch('dinhMuc', form);

	const getDataDinhMuc = () => {
		fetchSettingMapModel(SettingKey.PHU_CAP_AN_TRUA).then(() => {
			form.setFieldsValue({ dinhMuc: settingMap?.PHU_CAP_AN_TRUA?.value?.dinhMuc });
		});
	};

	const onFinish = async (values: any) => {
		try {
			delete values?.canBo;
			const payload = { ...values };
			if (edit) {
				putModel(record?._id ?? '', { ...payload });
			} else {
				postModel({ ...payload, nam: moment().year(), thang: moment().month() + 1 });
			}
		} catch (e) {
			console.log(e);
		}
	};

	useEffect(() => {
		if (tyLe && dinhMuc) {
			form.setFieldsValue({ thanhTien: (dinhMuc * tyLe) / 100 });
		}
	}, [tyLe, dinhMuc]);

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record) form.setFieldsValue({ ...record, canBo: record?.maCanBo });
	}, [record, visibleForm]);

	useEffect(() => {
		if (!edit) {
			if (!settingMap?.PHU_CAP_AN_TRUA?.value) getDataDinhMuc();
			else form.setFieldsValue({ dinhMuc: settingMap?.PHU_CAP_AN_TRUA?.value?.dinhMuc });
		}
	}, [edit, isView, visibleForm]);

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
					<Col sm={24} xl={12}>
						<Form.Item name={'mucChi'} label={'Mức chi'}>
							<InputNumber 	style={{ width: '100%' }} formatter={inputFormat} disabled placeholder={'Mức chi'} />
						</Form.Item>
					</Col>
					<Col sm={24} xl={12}>
						<Form.Item name={'heSoDanhGia'} label={'Hệ số đánh giá kết quả làm việc'}>
							<Input disabled placeholder={'Hệ số đánh giá kết quả làm việc'} />
						</Form.Item>
					</Col>
					<Col span={24} style={{ marginBottom: 12 }}>
						<TablePhuCapKhoan data={record?.khoan} />
					</Col>
					<Col sm={24} xl={12}>
						<Form.Item name={'tyLe'} label={'Tỷ lệ hưởng(%)'}>
							<InputNumber
								disabled={isView}
								style={{ width: '100%' }}
								formatter={inputFormat}
								// parser={inputParse}
								min={0}
								max={100}
								step={0.1}
								placeholder={'Tỷ lệ'}
							/>
						</Form.Item>
					</Col>
					<Col sm={24} xl={12}>
						<Form.Item name={'soThang'} label={'Số tháng'}>
							<InputNumber
								disabled={isView}
								style={{ width: '100%' }}
								formatter={inputFormat}
								// parser={inputParse}
								min={0}
								max={100}
								step={0.1}
								placeholder={'Số tháng'}
							/>
						</Form.Item>
					</Col>
					<Col sm={24} xl={12}>
						<Form.Item name={'thanhTien'} label={'Số tiền'}>
							<InputNumber
								disabled={true}
								style={{ width: '100%' }}
								formatter={inputFormat}
								parser={inputParse}
								placeholder={'Số tiền'}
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
					<Button form='FormPCAnTrua' style={{ marginRight: 8 }} htmlType='submit' type='primary'>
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
