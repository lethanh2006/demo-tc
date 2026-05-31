import ExpandText from '@/components/ExpandText';
import ButtonExtend from '@/components/Table/ButtonExtend';
import ModalExpandable from '@/components/Table/ModalExpandable';
import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import UploadFile from '@/components/Upload/UploadFile';
import { colorTransactionStatus, ETransactionStatus, transactionStatus } from '@/services/TaiChinh/constant';
import { doiSoatNganHang, xemTruocDoiSoatNganHang } from '@/services/TaiChinh/Thu/GiaoDich';
import type { GiaoDich } from '@/services/TaiChinh/Thu/GiaoDich/typing';
import dayjs from '@/utils/dayjs';
import rules from '@/utils/rules';
import { genExcelFile, inputFormat, resetFieldsForm } from '@/utils/utils';
import { CheckOutlined, DownloadOutlined, InfoCircleOutlined } from '@ant-design/icons';
import { Button, Card, Checkbox, Col, Form, Radio, Row, Spin, Tag, Tooltip } from 'antd';
import fileDownload from 'js-file-download';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';
import FormGachNoThuCong from './FormGachNo';

const ModalDoiSoatNganHang = (props: {
	visible: boolean;
	setVisible: (val: boolean) => void;
	getData?: () => void;
}) => {
	const { chuyenVienGachNoModel, formSubmiting } = useModel('thu.giaodich');
	const { visible, setVisible, getData } = props;
	const [form] = Form.useForm();
	const [formGachNo] = Form.useForm();
	const [loading, setLoading] = useState<boolean>(false);
	const [dataResult, setDataResult] = useState<Record<string, any>[]>([]);
	const [valueForm, setValueForm] = useState<any>();
	const intl = useIntl();
	const initValueForm = { luuDoiSoat: true, checkCccd: 'default' };

	const mapResult = Object.values(ETransactionStatus).reduce<Partial<Record<ETransactionStatus, number>>>(
		(pre, cur) => {
			pre[cur] =
				dataResult.filter(
					(i) => i[intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.trangthaithanhtoan' })] === cur,
				).length ?? 0;
			return pre;
		},
		{},
	);
	const cntFailure = (mapResult[ETransactionStatus.CANCEL] ?? 0) + (mapResult[ETransactionStatus.PENDING] ?? 0);
	const hasFailure = !!cntFailure;

	useEffect(() => {
		if (!visible) {
			resetFieldsForm(form, initValueForm);
			resetFieldsForm(formGachNo, { transactionDate: dayjs() });
			setDataResult([]);
		}
	}, [visible]);

	const onFinish = (values: any): void => {
		setValueForm(values);
		setLoading(true);

		xemTruocDoiSoatNganHang(values, values?.luuDoiSoat, values?.checkCccd === 'cccd')
			.then((res) => {
				setDataResult(res.data?.data ?? []);
			})
			.catch((err) => console.log(err))
			.finally(() => setLoading(false));
	};

	const onGachNoMany = (values: any) => {
		const transToUpdate = dataResult.filter(
			(row) =>
				row['Kết quả tra soát'] === 'Thành công' &&
				[ETransactionStatus.CANCEL, ETransactionStatus.PENDING].includes(row['Trạng thái thanh toán']),
		);
		if (!transToUpdate.length) return;

		const payload: GiaoDich.TAdminPayBill[] = transToUpdate.map((trans) => ({
			identityCode: trans['Mã giao dịch'],
			amount: trans['So Tien Giao dich'],
			...values,
		}));
		chuyenVienGachNoModel(payload, getData)
			.then(() => {
				setVisible(false);
			})
			.catch(console.log);
	};

	const columns: IColumn<any>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.ngaygd' }),
			dataIndex: 'Ngay Giao dich',
			width: 100,
			align: 'center',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.sotien' }),
			dataIndex: 'So Tien Giao dich',
			width: 120,
			align: 'right',
			render: (val) => val && `${inputFormat(val)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.diengiai' }),
			dataIndex: 'Dien Giai',
			width: 250,
			filterType: 'string',
			render: (val) => val && <ExpandText>{val}</ExpandText>,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.ketquatrasoat' }),
			dataIndex: 'Kết quả tra soát',
			width: 140,
			render: (val) => val && <ExpandText>{val}</ExpandText>,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.thongtintrenhethong' }),
			width: 480,
			children: [
				{
					title: intl.formatMessage({ id: 'thongtinthu.giaodich.magd' }),
					dataIndex: 'Mã giao dịch',
					align: 'center',
					width: 120,
					filterType: 'string',
				},
				{
					title: intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.trangthaithanhtoan' }),
					dataIndex: 'Trạng thái thanh toán',
					width: 140,
					align: 'center',
					filterType: 'select',
					filterData: Object.values(ETransactionStatus)?.map((val) => ({
						label: transactionStatus[val],
						value: val,
					})),
					render: (val: ETransactionStatus) => (
						<Tag color={colorTransactionStatus[val]}>{transactionStatus[val] ?? ''}</Tag>
					),
				},
				{
					title: intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.tensanpham' }),
					dataIndex: 'Tên sản phẩm',
					width: 220,
					render: (val) => val && <ExpandText>{val}</ExpandText>,
				},
			],
		},
	];

	const onDownloadTemplate = () => {
		genExcelFile([['STT', 'Ngay Giao dich', 'So Tien Giao dich', 'Dien Giai']], 'BIỂU MẪU ĐỐI SOÁT NGÂN HÀNG.xlsx');
	};

	const onDownloadResult = () => {
		if (!dataResult.length) return;
		const headers = Array.from(new Set(dataResult.map((item) => Object.keys(item)).flat()));
		const data = dataResult.map((item) => headers.map((key) => item[key]));
		genExcelFile(
			[headers, ...data],
			intl.formatMessage(
				{ id: 'thongtinthu.giaodich.modaldoisoat.filename_ketqua' },
				{ val: dayjs().format('DDMMYYYY') },
			),
		);
		// setVisible(false);
	};

	const onDownloadResult1 = (): void => {
		setLoading(true);
		doiSoatNganHang(valueForm, valueForm?.luuDoiSoat)
			.then((res) => {
				fileDownload(res.data, `TraCuuKetQuaThanhToanNganHang_${dayjs().format('DDMMYYYY')}.xlsx`);
			})
			.catch((err) => console.log(err))
			.finally(() => setLoading(false));
	};

	const contentForm = () => (
		<Spin spinning={loading}>
			<Form form={form} layout='vertical' onFinish={onFinish} initialValues={initValueForm}>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24}>
						<Form.Item
							name='file'
							label={intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.taptin' })}
							rules={[...rules.fileRequired]}
						>
							<UploadFile drag />
						</Form.Item>
					</Col>

					<Col span={24} style={{ textAlign: 'center', margin: '8px auto 12px' }}>
						<i>{intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.sudungtapdulieumau' })}</i>
						<br />
						<Button icon={<DownloadOutlined />} type='link' onClick={() => onDownloadTemplate()}>
							{intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.taitaptinmau' })}
						</Button>
					</Col>

					<Col span={24}>
						<Form.Item name='checkCccd' label={intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.chedo' })}>
							<Radio.Group>
								<Radio value='default'>
									{intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.magiaodich' })}
								</Radio>
								<Radio value='cccd'>{intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.cccd' })}</Radio>
							</Radio.Group>
						</Form.Item>
					</Col>

					<Col span={24}>
						<Form.Item name='luuDoiSoat' valuePropName='checked' initialValue={true}>
							<Checkbox>
								{intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.luulichsu' })}{' '}
								<Tooltip title={intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.luulichsutooltip' })}>
									<InfoCircleOutlined />
								</Tooltip>
							</Checkbox>
						</Form.Item>
					</Col>
				</Row>

				<div className='form-footer'>
					<Button type='primary' htmlType='submit' loading={loading}>
						{intl.formatMessage({ id: 'global.button.xacnhan' })}
					</Button>
					<Button onClick={() => setVisible(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
				</div>
			</Form>
		</Spin>
	);

	const contentResult = () => (
		<>
			<Row gutter={[8, 8]} style={{ marginBottom: 12 }}>
				{/* <Col span={24} md={6}>
					<Card className='card-stat-small'>
						<span className='num'>{dataResult.length ?? 0}</span>
						<span>{intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.tonggiaodich' })}</span>
					</Card>
				</Col> */}
				<Col span={24} md={6}>
					<Card className='card-stat-small'>
						<span className='num'>{dataResult.filter((i) => !!i['Mã giao dịch']).length}</span>
						<span>{intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.gdcothongtin' })}</span>
					</Card>
				</Col>
				<Col span={24} md={6}>
					<Card className='card-stat-small'>
						<span className='num' style={{ color: 'green' }}>
							{mapResult[ETransactionStatus.SUCCESS]}
						</span>
						<span>{intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.gdthanhcong' })}</span>
					</Card>
				</Col>
				<Col span={24} md={6}>
					<Card className='card-stat-small'>
						<span className='num' style={{ color: 'blue' }}>
							{mapResult[ETransactionStatus.PENDING]}
						</span>
						<span>{intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.gdchuathanhcong' })}</span>
					</Card>
				</Col>
				<Col span={24} md={6}>
					<Card className='card-stat-small'>
						<span className='num' style={{ color: 'orange' }}>
							{mapResult[ETransactionStatus.CANCEL]}
						</span>
						<span>{intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.gddahuy' })}</span>
					</Card>
				</Col>
			</Row>

			<TableStaticData data={dataResult} columns={columns} addStt size='small' hasTotal />

			<div>
				<b className='text-error'>{intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.chuthich' })}:</b>
				<br />
				<ul>
					<li>
						<u>{intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.gdcothongtin' })}</u>:{' '}
						{intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.chuthich1' }).split(':')[1]}
					</li>
					<li>
						<u>{intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.gdthanhcong' })}</u>:{' '}
						{intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.chuthich2' }).split(':')[1]}
					</li>
					<li>
						<u>{intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.gdchuathanhcong' })}</u>:{' '}
						{intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.chuthich3' }).split(':')[1]}
					</li>
					<li>
						<u>{intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.gddahuy' })}</u>:{' '}
						{intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.chuthich4' }).split(':')[1]}
					</li>
					<li>{intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.chuthich5' })}</li>
				</ul>
			</div>

			<Form form={formGachNo} layout='vertical' onFinish={onGachNoMany}>
				{hasFailure && <FormGachNoThuCong />}

				<div className='form-footer'>
					<ButtonExtend
						type='primary'
						htmlType='submit'
						disabled={!hasFailure}
						loading={formSubmiting}
						icon={<CheckOutlined />}
						notHideText
						tooltip={
							!hasFailure
								? intl.formatMessage({
										id: 'thongtinthu.giaodich.modaldoisoat.giaodichhoanthanhmessage',
									})
								: undefined
						}
					>
						{intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.gachnothucong' })} ({cntFailure})
					</ButtonExtend>
					<Button icon={<DownloadOutlined />} onClick={() => onDownloadResult()} loading={loading}>
						{intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.taixuongketqua' })}
					</Button>
					<Button onClick={() => setVisible(false)}>{intl.formatMessage({ id: 'global.button.dong' })}</Button>
				</div>
			</Form>
		</>
	);

	return (
		<ModalExpandable
			title={intl.formatMessage({ id: 'thongtinthu.giaodich.modaldoisoat.title' })}
			open={visible}
			onCancel={() => setVisible(false)}
			footer={null}
			destroyOnClose
			width={dataResult.length > 0 ? 1200 : 600}
		>
			<div style={{ display: dataResult.length > 0 ? 'block' : 'none' }}>{contentResult()}</div>
			<div style={{ display: dataResult.length > 0 ? 'none' : 'block' }}>{contentForm()}</div>
		</ModalExpandable>
	);
};

export default ModalDoiSoatNganHang;
