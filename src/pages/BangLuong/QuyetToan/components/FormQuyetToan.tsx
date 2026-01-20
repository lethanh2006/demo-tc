import { Button, Card, Col, Form, Input, InputNumber, Row } from 'antd';
import { useIntl, useModel } from 'umi';

import DanhSachLuongTangThem from '@/pages/BangLuong/QuyetToan/components/DanhSachLuongTangThem';
import { inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import { useEffect } from 'react';

const FormQuyetToan = (props: { getData?: () => void }) => {
	const intl = useIntl();
	const { record, setVisibleForm, edit, putModel, visibleForm, getModel, formSubmiting, isView } = useModel(
		'tochucnhansu.phucaptangthem.quyettoan',
	);
	const [form] = Form.useForm();

	const thongTinPhuCapTangThem = Form.useWatch('thongTinPhuCapTangThem', form);

	const soDaHuong = Form.useWatch('soDaHuong', form);
	const thuNhapKhac = Form.useWatch('thuNhapKhac', form);

	const onFinish = async (values: any) => {
		try {
			const payload = { ...values };
			if (edit) {
				putModel(record?._id ?? '', { ...payload }, () => {
					if (props?.getData) props?.getData();
					else getModel();
				});
			} else {
			}
		} catch (e) {
			console.log(e);
		}
	};

	// useEffect(() => {
	// 	if (thongTinPhuCapTangThem?.length > 0) {
	// 		const total = thongTinPhuCapTangThem?.reduce(
	// 			(accumulator: any, currentValue: any) => accumulator + currentValue?.thanhTien,
	// 			0,
	// 		);
	// 		form.setFieldsValue({
	// 			tongTien: total + thuNhapKhac,
	// 			conLai: total - soDaHuong,
	// 		});
	// 	}
	// }, [thongTinPhuCapTangThem, thuNhapKhac, soDaHuong]);

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record) form.setFieldsValue({ ...record });
	}, [record, visibleForm]);

	return (
		<Card
			title={
				isView
					? intl.formatMessage({ id: 'thongtinchi.bangluong.xemchitiet' })
					: intl.formatMessage({ id: 'global.button.chinhsua' })
			}
		>
			<Form form={form} onFinish={onFinish} layout={'vertical'}>
				<Row gutter={[12, 0]}>
					<Col span={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.bangluong.macanbo' })} name={'maCanBo'}>
							<Input disabled placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.macanbo' })} />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.bangluong.hoten' })} name={'hoTen'}>
							<Input disabled placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.hoten' })} />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.bangluong.donvi' })} name={'tenDonVi'}>
							<Input disabled placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.donvi' })} />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.bangluong.mucchi' })} name={'mucChi'}>
							<InputNumber
								formatter={inputFormat}
								parser={inputParse}
								style={{ width: '100%' }}
								disabled={isView}
								placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.mucchi' })}
							/>
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item
							label={intl.formatMessage({ id: 'thongtinchi.bangluong.luongtangthem' })}
							name={'thongTinPhuCapTangThem'}
						>
							<DanhSachLuongTangThem formProps={form} disabled={isView} />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.bangluong.tongtien' })} name={'tongTien'}>
							<InputNumber
								formatter={inputFormat}
								parser={inputParse}
								style={{ width: '100%' }}
								disabled={isView}
								placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.tongtien' })}
							/>
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.bangluong.sotiendahuong' })} name={'soDaHuong'}>
							<InputNumber
								formatter={inputFormat}
								parser={inputParse}
								style={{ width: '100%' }}
								disabled={isView}
								placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.sotiendahuong' })}
							/>
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.bangluong.thunhapkhac' })} name={'thuNhapKhac'}>
							<InputNumber
								formatter={inputFormat}
								parser={inputParse}
								style={{ width: '100%' }}
								disabled={isView}
								placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.thunhapkhac' })}
							/>
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.bangluong.sotienconlai' })} name={'conLai'}>
							<InputNumber
								formatter={inputFormat}
								parser={inputParse}
								style={{ width: '100%' }}
								disabled={isView}
								placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.sotienconlai' })}
							/>
						</Form.Item>
					</Col>
					<Col span={24}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.bangluong.ghichu' })} name={'ghiChu'}>
							<Input.TextArea
								disabled={isView}
								rows={3}
								style={{ width: '100%' }}
								placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.ghichu' })}
							/>
						</Form.Item>
					</Col>
				</Row>
				<div className='form-footer'>
					{!isView && (
						<Button loading={formSubmiting} htmlType='submit' type='primary'>
							{edit
								? intl.formatMessage({ id: 'global.button.luulai' })
								: intl.formatMessage({ id: 'global.button.themmoi' })}
						</Button>
					)}
					<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.dong' })}</Button>
				</div>
			</Form>
		</Card>
	);
};
export default FormQuyetToan;
