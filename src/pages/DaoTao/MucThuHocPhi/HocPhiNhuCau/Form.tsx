import type { MucThuHocPhi } from '@/services/DaoTao/MucThuHocPhi/typing';
import rules from '@/utils/rules';
import { inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, Form, InputNumber, Row } from 'antd';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';
import SelectCoSoDaoTao from '../../CoSoDaoTao/Select';
import SelectHinhThuc from '../../HinhThuc/Select';
import SelectNganhCoSo from '../../Nganh/Select';
import SelectTinhChatCt from '../../TinhChatChuongTrinh/Select';
import SelectTrinhDo from '../../TrinhDo/Select';
import TableHocPhiNhuCau from './Table';

const FormHocPhiNhuCau = (props: { title?: string; getData?: () => void; [key: string]: any }) => {
	const intl = useIntl();
	const { record, putModel, postModel, formSubmiting, visibleForm, setVisibleForm, edit } =
		useModel('daotao.hocphinhucau');
	const { record: recNamHoc } = useModel('daotao.namhoc');
	const [inputHocPhi, setInputHocPhi] = useState<Partial<MucThuHocPhi.IHocPhiNhuCau>>();
	const [form] = Form.useForm();
	const { title, getData } = props;
	const maTrinhDo = Form.useWatch('maTrinhDo', form);

	const fillData = () => {
		const mucTinChi: Partial<MucThuHocPhi.TSiSoToiThieu>[] = record?.mucTinChi ?? [];
		const mienGiamSiSo: Partial<MucThuHocPhi.TMienGiam>[] = record?.mienGiamSiSo ?? [];
		if (!record?._id) {
			_.range(0, 4).forEach((val) => mucTinChi.push({ soTinChi: val + 1 }));
			_.range(0, 30).forEach((val) => {
				mienGiamSiSo.push({ siSo: val + 1, phanTramMienGiam: 0, soTinChi: 1 });
				mienGiamSiSo.push({ siSo: val + 1, phanTramMienGiam: 0, soTinChi: 2 });
				mienGiamSiSo.push({ siSo: val + 1, phanTramMienGiam: 0, soTinChi: 3 });
				mienGiamSiSo.push({ siSo: val + 1, phanTramMienGiam: 0, soTinChi: 4 });
			});
		}

		form.setFieldsValue({ ...record, mucTinChi, mienGiamSiSo });
		setInputHocPhi({ mucThuGoc: record?.mucThuGoc, mucTinChi, mienGiamSiSo });
	};

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else {
			form.resetFields();
			fillData();
		}
	}, [record?._id, visibleForm]);

	const onFinish = (values: MucThuHocPhi.IHocPhiNhuCau) => {
		if (record?._id)
			putModel(record._id, { ...values, ...inputHocPhi }, getData)
				.then()
				.catch((er) => console.log(er));
		else
			postModel({ ...values, ...inputHocPhi, maNamHoc: recNamHoc?.ma }, getData)
				.then()
				.catch((er) => console.log(er));
	};

	const onChangeSiSo = (val: number, index: number) => {
		const temp = { ...inputHocPhi };
		if (temp.mucTinChi?.length && temp.mucTinChi.length > index) temp.mucTinChi[index].siSo = val;
		setInputHocPhi(temp);
	};

	return (
		<Card
			title={`${intl.formatMessage({
				id: edit ? 'global.button.chinhsua' : 'global.button.themmoi',
			})} ${title?.toLowerCase()}`}
		>
			<Form form={form} layout='vertical' onFinish={onFinish}>
				<Row gutter={[12, 0]}>
					<Col span={24}>
						<div className='fw500'>{intl.formatMessage({ id: 'thongtinthu.mucthu.doituongsinhvien' })}</div>
					</Col>
					<Col span={12} md={6}>
						<Form.Item
							name='maTrinhDo'
							label={intl.formatMessage({ id: 'thongtinthu.mucthu.trinhdo' })}
							rules={[...rules.required]}
						>
							<SelectTrinhDo selectMa hasDefault />
						</Form.Item>
					</Col>
					<Col span={12} md={6}>
						<Form.Item
							name='maHinhThuc'
							label={intl.formatMessage({ id: 'thongtinthu.mucthu.hinhthuc' })}
							rules={[...rules.required]}
						>
							<SelectHinhThuc selectMa hasDefault />
						</Form.Item>
					</Col>
					<Col span={12} md={6}>
						<Form.Item
							name='maTinhChat'
							label={intl.formatMessage({ id: 'thongtinthu.mucthu.tinhchatctdt' })}
							rules={[...rules.required]}
						>
							<SelectTinhChatCt hideAll hasDefault />
						</Form.Item>
					</Col>
					<Col span={12} md={6}>
						<Form.Item
							name='maCSDT'
							label={intl.formatMessage({ id: 'thongtinthu.mucthu.csdt' })}
							rules={[...rules.required]}
						>
							<SelectCoSoDaoTao hideAll hasDefault />
						</Form.Item>
					</Col>
				</Row>

				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24}>
						<Form.Item
							name='listMaNganh'
							label={intl.formatMessage({ id: 'thongtinthu.mucthu.apdungnganh' })}
							rules={[...rules.required]}
						>
							<SelectNganhCoSo selectMa multiple condition={{ maTrinhDo }} />
						</Form.Item>
					</Col>

					<Col span={24} md={12}>
						<Form.Item
							name='mucThuGoc'
							label={intl.formatMessage({ id: 'thongtinthu.mucthu.muchocphichuan1tin' })}
							rules={[...rules.required, ...rules.number(10000000, 0, false)]}
						>
							<InputNumber
								style={{ width: '100%' }}
								min={0}
								max={10000000}
								addonAfter={intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
								formatter={inputFormat}
								parser={inputParse}
								placeholder={intl.formatMessage({ id: 'thongtinthu.mucthu.nhapmucthuchuan' })}
								onChange={(val) => setInputHocPhi({ ...inputHocPhi, mucThuGoc: val || 0 })}
							/>
						</Form.Item>
					</Col>
				</Row>

				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24}>
						<div className='fw500'>{intl.formatMessage({ id: 'thongtinthu.mucthu.sosinhvienchuan' })}</div>
					</Col>
					{_.range(0, 4).map((i) => (
						<Col span={24} md={6} key={i}>
							<Form.Item
								name={['mucTinChi', i, 'siSo']}
								label={intl.formatMessage({ id: 'thongtinthu.mucthu.loptinchi' }, { val: i + 1 })}
								rules={[...rules.required, ...rules.number(100, 0, false)]}
							>
								<InputNumber
									style={{ width: '100%' }}
									min={0}
									max={100}
									addonAfter={intl.formatMessage({ id: 'thongtinthu.mucthu.sv' })}
									placeholder={intl.formatMessage({ id: 'thongtinthu.mucthu.nhapsiso' })}
									onChange={(val) => onChangeSiSo(val || 0, i)}
								/>
							</Form.Item>
							<Form.Item name={['mucTinChi', i, 'soTinChi']} hidden />
						</Col>
					))}
				</Row>

				<TableHocPhiNhuCau input={inputHocPhi} setInput={setInputHocPhi} />

				<div className='form-footer'>
					<Button type='primary' htmlType='submit' loading={formSubmiting}>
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

export default FormHocPhiNhuCau;
