import SelectNhanSuDebounce from '@/pages/QuyTrinhDong/NhanSu/SelectNhanSuDebounce';
import { ELoaiThanhVien, EVaiTroHoiDong } from '@/services/QuyTrinhDong/HoiDong/constant';
import type { HoiDong } from '@/services/QuyTrinhDong/HoiDong/typings';
import { EHocHam, EHocVi } from '@/services/QuyTrinhDong/constant';
import rules from '@/utils/rules';
import { Button, Card, Col, Form, Input, Row, Select, message } from 'antd';
import { nanoid } from 'nanoid';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';

const FormThanhVien = (props: { onCancel: any; record?: HoiDong.ThanhVienHoiDong; edit: boolean }) => {
	const intl = useIntl();
	const [form] = Form.useForm();
	const { record, edit } = props;
	const { record: recordHoiDong, setRecord: setRecordHoiDong } = useModel('quytrinh.hoidong' as any);

	const [loai, setLoai] = useState<ELoaiThanhVien>(
		record?.ma ? ELoaiThanhVien.TRONG_HE_THONG : ELoaiThanhVien.NGOAI_HE_THONG,
	);

	const [hoVaTen, setHoVaTen] = useState<string>(record?.ten ?? '');
	const [maDonVi, setMaDonVi] = useState<string>(record?.maDonVi ?? '');
	const [maDinhDanh, setMaDinhDanh] = useState<string>(record?.ma ?? '');

	const { danhSach } = useModel('tochucnhansu.nhansu');

	useEffect(() => {
		if (record && edit) {
			form.setFieldsValue({
				...record,
				loai: record?.ma ? ELoaiThanhVien.TRONG_HE_THONG : ELoaiThanhVien.NGOAI_HE_THONG,
			});
		} else {
			form.setFieldsValue({ ...form, loai: ELoaiThanhVien.TRONG_HE_THONG });
			setLoai(ELoaiThanhVien.TRONG_HE_THONG);
		}
	}, [record]);

	const onFinish = async (values: HoiDong.ThanhVienHoiDong) => {
		const payload = {
			...values,
			ssoId: values?.ssoId ? values.ssoId : nanoid(),
			maDonVi,
			ma: maDinhDanh,
			ten: values?.ten ?? hoVaTen,
		};

		if (edit && record && recordHoiDong) {
			const index = recordHoiDong.danhSachThanhVien
				.map((item, indexTemp: number) => indexTemp + 1)
				.indexOf(record.index);
			const danhSachThanhVien = [...recordHoiDong.danhSachThanhVien];
			danhSachThanhVien.splice(index, 1, { ...record, ...payload });
			setRecordHoiDong({ ...recordHoiDong, danhSachThanhVien });
		} else {
			const length = recordHoiDong?.danhSachThanhVien?.length;
			setRecordHoiDong({
				...(recordHoiDong || {}),
				danhSachThanhVien: [
					...(recordHoiDong?.danhSachThanhVien ?? []),
					{ ...payload, index: length ? length + 1 : 1 },
				],
			} as any);
		}

		message.success(
			edit
				? intl.formatMessage({ id: 'quytrinhdong.suathancong' })
				: intl.formatMessage({ id: 'quytrinhdong.themthancong' }),
		);
		props.onCancel();
	};

	return (
		<Card
			title={
				(edit
					? intl.formatMessage({ id: 'global.button.chinhsua' })
					: intl.formatMessage({ id: 'global.button.themmoi' })) +
				' ' +
				intl.formatMessage({ id: 'quytrinhdong.thanhvien' })
			}
		>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Form.Item rules={[...rules.required]} name='loai' label={intl.formatMessage({ id: 'quytrinhdong.loai' })}>
					<Select
						placeholder={intl.formatMessage({ id: 'quytrinhdong.loai' })}
						onChange={(val) => setLoai(val)}
						options={Object.values(ELoaiThanhVien).map((item) => ({ value: item, label: item }))}
					/>
				</Form.Item>

				{loai === ELoaiThanhVien.TRONG_HE_THONG ? (
					<>
						<Form.Item
							name={['ssoId']}
							label={intl.formatMessage({ id: 'quytrinhdong.hovaten' })}
							rules={[...rules.required]}
						>
							<SelectNhanSuDebounce
								// recNhanSu={record}
								onChange={
									((val: string) => {
										if (!val) return;
										const recNhanSu = (danhSach as any[]).find((item) => item.ssoId === val);
										setMaDinhDanh(recNhanSu?.maCanBo ?? '');
										setHoVaTen(`${recNhanSu?.hoDem ?? ''} ${recNhanSu?.ten ?? ''}`);
										setMaDonVi(recNhanSu?.donViChinh?.maDonVi ?? '');
										form.setFieldsValue({
											email: recNhanSu?.email ?? '',
											donVi: recNhanSu?.donViChinh?.ten ?? '',
											soDienThoai: recNhanSu?.sdtCaNhan ?? '',
											hocHam: recNhanSu?.danhSachHocHam?.[0]?.danhHieu || recNhanSu?.hocHam,
											hocVi: recNhanSu?.hocVi || (recNhanSu as any)?.chatLuongNhanSu,
										});
									}) as any
								}
							/>
						</Form.Item>
					</>
				) : (
					<>
						<Form.Item
							name={['hoVaTen']}
							label={intl.formatMessage({ id: 'quytrinhdong.hovaten' })}
							rules={[...rules.required, ...rules.ten]}
							style={{ marginBottom: 10 }}
						>
							<Input placeholder={intl.formatMessage({ id: 'quytrinhdong.nhaphovaten' })} />
						</Form.Item>
					</>
				)}

				<Form.Item
					name={'vaiTroHoiDong'}
					label={intl.formatMessage({ id: 'quytrinhdong.vaitro' })}
					rules={[...rules.required]}
					style={{ marginBottom: 10 }}
				>
					<Select
						placeholder={intl.formatMessage({ id: 'quytrinhdong.chonvaitrothanhvien' })}
						options={Object.values(EVaiTroHoiDong)?.map((item) => ({
							value: item,
							label: item,
						}))}
					/>
				</Form.Item>

				<Form.Item
					rules={[...rules.required, ...rules.text, ...rules.length(200)]}
					style={{ marginBottom: 10 }}
					label={intl.formatMessage({ id: 'quytrinhdong.coquandonvicongtac' })}
					name={'donVi'}
				>
					<Input.TextArea
						rows={3}
						placeholder={intl.formatMessage({ id: 'quytrinhdong.nhapten_coquandonvicongtac' })}
					/>
				</Form.Item>

				<Row gutter={[10, 0]}>
					<Col xs={24} sm={12}>
						<Form.Item
							name={['soDienThoai']}
							label={intl.formatMessage({ id: 'quytrinhdong.sodienthoai' })}
							rules={[...rules.soDienThoai]}
							style={{ marginBottom: 10 }}
						>
							<Input placeholder={intl.formatMessage({ id: 'quytrinhdong.nhapsodienthoai' })} />
						</Form.Item>
					</Col>
					<Col xs={24} sm={12}>
						<Form.Item
							name={['email']}
							label={intl.formatMessage({ id: 'quytrinhdong.email' })}
							rules={[...rules.email]}
							style={{ marginBottom: 10 }}
						>
							<Input placeholder={intl.formatMessage({ id: 'quytrinhdong.nhapemail' })} />
						</Form.Item>
					</Col>
					<Col xs={24} sm={12}>
						<Form.Item
							name={['hocHam']}
							label={intl.formatMessage({ id: 'quytrinhdong.hocham' })}
							style={{ marginBottom: 10 }}
						>
							<Select
								allowClear
								placeholder={intl.formatMessage({ id: 'quytrinhdong.hocham' })}
								options={Object.values(EHocHam)?.map((item) => ({
									value: item,
									label: item,
								}))}
							/>
						</Form.Item>
					</Col>
					<Col xs={24} sm={12}>
						<Form.Item
							name={['hocVi']}
							label={intl.formatMessage({ id: 'quytrinhdong.hocvi' })}
							style={{ marginBottom: 10 }}
						>
							<Select
								allowClear
								placeholder={intl.formatMessage({ id: 'quytrinhdong.hocvi' })}
								options={Object.values(EHocVi)?.map((item) => ({
									value: item,
									label: item,
								}))}
							/>
						</Form.Item>
					</Col>
				</Row>

				<div className='form-footer'>
					<Button htmlType='submit' type='primary'>
						{!edit
							? intl.formatMessage({ id: 'global.button.themmoi' })
							: intl.formatMessage({ id: 'global.button.luulai' })}
					</Button>
					<Button onClick={() => props.onCancel()}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
				</div>
			</Form>
		</Card>
	);
};

export default FormThanhVien;
