import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';

import { inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, Input, InputNumber, Row } from 'antd';

interface IProps {
	getData?: () => void;
}

const FormThemMoi = (props: IProps) => {
	const intl = useIntl();
	const { record, visibleForm, setVisibleForm, isView, edit, putModel, postModel } = useModel(
		'tochucnhansu.bangluongphasesecond',
	);

	const [form] = Form.useForm();

	const tienPhuCapAnTrua = Form.useWatch('tienPhuCapAnTrua', form);
	const tienPhuCapTangThem = Form.useWatch('tienPhuCapTangThem', form);
	const tienPhuCapHocVien = Form.useWatch('tienPhuCapHocVien', form);
	const tienPhuCapQuyCheKhoan = Form.useWatch('tienPhuCapQuyCheKhoan', form);
	const thuNhapKhac = Form.useWatch('thuNhapKhac', form);
	const thueTNCN = Form.useWatch('thueTNCN', form);

	const onFinish = async (values: any) => {
		try {
			if (edit) {
				putModel(
					record?._id ?? '',
					{
						...values,
					},
					() => {
						if (props?.getData) props?.getData();
					},
				);
			} else {
				postModel({ ...values }, () => {
					if (props?.getData) props?.getData();
				});
			}
		} catch (e) {
			console.log(e);
		}
	};

	useEffect(() => {
		if (thueTNCN !== undefined) {
			form.setFieldsValue({
				tongTien:
					(tienPhuCapAnTrua ?? 0) +
					(tienPhuCapTangThem ?? 0) +
					(tienPhuCapHocVien ?? 0) +
					(tienPhuCapQuyCheKhoan ?? 0) -
					(thueTNCN ?? 0),
			});
		}
	}, [tienPhuCapAnTrua, tienPhuCapTangThem, tienPhuCapHocVien, tienPhuCapQuyCheKhoan, thueTNCN]);

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record)
			form.setFieldsValue({
				...record,
				canBo: record?.maCanBo,
				tongPhuCap: (record?.tongTien ?? 0) + (record?.thueTNCN ?? 0),
			});
	}, [record, visibleForm]);

	return (
		<Card
			title={`${
				!edit
					? intl.formatMessage({ id: 'thongtinchi.bangluong.chitiet' })
					: intl.formatMessage({ id: 'global.button.chinhsua' })
			} ${intl.formatMessage({ id: 'thongtinchi.bangluong.genericTitle' })} ${
				record?.thang ? `${intl.formatMessage({ id: 'thongtinchi.bangluong.thang' }, { val: record?.thang })}` : ''
			} ${record?.nam ? `${intl.formatMessage({ id: 'thongtinchi.bangluong.nam' })} ${record?.nam}` : ''}`}
		>
			<Form form={form} layout={'vertical'} onFinish={onFinish}>
				<Row gutter={[12, 0]}>
					<Col span={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.bangluong.macanbo' })} name={'maCanBo'}>
							<Input disabled />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.bangluong.hoten' })} name={'hoTen'}>
							<Input disabled />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.bangluong.donvi' })} name={'tenDonVi'}>
							<Input disabled />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item
							label={intl.formatMessage({ id: 'thongtinchi.bangluong.phucapantrua' })}
							name={'tienPhuCapAnTrua'}
						>
							<InputNumber style={{ width: '100%' }} formatter={inputFormat} disabled />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item
							label={intl.formatMessage({ id: 'thongtinchi.bangluong.phucaptangthem' })}
							name={'tienPhuCapTangThem'}
						>
							<InputNumber style={{ width: '100%' }} formatter={inputFormat} disabled />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item
							label={intl.formatMessage({ id: 'thongtinchi.bangluong.phucaophocvien' })}
							name={'tienPhuCapHocVien'}
						>
							<InputNumber style={{ width: '100%' }} formatter={inputFormat} disabled />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item
							label={intl.formatMessage({ id: 'thongtinchi.bangluong.phucapquychekhoan' })}
							name={'tienPhuCapQuyCheKhoan'}
						>
							<InputNumber style={{ width: '100%' }} formatter={inputFormat} disabled />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.bangluong.thuclinh' })} name={'tongTien'}>
							<InputNumber style={{ width: '100%' }} formatter={inputFormat} parser={inputParse} disabled />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.bangluong.thunhapkhac' })} name={'thuNhapKhac'}>
							<InputNumber style={{ width: '100%' }} formatter={inputFormat} disabled={isView} />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.bangluong.thueTNCN' })} name={'thueTNCN'}>
							<InputNumber style={{ width: '100%' }} formatter={inputFormat} disabled={isView} />
						</Form.Item>
					</Col>
					{isView && (
						<Col span={12}>
							<Form.Item label={intl.formatMessage({ id: 'thongtinchi.bangluong.tongtienphucap' })} name={'tongPhuCap'}>
								<InputNumber style={{ width: '100%' }} formatter={inputFormat} disabled={isView} />
							</Form.Item>
						</Col>
					)}
				</Row>
				<div style={{ textAlign: 'center', marginTop: 24 }}>
					{!isView && (
						<Button style={{ marginRight: 8 }} htmlType='submit' type='primary'>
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
			</Form>
		</Card>
	);
};
export default FormThemMoi;
