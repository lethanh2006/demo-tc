import SelectHinhThuc from '@/pages/DaoTao/HinhThuc/Select';
import SelectHocKy from '@/pages/DaoTao/HocKy/Select';
import SelectKhoaSinhVien from '@/pages/DaoTao/KhoaSinhVien/Select';
import SelectLopHanhChinhDebounce from '@/pages/DaoTao/LopHanhChinh/SelectDebounce';
import SelectLopHocPhanDebounce from '@/pages/DaoTao/LopHocPhan/SelectDebounce';
import SelectNamHoc from '@/pages/DaoTao/NamHoc/Select';
import SelectNganhCoSo from '@/pages/DaoTao/Nganh/Select';
import SelectSinhVienDebounce from '@/pages/DaoTao/SinhVien/Select';
import SelectTrinhDo from '@/pages/DaoTao/TrinhDo/Select';
import SelectDonVi from '@/pages/ToChucNhanSu/DonVi/Select';
import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import { ECurrency, EDinhKy, EDoiTuongApDung, EMaDinhKy, EMaDoiTuongApDung } from '@/services/TaiChinh/constant';
import rules from '@/utils/rules';
import { inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import { Button, Col, Form, Input, InputNumber, Row, Select } from 'antd';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';
import SelectKhoanThu from '../../KhoanThu/components/Select';

const FormItem = (props: {
	maKhoanThu?: string;
	onOk?: (val: MucThu.IRecord) => void;
	isDongBo?: boolean;
	visible?: boolean;
	setVisible?: (val: boolean) => void;
}) => {
	const intl = useIntl();
	const [form] = Form.useForm();
	const { maKhoanThu: khoanThuCoDinh, isDongBo, onOk } = props;
	const {
		record,
		setVisibleForm: setVisibleModel,
		edit,
		postModel,
		putModel,
		getModel,
		formSubmiting,
		visibleForm: visibleModel,
	} = useModel('thu.mucthu');
	const { danhSach: danhSachKhoanThu, record: recordKhoanThu, setRecord: setRecordKhoanThu } = useModel('thu.khoanthu');
	const { record: recNamHoc } = useModel('daotao.namhoc');
	const [donViTienTe, setDonViTienTe] = useState<ECurrency>(ECurrency.VND);
	const visibleForm = props.visible ?? visibleModel;
	const setVisibleForm = props.setVisible ?? setVisibleModel;
	// const unitAmount = Form.useWatch('unitAmount', form);

	const getData = () => getModel({ namHoc: recNamHoc?.ma, maKhoanThu: khoanThuCoDinh });

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record?._id) form.setFieldsValue(record);
		setDonViTienTe(record?.currency ?? ECurrency.VND);
	}, [record?._id, props.visible, visibleModel]);

	const onFinish = async (values: MucThu.IRecord) => {
		const payload: MucThu.IRecord = {
			...values,
			namHoc: recNamHoc?.ma ?? '',
			maKhoanThu: khoanThuCoDinh ?? values.maKhoanThu,
			active: true,
			currency: donViTienTe,
		};

		if (isDongBo) {
			if (onOk) onOk(payload);
		} else {
			if (edit) {
				putModel(record?._id ?? '', payload, getData)
					.then()
					.catch((er) => console.log(er));
			} else {
				const newMa = `${recNamHoc?.ma.slice(-2)}_${values.ma}`;
				payload.ma = newMa;
				postModel(payload, getData)
					.then()
					.catch((er) => console.log(er));
			}
		}
	};

	const selectAfter = (
		<Select
			value={donViTienTe}
			onChange={(value) => setDonViTienTe(value)}
			style={{ width: 80 }}
			options={Object.values(ECurrency).map((item) => ({ key: item, value: item, label: item }))}
		/>
	);

	const selectDoiTuongApDung = (maDoiTuongApDung: EMaDoiTuongApDung) => (
		<Col md={12} key={maDoiTuongApDung}>
			<Form.Item name={maDoiTuongApDung} label={EDoiTuongApDung[maDoiTuongApDung]} rules={[...rules.required]}>
				{maDoiTuongApDung === EMaDoiTuongApDung.HINH_THUC_DAO_TAO ? (
					<SelectHinhThuc selectMa />
				) : maDoiTuongApDung === EMaDoiTuongApDung.TRINH_DO_DAO_TAO ? (
					<SelectTrinhDo selectMa />
				) : maDoiTuongApDung === EMaDoiTuongApDung.NIEN_KHOA ? (
					<SelectKhoaSinhVien selectMa />
				) : maDoiTuongApDung === EMaDoiTuongApDung.NGANH ? (
					<SelectNganhCoSo selectMa />
				) : maDoiTuongApDung === EMaDoiTuongApDung.NAM_HOC ? (
					<SelectNamHoc selectMa />
				) : maDoiTuongApDung === EMaDoiTuongApDung.HOC_KY ? (
					<SelectHocKy selectMa />
				) : maDoiTuongApDung === EMaDoiTuongApDung.LOP_HANH_CHINH ? (
					<SelectLopHanhChinhDebounce />
				) : maDoiTuongApDung === EMaDoiTuongApDung.LOP_TIN_CHI ? (
					<SelectLopHocPhanDebounce />
				) : maDoiTuongApDung === EMaDoiTuongApDung.KHOA ? (
					<SelectDonVi />
				) : (
					<SelectSinhVienDebounce />
				)}
			</Form.Item>
		</Col>
	);

	const selectDinhKy = (dinhKy: EDinhKy) => (
		<Form.Item name={EMaDinhKy[dinhKy]} label={dinhKy} rules={[...rules.required]}>
			<Select
				options={
					dinhKy === EDinhKy.NAM
						? _.range(2023, 2033).map((item) => ({
								key: item,
								value: item,
								label: item.toString(),
							}))
						: dinhKy === EDinhKy.QUY
							? _.range(1, 5).map((item) => ({
									key: item,
									value: item,
									label: item.toString(),
								}))
							: _.range(1, 13).map((item) => ({
									key: item,
									value: item,
									label: item.toString(),
								}))
				}
				placeholder={intl.formatMessage({ id: 'thongtinthu.mucthu.chon' }, { val: dinhKy?.toLowerCase() })}
				showSearch
				optionFilterProp='label'
			/>
		</Form.Item>
	);

	return (
		<Form onFinish={onFinish} form={form} layout='vertical'>
			<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
				<Col md={24}>
					<Form.Item label={intl.formatMessage({ id: 'thongtinthu.mucthu.namhoc' })} rules={[...rules.required]}>
						<Input value={recNamHoc?.ten} disabled />
					</Form.Item>
				</Col>
				<Col md={12}>
					<Form.Item
						name='ma'
						label={intl.formatMessage({ id: 'thongtinthu.mucthu.mamucthu' })}
						rules={[...rules.required, ...rules.text, ...rules.length(50)]}
					>
						<Input
							placeholder={intl.formatMessage({ id: 'thongtinthu.mucthu.nhapmamucthu' })}
							disabled={edit}
							prefix={edit ? '' : `${recNamHoc?.ma.slice(-2)}_`}
						/>
					</Form.Item>
				</Col>
				<Col md={12}>
					<Form.Item
						name='name'
						label={intl.formatMessage({ id: 'thongtinthu.mucthu.ten' })}
						rules={[...rules.required, ...rules.text, ...rules.length(250)]}
					>
						<Input placeholder={intl.formatMessage({ id: 'thongtinthu.mucthu.nhaptenmucthu' })} />
					</Form.Item>
				</Col>

				<Col md={12}>
					{!!khoanThuCoDinh ? (
						<Form.Item label={intl.formatMessage({ id: 'thongtinthu.mucthu.loaikhoanthu' })}>
							<Input
								value={
									recordKhoanThu?._id ? `${recordKhoanThu?.name ?? ''} - ${recordKhoanThu.ma ?? ''}` : khoanThuCoDinh
								}
								disabled
							/>
						</Form.Item>
					) : (
						<Form.Item
							name='maKhoanThu'
							label={intl.formatMessage({ id: 'thongtinthu.mucthu.loaikhoanthu' })}
							rules={[...rules.required]}
						>
							<SelectKhoanThu
								onChange={(val) => setRecordKhoanThu(danhSachKhoanThu.find((item) => item.ma === val))}
								selectMa
							/>
						</Form.Item>
					)}
				</Col>

				<Col md={12}>
					<Form.Item
						name='unitAmount'
						label={intl.formatMessage({ id: 'thongtinthu.mucthu.mucthu' })}
						rules={[...rules.required]}
					>
						<InputNumber
							placeholder={intl.formatMessage({ id: 'thongtinthu.mucthu.nhapmucthu' })}
							min={0}
							max={1000000000000}
							addonAfter={selectAfter}
							style={{ width: '100%' }}
							formatter={inputFormat}
							parser={inputParse}
						/>
					</Form.Item>
				</Col>
			</Row>

			{recordKhoanThu?.dinhKy ? (
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24}>
						<div className='fw500'>{intl.formatMessage({ id: 'thongtinthu.mucthu.dinhky' })}</div>
					</Col>
					<Col md={12}>{selectDinhKy(recordKhoanThu.dinhKy)}</Col>
				</Row>
			) : null}

			{recordKhoanThu?.thuocTinhLoc && recordKhoanThu.thuocTinhLoc?.length ? (
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24}>
						<div className='fw500'>{intl.formatMessage({ id: 'thongtinthu.mucthu.doituongapdung' })}</div>
					</Col>
					{Object.values(EMaDoiTuongApDung).map((item) =>
						recordKhoanThu?.thuocTinhLoc?.includes(item) ? selectDoiTuongApDung(item) : null,
					)}
				</Row>
			) : null}

			{/* <Row gutter={[8, 0]}>
					<Col span={24}>
						<div className='fw500'>Danh sách mức thu khác</div>
					</Col>

					<Form.List name='mucThu'>
						{(fields, { add, remove }, { errors }) => (
							<>
								{fields.map((field, index) => (
									<React.Fragment key={field.key}>
										<Col span={22}>
											<Form.Item {...field} rules={[...rules.required]} label={`Mức thu ${index + 1}`}>
												<InputNumber
													style={{ width: '100%' }}
													addonAfter={selectAfter}
													parser={inputParse}
													formatter={inputFormat}
													min={0}
													max={unitAmount}
													placeholder='Nhập mức thu'
												/>
											</Form.Item>
										</Col>
										<Col span={2} style={{ display: 'flex', alignItems: 'center' }}>
											<Button type='link' danger onClick={() => remove(field.name)} icon={<DeleteOutlined />} />
										</Col>
									</React.Fragment>
								))}

								<Button type='dashed' onClick={() => add()} style={{ width: '100%' }} icon={<PlusOutlined />}>
									Thêm mức thu khác
								</Button>

								<Form.ErrorList errors={errors} />
							</>
						)}
					</Form.List>
				</Row> */}

			<div className='form-footer'>
				<Button loading={formSubmiting} htmlType='submit' type='primary'>
					{!edit
						? intl.formatMessage({ id: 'global.button.themmoi' })
						: intl.formatMessage({ id: 'global.button.luulai' })}
				</Button>
				<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
			</div>
		</Form>
	);
};

export default FormItem;
