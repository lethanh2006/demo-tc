import SelectNamHoc from '@/pages/DaoTao/NamHoc/Select';
import type { MucThuSlink } from '@/services/Slink/MucThu/typing';
import { ELoaiDinhKyMucPhi, ELoaiMucPhiSlink, loaiDinhKyMucPhi } from '@/services/Slink/constant';
import { ECurrency } from '@/services/TaiChinh/constant';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, Input, Row, Select } from 'antd';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';
import SelectMucThu from '../../../TaiChinh/Thu/MucThu/components/Select';
import SelectToaKyTucXa from '../../ToaKyTucXa/Select';

const FormMucThuSlink = (props: { getData?: () => void; title?: string; [key: string]: any }) => {
	const intl = useIntl();
	const [form] = Form.useForm();
	const { record, setVisibleForm, edit, putModel, postModel, formSubmiting, visibleForm } = useModel('slink.mucthu');
	const { record: recNamHoc } = useModel('daotao.namhoc');
	const { danhSach: danhSachMucThu } = useModel('thu.mucthu');
	const { danhSach: danhSachToaNha } = useModel('slink.toakytucxa');
	const { title } = props;
	const maNamHoc = Form.useWatch('maNamHoc', form);
	const maMucThu = Form.useWatch('maMucThu', form);
	const maToaNha = Form.useWatch('maDoiTuong', form);

	const getData = () => props.getData && props.getData();

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record?._id) form.setFieldsValue(record);
		else form.setFieldsValue({ maNamHoc: recNamHoc?.ma });
	}, [record?._id, visibleForm]);

	useEffect(() => {
		if (!edit && maMucThu && maToaNha) {
			const mucThu = danhSachMucThu.find((item) => item.ma === maMucThu);
			const toaNha = danhSachToaNha.find((item) => item.ma === maToaNha);
			form.setFieldsValue({ ten: `${mucThu?.name ?? ''} ${toaNha?.ten ?? ''}` });
		}
	}, [maMucThu, maToaNha]);

	const onFinish = async (values: MucThuSlink.IRecord) => {
		const mucThu = danhSachMucThu.find((item) => item.ma === maMucThu);
		values.currency = mucThu?.currency ?? ECurrency.VND;
		values.unitAmount = mucThu?.unitAmount ?? 0;
		values.tenMucThu = mucThu?.name;
		values.unitLabel = mucThu?.khoanThu?.unitLabel;

		if (edit) {
			putModel(record?._id ?? '', values, getData)
				.then()
				.catch((er) => console.log(er));
		} else {
			postModel({ ...values, loai: ELoaiMucPhiSlink.KTX }, getData)
				.then()
				.catch((er) => console.log(er));
		}
	};

	return (
		<Card
			title={`${intl.formatMessage({
				id: edit ? 'global.button.chinhsua' : 'global.button.themmoi',
			})} ${title?.toLowerCase()}`}
		>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24} md={12}>
						<Form.Item
							name='maNamHoc'
							label={intl.formatMessage({ id: 'thongtinthu.mucthu.namhoc' })}
							rules={[...rules.required]}
						>
							<SelectNamHoc selectMa disabled />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item
							name='maMucThu'
							label={intl.formatMessage({ id: 'thongtinthu.mucthu.mucthu' })}
							rules={[...rules.required]}
						>
							<SelectMucThu selectMa condition={{ namHoc: maNamHoc }} />
						</Form.Item>
					</Col>

					<Col span={24} md={12}>
						<Form.Item
							name='maDoiTuong'
							label={intl.formatMessage({ id: 'thongtinthu.mucthu.toanhakytucxa' })}
							rules={[...rules.required]}
						>
							<SelectToaKyTucXa selectMa />
						</Form.Item>
					</Col>
					<Col span={24} md={12}>
						<Form.Item
							name='ten'
							label={intl.formatMessage({ id: 'thongtinthu.mucthu.noidung' })}
							rules={[...rules.required, ...rules.text, ...rules.length(250)]}
						>
							<Input placeholder={intl.formatMessage({ id: 'thongtinthu.mucthu.nhapnoidung' })} />
						</Form.Item>
					</Col>

					<Col span={24} md={12}>
						<Form.Item
							name={['cauHinh', 'loaiDinhKy']}
							label={intl.formatMessage({ id: 'thongtinthu.mucthu.dinhky' })}
							rules={[...rules.required]}
						>
							<Select
								placeholder={intl.formatMessage({ id: 'thongtinthu.mucthu.chondinhky' })}
								options={Object.values(ELoaiDinhKyMucPhi).map((item) => ({
									key: item,
									value: item,
									label: loaiDinhKyMucPhi[item],
								}))}
							/>
						</Form.Item>
					</Col>
				</Row>

				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{!edit
							? intl.formatMessage({ id: 'global.button.themmoi' })
							: intl.formatMessage({ id: 'global.button.luulai' })}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
				</div>
			</Form>
		</Card>
	);
};

export default FormMucThuSlink;
