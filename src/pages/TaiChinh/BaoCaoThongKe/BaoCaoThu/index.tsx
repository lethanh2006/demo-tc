import SelectDotThu from '@/pages/TaiChinh/Thu/DotThu/components/Select';
import SelectKhoanThu from '@/pages/TaiChinh/Thu/KhoanThu/components/Select';
import SelectnguonThu from '@/pages/TaiChinh/Thu/NguonThu/components/Select';
import { EKieuHienThi } from '@/services/TaiChinh/constant';
import { getExportThongKeThu, getTongHopThu } from '@/services/TaiChinh/ThongKe';
import { type ThongKeTaiChinh } from '@/services/TaiChinh/ThongKe/typing';
import dayjs from '@/utils/dayjs';
import { tienVietNam } from '@/utils/utils';
import { ExportOutlined } from '@ant-design/icons';
import { Button, Col, DatePicker, Form, Row, Select } from 'antd';
import fileDownload from 'js-file-download';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';
import BaoCaoThuTheoDichVu from './BaoCaoThuTheoDichVu';
import BaoCaoThuTheoNgay from './BaoCaoThuTheoNgay';
import BaoCaoThuTheoTrangThai from './BaoCaoThuTheoTrangThai';

const BaoCaoThu = () => {
	const { setFilterParams, filterParams } = useModel('thongketaichinh');
	const [dataTongHop, setDataTongHop] = useState<{ tongPhaiThu: number; tongDaThu: number }>();
	const { getAllModel: getAllKhoanThu } = useModel('thu.khoanthu');
	const { getAllModel: getAllDotThu } = useModel('thu.dotthu');
	const [form] = Form.useForm<ThongKeTaiChinh.TFilterBaoCao>();
	const currentYear = dayjs().year();
	const intl = useIntl();

	const getParams = (values: ThongKeTaiChinh.TFilterBaoCao) => {
		const { thoiGian, kieuHienThi, ...val } = values;
		const params = {
			...filterParams,
			...val,
			thoiGianBatDau: thoiGian?.[0].toISOString(),
			thoiGianKetThuc: thoiGian?.[1].toISOString(),
		};
		setFilterParams(params);
		return params;
	};

	const onFinish = () => {
		form.validateFields().then((values) => {
			const params = getParams(values);
			getTongHopThu(params).then((response) => {
				setDataTongHop(response.data?.data);
			});
		});
	};

	useEffect(() => {
		onFinish();
	}, []);

	const onExport = () => {
		form.validateFields().then((values) => {
			const params = getParams(values);
			getExportThongKeThu(params).then((response) => {
				fileDownload(response.data, `${intl.formatMessage({ id: 'baocaothongke.baocaothu.fileName' })}.xlsx`);
			});
		});
	};

	const onChangeNam = (nam: any) => {
		if (filterParams?.kieuHienThi === EKieuHienThi.NGAY && !nam)
			setFilterParams({ ...filterParams, kieuHienThi: EKieuHienThi.NAM });
		onFinish();
	};

	const onChangeNguonThu = (nguonThu: any) => {
		if (nguonThu) {
			getAllKhoanThu(false, undefined, { nguonThu });
		}
		form.setFieldsValue({ khoan: undefined, dot: undefined });
		onFinish();
	};

	const onChangeKhoanThu = (khoanThu: any) => {
		if (khoanThu) {
			form.setFieldsValue({ dot: undefined });
		}
		//@ts-ignore
		getAllDotThu(false, undefined, { khoanThu });
		onFinish();
	};

	return (
		<>
			<Form form={form} layout='vertical'>
				<Row style={{ gap: 8, marginBottom: 16 }}>
					<Form.Item name='nam' label='' initialValue={currentYear}>
						<Select
							options={_.range(2023, currentYear + 1).map((y) => ({ key: y, value: y, label: y }))}
							optionFilterProp='label'
							style={{ width: 100 }}
							allowClear
							onChange={onChangeNam}
						/>
					</Form.Item>
					<Form.Item name='nguon' label=''>
						<SelectnguonThu allowClear hasCreate={false} style={{ width: 250 }} onChange={onChangeNguonThu} />
					</Form.Item>
					<Form.Item name='khoan' label=''>
						<SelectKhoanThu allowClear hasCreate={false} style={{ width: 250 }} onChange={onChangeKhoanThu} />
					</Form.Item>
					<Form.Item name='dot' label=''>
						<SelectDotThu allowClear hasCreate={false} style={{ width: 250 }} onChange={onChangeNam} />
					</Form.Item>
					<Form.Item name='thoiGian' label=''>
						<DatePicker.RangePicker
							format={'DD/MM/YYYY'}
							style={{ width: 250 }}
							onChange={(values) => onChangeNam(values?.[0])}
							allowClear
						/>
					</Form.Item>

					<Button icon={<ExportOutlined />} onClick={onExport}>
						{intl.formatMessage({ id: 'baocaothongke.baocaothu.xuatThongKe' })}
					</Button>
				</Row>
			</Form>

			<Row gutter={[16, 16]}>
				<Col span={24}>
					{intl.formatMessage({ id: 'baocaothongke.baocaothu.tongPhaiThu' })}:{' '}
					<b>{tienVietNam(dataTongHop?.tongPhaiThu ?? 0)}</b>
					<br />
					{intl.formatMessage({ id: 'baocaothongke.baocaothu.tongDaThu' })}:{' '}
					<b>{tienVietNam(dataTongHop?.tongDaThu ?? 0)}</b>
				</Col>

				<Col span={24}>
					<BaoCaoThuTheoNgay />
				</Col>
				<Col span={24}>
					<BaoCaoThuTheoDichVu />
				</Col>
				<Col span={24}>
					<BaoCaoThuTheoTrangThai />
				</Col>
			</Row>
		</>
	);
};

export default BaoCaoThu;
