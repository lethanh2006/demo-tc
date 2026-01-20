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
import type { MucChi } from '@/services/TaiChinh/Chi/MucChi/typings';
import { ECurrency, EDinhKy, EDoiTuongApDung, EMaDoiTuongApDung } from '@/services/TaiChinh/constant';
import rules from '@/utils/rules';
import { inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, Input, InputNumber, Row, Select } from 'antd';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';
import SelectKhoanChi from '../../KhoanChi/components/SelectKhoanChi';

const FormItem = (props: any) => {
	const intl = useIntl();
	const [form] = Form.useForm();
	const { maKhoanChi, title } = props;
	const { record, setVisibleForm, edit, postModel, putModel, formSubmiting, visibleForm, getModel } =
		useModel('chi.mucchi');
	const { record: recordKhoanChi } = useModel('chi.khoanchi');
	const { record: recNamHoc } = useModel('daotao.namhoc');

	const [donViTienTe, setDonViTienTe] = useState<ECurrency>(ECurrency.VND);

	const getData = () => getModel({ namHoc: recNamHoc?.ma, maKhoanChi: maKhoanChi });

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record?._id) form.setFieldsValue(record);
		setDonViTienTe(record?.donViTienTe ?? ECurrency.VND);
	}, [record?._id, visibleForm]);

	const onFinish = async (values: MucChi.Record) => {
		const payload = {
			...values,
			namHoc: recNamHoc?.ma ?? '',
			maKhoanChi: maKhoanChi ?? values.maKhoanChi,
			donViTienTe,
		};

		if (edit) {
			putModel(record?._id ?? '', payload, getData)
				.then()
				.catch((er) => console.log(er));
		} else
			postModel({ ...payload, kichHoat: true }, getData)
				.then()
				.catch((er) => console.log(er));
	};

	const selectAfter = (
		<Select
			value={donViTienTe}
			onChange={(value) => setDonViTienTe(value)}
			style={{ width: 80 }}
			options={['VNĐ', 'USD'].map((item) => ({ key: item, value: item, label: item }))}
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
		<Form.Item name={['metadata', dinhKy]} label={dinhKy} rules={[...rules.required]}>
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
				placeholder={`Chọn ${dinhKy?.toLowerCase()}`}
				showSearch
				optionFilterProp='label'
			/>
		</Form.Item>
	);

	return (
		<Card
			title={
				edit
					? intl.formatMessage({ id: 'thongtinchi.mucchi.chinhsuatitle' }, { title: title?.toLowerCase() })
					: intl.formatMessage({ id: 'thongtinchi.mucchi.themmoititle' }, { title: title?.toLowerCase() })
			}
		>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col md={24}>
						<Form.Item label={intl.formatMessage({ id: 'thongtinchi.mucchi.namhoc' })} rules={[...rules.required]}>
							<Input value={recNamHoc?.ten} disabled />
						</Form.Item>
					</Col>
					<Col md={12}>
						<Form.Item
							name='ten'
							label={intl.formatMessage({ id: 'thongtinchi.mucchi.ten' })}
							rules={[...rules.required, ...rules.text, ...rules.length(250)]}
						>
							<Input placeholder={intl.formatMessage({ id: 'thongtinchi.mucchi.tenplaceholder' })} />
						</Form.Item>
					</Col>
					<Col md={12}>
						<Form.Item
							name='ma'
							label={intl.formatMessage({ id: 'thongtinchi.mucchi.ma' })}
							rules={[...rules.required, ...rules.text, ...rules.length(20)]}
						>
							<Input placeholder={intl.formatMessage({ id: 'thongtinchi.mucchi.maplaceholder' })} />
						</Form.Item>
					</Col>

					<Col md={12}>
						<Form.Item
							name='donGia'
							label={intl.formatMessage({ id: 'thongtinchi.mucchi.mucchi' })}
							rules={[...rules.required]}
						>
							<InputNumber
								placeholder={intl.formatMessage({ id: 'thongtinchi.mucchi.mucchisplaceholder' })}
								min={0}
								addonAfter={selectAfter}
								style={{ width: '100%' }}
								formatter={inputFormat}
								parser={inputParse}
							/>
						</Form.Item>
					</Col>

					<Col md={12}>
						{maKhoanChi ? (
							<Form.Item label={intl.formatMessage({ id: 'thongtinchi.mucchi.khoanchi' })}>
								<Input
									value={recordKhoanChi?._id ? `${recordKhoanChi?.ten ?? ''} - ${recordKhoanChi.ma ?? ''}` : maKhoanChi}
									disabled
								/>
							</Form.Item>
						) : (
							<Form.Item
								name='maKhoanChi'
								label={intl.formatMessage({ id: 'thongtinchi.mucchi.khoanchi' })}
								rules={[...rules.required]}
							>
								<SelectKhoanChi hasCreate={false} selectMa />
							</Form.Item>
						)}
					</Col>
				</Row>

				{recordKhoanChi?.dinhKy ? (
					<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
						<Col span={24}>
							<b>{intl.formatMessage({ id: 'thongtinchi.mucchi.dinhky' })}</b>
						</Col>
						<Col md={12}>{selectDinhKy(recordKhoanChi.dinhKy)}</Col>
					</Row>
				) : null}

				{recordKhoanChi?.thuocTinhLoc ? (
					<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
						<Col span={24}>
							<b>{intl.formatMessage({ id: 'thongtinchi.mucchi.doituongapdung' })}</b>
						</Col>
						{Object.entries(EMaDoiTuongApDung).map(([val, item]) =>
							recordKhoanChi?.thuocTinhLoc?.includes(item) ? selectDoiTuongApDung(item) : null,
						)}
					</Row>
				) : null}

				<Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
					<Button loading={formSubmiting} style={{ marginRight: 8 }} htmlType='submit' type='primary'>
						{!edit
							? intl.formatMessage({ id: 'thongtinchi.mucchi.themmoi' })
							: intl.formatMessage({ id: 'global.button.luulai' })}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.dong' })}</Button>
				</Form.Item>
			</Form>
		</Card>
	);
};

export default FormItem;
