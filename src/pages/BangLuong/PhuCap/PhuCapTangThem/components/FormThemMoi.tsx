import { SelectHeSoHieuQua } from '@/pages/ToChucNhanSu/HeSoDanhGiaKQCongViec/Select';
import { AutoCompleteCanBo } from '@/pages/ToChucNhanSu/NhanSu/Select';
import { ThongTinNhanSu } from '@/services/ToChucNhanSu/NhanSu/typings';
import { DienBienPhuCapTangThem } from '@/services/ToChucNhanSu/PhuCap/DienBienPhuCapTangThem/typing';
import dayjs from '@/utils/dayjs';
import rules from '@/utils/rules';
import { inputFormat, inputFormatLamTron, inputParse, resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, Input, InputNumber, Row } from 'antd';
import _ from 'lodash';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';
import { TablePhuCapTangThem } from './TablePhuCapTangThem';

const FormThemMoi = (props: { getData?: () => void }) => {
	const intl = useIntl();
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
				postModel({ ...payload, nam: dayjs().year(), thang: dayjs().month() + 1 }, getData);
			}
		} catch (e) {
			console.log(e);
		}
	}, 200);

	useEffect(() => {
		if (tyLe && mucChi) {
			form.setFieldsValue({
				thanhTien: Math.round((mucChi * (tongHeSoPhuCap + heSoDanhGia) * tyLe * soThangDuocHuong) / 100 + truyLinh),
			});
		}
	}, [tyLe, mucChi, soThangDuocHuong, heSoDanhGia, truyLinh, record]);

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

	// useEffect(() => {
	//   if (truyLinh !== undefined) {
	//     form.setFieldsValue({
	//       thanhTien: (record?.thanhTien??0) - record?.truyLinh + truyLinh,
	//     });
	//   }
	// }, [truyLinh,record]);

	return (
		<Card
			title={
				edit
					? intl.formatMessage({ id: 'global.button.chinhsua' })
					: intl.formatMessage({ id: 'global.button.themmoi' })
			}
		>
			<Form id={'FormPCAnTrua'} onFinish={onFinish} layout={'vertical'} form={form}>
				<Row gutter={[12, 0]}>
					<Col sm={24} xl={12}>
						<Form.Item name={'ssoId'} hidden />
						<Form.Item name={'maCanBo'} hidden />
						<Form.Item name={'canBo'} label={intl.formatMessage({ id: 'thongtinchi.bangluong.macanbo' })}>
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
						<Form.Item name={'hoTen'} label={intl.formatMessage({ id: 'thongtinchi.bangluong.hoten' })}>
							<Input disabled placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.hoten' })} />
						</Form.Item>
					</Col>
					<Col sm={24} xl={12}>
						<Form.Item name={'idDonVi'} hidden />
						<Form.Item name={'tenDonVi'} label={intl.formatMessage({ id: 'thongtinchi.bangluong.donvi' })}>
							<Input disabled placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.donvi' })} />
						</Form.Item>
					</Col>
					<Col sm={24} xl={12}>
						<Form.Item
							name={'mucChi'}
							label={intl.formatMessage({ id: 'thongtinchi.bangluong.muctamungtienphucaptangthem' })}
						>
							<InputNumber
								min={0}
								style={{ width: '100%' }}
								formatter={inputFormat}
								disabled={edit || isView}
								placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.muctamungtienphucaptangthem' })}
							/>
						</Form.Item>
					</Col>
					<Col span={24} style={{ marginBottom: 12 }}>
						<TablePhuCapTangThem data={record?.phuCap} />
					</Col>
					<Col sm={24} xl={12}>
						<Form.Item name={'tenHeSoDanhGia'} hidden />
						<Form.Item name={'heSoDanhGia'} hidden />
						<Form.Item
							name={'heSoDanhGiaId'}
							label={intl.formatMessage({ id: 'thongtinchi.bangluong.hesodanhgiaketquacongviec' })}
						>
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
						<Form.Item
							name={'tyLe'}
							label={intl.formatMessage({ id: 'thongtinchi.bangluong.tylehuong' })}
							rules={[...rules.required]}
						>
							<InputNumber
								disabled={isView}
								style={{ width: '100%' }}
								formatter={inputFormat}
								// parser={inputParse}
								min={0}
								max={100}
								step={0.1}
								placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.tylehuong' })}
							/>
						</Form.Item>
					</Col>
					<Col sm={24} xl={12}>
						<Form.Item
							name={'soThangDuocHuong'}
							label={intl.formatMessage({ id: 'thongtinchi.bangluong.sothangduochuong' })}
						>
							<InputNumber
								disabled
								style={{ width: '100%' }}
								formatter={inputFormatLamTron}
								// parser={inputParse}
								min={0}
								max={100}
								step={0.1}
								placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.sothangduochuong' })}
							/>
						</Form.Item>
					</Col>
					<Col sm={24} xl={12}>
						<Form.Item name={'truyLinh'} label={intl.formatMessage({ id: 'thongtinchi.bangluong.truylinh' })}>
							<InputNumber
								disabled={isView}
								style={{ width: '100%' }}
								formatter={inputFormat}
								parser={inputParse}
								placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.truylinh' })}
							/>
						</Form.Item>
					</Col>
					<Col sm={24} xl={12}>
						<Form.Item name={'thanhTien'} label={intl.formatMessage({ id: 'thongtinchi.bangluong.tongtien' })}>
							<InputNumber
								disabled={true}
								style={{ width: '100%' }}
								formatter={inputFormat}
								parser={inputParse}
								placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.tongtien' })}
							/>
						</Form.Item>
					</Col>
					<Col sm={24} xl={24}>
						<Form.Item name={'ghiChu'} label={intl.formatMessage({ id: 'thongtinchi.bangluong.ghichu' })}>
							<Input.TextArea
								disabled={isView}
								rows={3}
								placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.ghichu' })}
							/>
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
						{!edit
							? intl.formatMessage({ id: 'global.button.themmoi' })
							: intl.formatMessage({ id: 'global.button.luulai' })}
					</Button>
				)}
				<Button
					onClick={() => {
						setVisibleForm(false);
						resetFieldsForm(form);
					}}
				>
					{intl.formatMessage({ id: 'global.button.dong' })}
				</Button>
			</div>
		</Card>
	);
};
export default FormThemMoi;
