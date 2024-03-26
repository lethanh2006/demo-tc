import ButtonExtend from '@/components/Table/ButtonExtend';
import type { MucThuHocPhi } from '@/services/DaoTao/MucThuHocPhi/typing';
import rules from '@/utils/rules';
import { inputFormat, inputParse } from '@/utils/utils';
import { SaveOutlined } from '@ant-design/icons';
import { Card, Col, Form, InputNumber, Row, Space, Spin } from 'antd';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import SelectNamHoc from '../NamHoc/Select';
import TableHocPhiNhuCau from './components/TableHocPhiNhuCau';

const HocPhiNhuCauPage = () => {
	const { record, getOneModel, putModel, postModel, loading, formSubmiting } = useModel('daotao.hocphinhucau');
	const { record: recNamHoc, setRecord: setNamHoc, danhSach: danhSachNamHoc } = useModel('daotao.namhoc');
	const [inputHocPhi, setInputHocPhi] = useState<Partial<MucThuHocPhi.IHocPhiNhuCau>>();
	const [form] = Form.useForm();

	const getData = () =>
		getOneModel({ maNamHoc: recNamHoc?.ma }).then((rec) => {
			const mucTinChi: Partial<MucThuHocPhi.TSiSoToiThieu>[] = rec?.mucTinChi ?? [];
			const mienGiamSiSo: Partial<MucThuHocPhi.TMienGiam>[] = rec?.mienGiamSiSo ?? [];
			if (!rec?._id) {
				_.range(0, 3).forEach((val) => mucTinChi.push({ soTinChi: val + 2 }));
				_.range(0, 30).forEach((val) => mienGiamSiSo.push({ siSo: val + 1, phanTramMienGiam: 0 }));
			}

			form.setFieldsValue({ ...rec, mucTinChi, mienGiamSiSo });
			setInputHocPhi({ ...rec, mucTinChi, mienGiamSiSo });
		});

	useEffect(() => {
		form.resetFields();
		getData();
	}, [recNamHoc?.ma]);

	const onFinish = () => {
		if (record?._id) putModel(record._id, { ...inputHocPhi }, getData);
		else postModel({ ...inputHocPhi, maNamHoc: recNamHoc?.ma }, getData);
	};

	const onChangeSiSo = (val: number, index: number) => {
		const temp = { ...inputHocPhi };
		if (temp.mucTinChi?.length && temp.mucTinChi.length > index) temp.mucTinChi[index].siSo = val;
		setInputHocPhi(temp);
	};

	return (
		<Card title='Học phí học theo nhu cầu'>
			<Space wrap style={{ marginBottom: 18 }}>
				<SelectNamHoc
					isSetRecord={!recNamHoc?._id}
					style={{ width: 200 }}
					value={recNamHoc?._id}
					onChange={(val) => setNamHoc(danhSachNamHoc.find((item) => item._id === val))}
				/>
			</Space>

			<Form form={form} layout='horizontal' onFinish={onFinish}>
				<Spin spinning={loading}>
					<Row gutter={[12, 0]}>
						<Col span={24} md={12}>
							<Form.Item
								name='mucThuGoc'
								label='Mức học phí chuẩn 1 tín chỉ'
								rules={[...rules.required, ...rules.number(10000000, 0, false)]}
							>
								<InputNumber
									style={{ width: '100%' }}
									min={0}
									max={10000000}
									addonAfter='VND'
									formatter={inputFormat}
									parser={inputParse}
									placeholder='Nhập mức thu chuẩn'
									onChange={(val) => setInputHocPhi({ ...inputHocPhi, mucThuGoc: val || 0 })}
								/>
							</Form.Item>
						</Col>
					</Row>
					<Row gutter={[12, 12]}>
						<Col span={24}>
							<div className='fw500'>Số sinh viên chuẩn 1 lớp tín chỉ</div>
						</Col>
						{_.range(0, 3).map((i) => (
							<Col span={24} md={8} key={i}>
								<Form.Item
									name={['mucTinChi', i, 'siSo']}
									label={`Lớp ${i + 2} tín chỉ`}
									rules={[...rules.required, ...rules.number(100, 0, false)]}
								>
									<InputNumber
										style={{ width: '100%' }}
										min={0}
										max={100}
										addonAfter='SV'
										placeholder='Nhập sĩ số'
										onChange={(val) => onChangeSiSo(val || 0, i)}
									/>
								</Form.Item>
								<Form.Item name={['mucTinChi', i, 'soTinChi']} hidden />
							</Col>
						))}
					</Row>

					<TableHocPhiNhuCau input={inputHocPhi} setInput={setInputHocPhi} />
				</Spin>

				<div className='form-footer'>
					<ButtonExtend type='primary' htmlType='submit' notHideText icon={<SaveOutlined />} loading={formSubmiting}>
						Lưu lại
					</ButtonExtend>
				</div>
			</Form>
		</Card>
	);
};

export default HocPhiNhuCauPage;
