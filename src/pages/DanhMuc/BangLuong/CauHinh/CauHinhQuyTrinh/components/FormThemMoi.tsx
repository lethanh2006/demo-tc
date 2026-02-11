import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, InputNumber, Row, Select } from 'antd';
import { useIntl, useModel } from 'umi';

import SelectDonVi from '@/pages/ToChucNhanSu/DonVi/Select';
import { ESettingKey } from '@/services/base/constant';
import { ToChucNhanSu } from '@/services/ToChucNhanSu/typing';
import rules from '@/utils/rules';
import { nanoid } from 'nanoid';
import { useEffect } from 'react';

const FormThemMoi = () => {
	const intl = useIntl();
	const { updateSettingModel } = useModel('tienich.caidat');
	const {
		recordCauHinhQuyTrinhThanhToan,
		editCauHinhQuyTrinhThanhToan,
		setVisibleCauHinhQuyTrinhThanhToan,
		setDataCauHinhQuyTrinhThanhToan,
		dataCauHinhQuyTrinhThanhToan,
		visibleCauHinhQuyTrinhThanhToan,
	} = useModel('setting');
	const [form] = Form.useForm();

	const onFinish = async (values: any) => {
		try {
			const dataRes = [...dataCauHinhQuyTrinhThanhToan];
			if (editCauHinhQuyTrinhThanhToan) {
				dataRes?.forEach((item, index) => {
					if (item?.id === recordCauHinhQuyTrinhThanhToan?.id) {
						dataRes?.splice(index, 1, { ...values, id: recordCauHinhQuyTrinhThanhToan?.id ?? nanoid() });
					}
				});
			} else {
				dataRes?.push({ ...values, id: nanoid() });
			}
			setDataCauHinhQuyTrinhThanhToan(dataRes);
			updateSettingModel({ key: ESettingKey.QUY_TRINH_DUYET_LUONG, value: dataRes }).catch((er) => console.log(er)),
				setVisibleCauHinhQuyTrinhThanhToan(false);
		} catch (e) {
			console.log(e);
		}
	};

	useEffect(() => {
		if (editCauHinhQuyTrinhThanhToan) form.setFieldsValue({ ...recordCauHinhQuyTrinhThanhToan });
		else
			form.setFieldsValue({
				buoc: dataCauHinhQuyTrinhThanhToan?.length + 1,
				yeuCauTruongDonVi: false,
				quyenSua: false,
			});
	}, [recordCauHinhQuyTrinhThanhToan, visibleCauHinhQuyTrinhThanhToan]);
	return (
		<>
			<Card
				title={
					editCauHinhQuyTrinhThanhToan
						? intl.formatMessage({ id: 'global.button.chinhsua' })
						: intl.formatMessage({ id: 'global.button.themmoi' })
				}
			>
				<Form id={'CauHinhQuyTrinh'} onFinish={onFinish} layout={'vertical'} form={form}>
					<Row gutter={[12, 0]}>
						<Col span={24}>
							<Form.Item label={intl.formatMessage({ id: 'bangluong.cauhinh.buoc' })} name={'buoc'}>
								<InputNumber
									style={{ width: '100%' }}
									disabled
									min={0}
									placeholder={intl.formatMessage({ id: 'bangluong.cauhinh.buoc' })}
								/>
							</Form.Item>
						</Col>
						<Col span={24}>
							<Form.Item name={'tenDonVi'} hidden />
							<Form.Item
								name={'idDonVi'}
								label={intl.formatMessage({ id: 'bangluong.cauhinh.donvi' })}
								rules={[...rules.required]}
							>
								<SelectDonVi
									selectId
									onChange={(val, option) => {
										const rawData: ToChucNhanSu.IDonVi = option?.rawData as ToChucNhanSu.IDonVi;
										form.setFieldsValue({
											tenDonVi: rawData?.ten,
										});
									}}
								/>
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item name={'yeuCauTruongDonVi'} label={intl.formatMessage({ id: 'bangluong.cauhinh.chucvuduyet' })}>
								<Select
									options={[
										{ value: true, label: intl.formatMessage({ id: 'bangluong.cauhinh.truongdonvi' }) },
										{ value: false, label: intl.formatMessage({ id: 'bangluong.cauhinh.nhansukhac' }) },
									]}
									placeholder={intl.formatMessage({ id: 'bangluong.cauhinh.chonchucvuduyet' })}
								/>
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item
								name={'quyenSua'}
								label={intl.formatMessage({ id: 'bangluong.cauhinh.quyensuathongtin' })}
								tooltip={intl.formatMessage({ id: 'bangluong.cauhinh.quyensuatooltip' })}
							>
								<Select
									options={[
										{ value: true, label: intl.formatMessage({ id: 'bangluong.cauhinh.coquyen' }) },
										{ value: false, label: intl.formatMessage({ id: 'bangluong.cauhinh.khongcoquyen' }) },
									]}
									placeholder={intl.formatMessage({ id: 'bangluong.cauhinh.chonquyen' })}
								/>
							</Form.Item>
						</Col>
					</Row>
				</Form>
				<div style={{ textAlign: 'center', marginTop: 24 }}>
					<Button form='CauHinhQuyTrinh' style={{ marginRight: 8 }} htmlType='submit' type='primary'>
						{!editCauHinhQuyTrinhThanhToan
							? intl.formatMessage({ id: 'global.button.themmoi' }) + ' '
							: intl.formatMessage({ id: 'global.button.luulai' })}
					</Button>

					<Button
						onClick={() => {
							setVisibleCauHinhQuyTrinhThanhToan(false);
							resetFieldsForm(form);
						}}
					>
						{intl.formatMessage({ id: 'global.button.dong' })}
					</Button>
				</div>
			</Card>
		</>
	);
};
export default FormThemMoi;
