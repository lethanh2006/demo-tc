import { Button, Card, Col, Form, Input, InputNumber, Row } from 'antd';
import { useModel } from 'umi';
import { inputFormat, inputFormatLamTron, inputParse, resetFieldsForm } from '@/utils/utils';
import { useEffect, useState } from 'react';
import { AutoCompleteCanBo } from '@/pages/ToChucNhanSu/NhanSu/Select';
import { ThongTinNhanSu } from '@/services/ToChucNhanSu/NhanSu/typings';
import moment from 'moment';
import { SelectHeSoHieuQua } from '@/pages/ToChucNhanSu/HeSoDanhGiaKQCongViec/Select';
import { TablePhuCapTangThem } from './TablePhuCapTangThem';
import { DienBienPhuCapTangThem } from '@/services/ToChucNhanSu/PhuCap/DienBienPhuCapTangThem/typing';
import rules from '@/utils/rules';
import _ from 'lodash';

const FormThemMoi = (props: { getData?: () => void }) => {
	const { getData } = props;
	const { settingMap } = useModel('danhmuc.loaibangluong');
	const { edit, isView, setVisibleForm, visibleForm, record, putModel, postModel, formSubmiting } = useModel(
		'tochucnhansu.phucap.phucaptangthem',
	);
	const { getAllModel } = useModel('tochucnhansu.phucaptangthem.dienbienphucaptangthem');

	const [form] = Form.useForm();
	const [danhSachPhuCapAll, setDanhSachPhuCapAll] = useState<DienBienPhuCapTangThem.IRecord[]>([]);
	const tyLe = Form.useWatch('tyLe', form);
	const mucChi = Form.useWatch('mucChi', form);
	const heSoDanhGia = Form.useWatch('heSoDanhGia', form);
	const soThangDuocHuong = Form.useWatch('soThangDuocHuong', form);
	const truyLinh = Form.useWatch('truyLinh', form);

	const tongHeSoPhuCap =
		record?.phuCap && record?.phuCap?.length > 0
			? record?.phuCap?.reduce((total, item) => total + (item.heSo || 0), 0)
			: 0;

	// const tongHeSoPhuCap = record?.tongHeSo;

	const getAllPhuCap = () => {
		getAllModel(false, undefined, undefined, undefined, undefined, false).then((res) => {
			setDanhSachPhuCapAll(res);
		});
	};

	const getDataDinhMuc = () => {
		// fetchSettingMapModel(SettingKey.PHU_CAP_AN_TRUA).then(() => {
		// 	form.setFieldsValue({ dinhMuc: settingMap?.PHU_CAP_AN_TRUA?.value?.dinhMuc });
		// });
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

	useEffect(() => {
		if (tyLe && mucChi) {
			form.setFieldsValue({
				thanhTien: Math.round((mucChi * (tongHeSoPhuCap + heSoDanhGia) * tyLe * soThangDuocHuong) / 100),
			});
		}
	}, [tyLe, mucChi, soThangDuocHuong, heSoDanhGia]);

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
		getAllPhuCap();
	}, []);

  useEffect(() => {
    if (truyLinh !== undefined) {
      form.setFieldsValue({
        thanhTien: (record?.thanhTien??0) - record?.truyLinh + truyLinh,
      });
    }
  }, [truyLinh,record]);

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
						<Form.Item name={'mucChi'} label={'Mức tạm ứng tiền phụ cấp tăng thêm'}>
							<InputNumber
								min={0}
								style={{ width: '100%' }}
								formatter={inputFormat}
								disabled={edit || isView}
								placeholder={'Mức tạm ứng tiền phụ cấp tăng thêm'}
							/>
						</Form.Item>
					</Col>
					<Col span={24} style={{ marginBottom: 12 }}>
						<TablePhuCapTangThem data={record?.phuCap} />
					</Col>
					<Col sm={24} xl={12}>
						<Form.Item name={'tenHeSoDanhGia'} hidden />
						<Form.Item name={'heSoDanhGia'} hidden />
						<Form.Item name={'heSoDanhGiaId'} label={'Hệ số đánh giá kết quả công việc'}>
							<SelectHeSoHieuQua
								disabled={isView}
								onChange={(value, option) => {
									const rawData: HeSoDanhGiaHieuQuaCongViec.IRecord =
										option?.rawData as HeSoDanhGiaHieuQuaCongViec.IRecord;
									if (rawData) {
										form.setFieldsValue({
											tenHeSoDanhGia: rawData?.ten,
											heSoDanhGia: rawData?.heSo,
										});
									}
								}}
							/>
						</Form.Item>
					</Col>
					<Col sm={24} xl={12}>
						<Form.Item name={'tyLe'} label={'Tỷ lệ hưởng (%)'} rules={[...rules.required]}>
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
						<Form.Item name={'soThangDuocHuong'} label={'Số tháng được hưởng'}>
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
						<Form.Item name={'thanhTien'} label={'Tổng tiền'}>
							<InputNumber
								disabled={true}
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
