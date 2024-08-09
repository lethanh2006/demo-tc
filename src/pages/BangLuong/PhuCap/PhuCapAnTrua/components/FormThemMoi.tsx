import { Button, Card, Col, Form, Input, InputNumber, Row, Typography } from 'antd';
import { useModel } from 'umi';
import { inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import { useEffect } from 'react';
import rules from '@/utils/rules';
import { AutoCompleteCanBo } from '@/pages/ToChucNhanSu/NhanSu/Select';
import { ThongTinNhanSu } from '@/services/ToChucNhanSu/NhanSu/typings';
import { SettingKey } from '@/services/Setting/constants';
import moment from 'moment';
import _ from 'lodash';

const FormThemMoi = (props: { getData?: () => void }) => {
	const { getData } = props;
	const { fetchSettingMapModel, settingMap } = useModel('danhmuc.loaibangluong');
	const { edit, isView, setVisibleForm, visibleForm, record, putModel, postModel, formSubmiting } = useModel(
		'tochucnhansu.phucap.phucapantrua',
	);

	const [form] = Form.useForm();

	const tyLe = Form.useWatch('tyLe', form);
	const dinhMuc = Form.useWatch('dinhMuc', form);
	const truyLinh = Form.useWatch('truyLinh', form);
	const thanhTien = Form.useWatch('thanhTien', form);

	const getDataDinhMuc = () => {
		fetchSettingMapModel(SettingKey.PHU_CAP_AN_TRUA).then(() => {
			form.setFieldsValue({ dinhMuc: settingMap?.PHU_CAP_AN_TRUA?.value?.dinhMuc });
		});
	};

	const onFinish = _.debounce(async (values: any) => {
		try {
			delete values?.canBo;
			const payload = { ...values };
			if (edit) {
				putModel(record?._id ?? '', { ...payload }, getData);
			} else {
				postModel({ ...payload, nam: moment().year(), thang: moment().month() + 1 }, getData);
			}
		} catch (e) {
			console.log(e);
		}
	}, 200);

	// useEffect(() => {
	// 	if (tyLe && dinhMuc) {
	// 		form.setFieldsValue({ thanhTien: (dinhMuc * tyLe)/100 });
	// 	}
	// }, [tyLe, dinhMuc]);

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

	useEffect(() => {
		if (truyLinh !== undefined) {
			form.setFieldsValue({
        thanhTien: Math.round((record?.thanhTien??0) - record?.truyLinh + truyLinh),
			});
		}
	}, [truyLinh,record]);

	return (
		<Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
			{/*<Typography.Text italic style={{color:'red'}}>(Lưu ý: Không thêm mới những cán bộ đã được khởi tạo bởi hệ thống)</Typography.Text>*/}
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
						<Form.Item name={'dinhMuc'} label={'Định mức'}>
							<InputNumber
								disabled
								style={{ width: '100%' }}
								formatter={inputFormat}
								parser={inputParse}
								placeholder={'Định mức'}
							/>
						</Form.Item>
					</Col>
					<Col sm={24} xl={12}>
						<Form.Item name={'mucPhuCap'} label={'Mức phụ cấp'}>
							<InputNumber
								disabled={true}
								style={{ width: '100%' }}
								formatter={inputFormat}
								// parser={inputParse}
								min={0}
								max={100}
								step={0.1}
								placeholder={'Mức phụ cấp'}
							/>
						</Form.Item>
					</Col>
					<Col sm={24} xl={12}>
						<Form.Item name={'ngayLamThucTe'} label={'Ngày làm thực tế'}>
							<InputNumber
								disabled={true}
								style={{ width: '100%' }}
								formatter={inputFormat}
								// parser={inputParse}
								min={0}
								step={0.1}
								placeholder={'Ngày làm thực tế'}
							/>
						</Form.Item>
					</Col>
					<Col sm={24} xl={12}>
						<Form.Item name={'ngayCongBase'} label={'Ngày công cơ bản'}>
							<InputNumber
								disabled={true}
								style={{ width: '100%' }}
								formatter={inputFormat}
								// parser={inputParse}
								min={0}
								step={0.1}
								placeholder={'Ngày công cơ bản'}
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
						<Form.Item name={'thanhTien'} label={'Tổng tiền'}>
							<InputNumber
								disabled={isView || record?.thanhTien !== undefined}
								style={{ width: '100%' }}
								formatter={inputFormat}
								parser={inputParse}
								placeholder={'Tổng tiền'}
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
