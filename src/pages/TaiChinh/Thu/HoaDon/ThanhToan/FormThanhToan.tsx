import MyDatePicker from '@/components/MyDatePicker';
import ButtonExtend from '@/components/Table/ButtonExtend';
import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import type { GiaoDich } from '@/services/TaiChinh/Thu/GiaoDich/typing';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import { ETransactionPaymentType, transactionPaymentLabel } from '@/services/TaiChinh/constant';
import dayjs from '@/utils/dayjs';
import rules from '@/utils/rules';
import { inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import { DownOutlined, SaveOutlined, UpOutlined } from '@ant-design/icons';
import { Button, Col, Form, Input, InputNumber, Popconfirm, Radio, Row, Select, Space, Table, message } from 'antd';
import _ from 'lodash';
import { useEffect, useRef, useState } from 'react';
import { useReactToPrint } from 'react-to-print';
import { useIntl, useModel } from 'umi';
import ThanhToanKTMModal from '../ThanhToanKTM';
import PrintBienLai from './PrintBienLai';

const FormThanhToan = (props: { getData: () => void }) => {
	const intl = useIntl();
	const { getData } = props;
	const { formSubmiting, danhSach, selectedIds, setSelectedIds, visibleThanhToan, setVisibleThanhToan, getAllModel } =
		useModel('thu.hoadonchitiet');
	const { getSoDuViSinhVienModel, soDuVi, chuyenVienThanhToanModel } = useModel('thu.giaodich');
	const { record: recHoaDon } = useModel('thu.hoadon');
	const [form] = Form.useForm();
	const dataHienThi = danhSach.filter((item) => selectedIds?.includes(item._id)) ?? [];
	const payList: Record<string, number> = Form.useWatch('payList', form);
	const topupAmount: number = Form.useWatch('topupAmount', form) ?? 0;
	const transactionDate: Date = Form.useWatch('transactionDate', form);
	const totalPay = _.sum(Object.values(payList ?? {})) ?? 0;
	const totalSauThanhToan = (soDuVi ?? 0) + topupAmount - totalPay;
	const typePay: number = Form.useWatch('typePay', form) ?? -1;
	const contentRef = useRef(null);
	const [visibleKTM, setVisibleKTM] = useState<boolean>(false);

	const handlePrintBienLai = useReactToPrint({ contentRef });

	const getBillItems = () =>
		recHoaDon?.identityCode && getAllModel(undefined, undefined, { billIdentityCode: recHoaDon?.identityCode });

	/** Tự động điền số tiền nộp vào các Bill Items */
	const onNop = (amountPay: number = topupAmount, wallet: number = soDuVi) => {
		const data = [...dataHienThi].sort((a, b) => (a.amountRemaining - b.amountRemaining) * typePay);
		const pay: any = {};
		let remain = amountPay + wallet;
		data.forEach((item) => {
			if (remain > 0) {
				const payItem = item.amountRemaining;
				pay[item._id] = remain >= payItem ? payItem : remain;
				remain -= payItem;
			} else pay[item._id] = 0;
		});
		form.setFieldsValue({ payList: pay });
	};

	/** Tự động tính số tiền cần thanh toán => Fill vào số tiền */
	const onDien = () => {
		const totalPhaiNop1 = _.sumBy(dataHienThi, (item) => item.amountRemaining);
		const remain = totalPhaiNop1 - (soDuVi ?? 0);
		form.setFieldsValue({ topupAmount: remain < 0 ? 0 : remain });
		onNop(remain);
	};

	useEffect(() => {
		if (!visibleThanhToan) resetFieldsForm(form);
		else {
			if (recHoaDon?.userSsoId && recHoaDon.idDotThu)
				getSoDuViSinhVienModel(recHoaDon?.userSsoId, recHoaDon.idDotThu).then((wallet) => onNop(0, wallet));
			form.setFieldsValue({
				typePay: -1,
				transactionDate: dayjs().toISOString(),
				topupAmount: 0,
				paymentType: ETransactionPaymentType.MANUAL,
			});
		}
	}, [recHoaDon?.userSsoId, visibleThanhToan]);

	const onChangePayList = (item: GiaoDich.TPayItem) => {
		const newPayList = { ...payList, ...{ [item.billItemId]: item.amount } };
		const totalPhaiNop1 = _.sum(Object.values(newPayList));
		const remain = totalPhaiNop1 - (soDuVi ?? 0);
		form.setFieldsValue({ topupAmount: remain < 0 ? 0 : remain });
	};

	const onFinish = (values: any) => {
		if (!totalPay) {
			message.warning(intl.formatMessage({ id: 'thongtinthu.hoadon.thanhtoan.warningchuathanhtoan' }));
			return;
		}
		const transactionBillItems = Object.entries(values?.payList).map(([billItemId, amount1]) => ({
			billItemId,
			amount: amount1,
		}));
		const data: GiaoDich.TChuyenVienThanhToan = {
			...values,
			billIdentityCode: recHoaDon?.identityCode,
			transactionBillItems,
		};

		chuyenVienThanhToanModel(data)
			.then(() => {
				setSelectedIds([]);
				getData();
				getBillItems();
				setVisibleThanhToan(false);
			})
			.catch((err) => console.log(err));
	};

	const columns: IColumn<HoaDon.IBillItem & { index: number }>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.noidung' }),
			dataIndex: 'ten',
			width: 240,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.thanhtien' }),
			dataIndex: 'amountDue',
			width: 120,
			align: 'right',
			render: (val) => `${inputFormat(val)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.uudai' }),
			dataIndex: 'amountDiscount',
			width: 120,
			align: 'right',
			render: (val) => val && `${inputFormat(val)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.dathanhtoan' }),
			dataIndex: 'amountPaid',
			width: 120,
			align: 'right',
			render: (val) => `${inputFormat(val)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.thongtin.sotienconlai' }),
			dataIndex: 'amountRemaining',
			width: 120,
			align: 'right',
			render: (val) => `${inputFormat(val)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.ktm.thanhtoan' }),
			width: 140,
			align: 'right',
			render: (val, rec) => (
				<Form.Item noStyle name={['payList', rec?._id]}>
					<InputNumber
						onChange={(value) => onChangePayList({ billItemId: rec._id, amount: value ?? 0 })}
						step={1000}
						min={0}
						max={rec.amountRemaining}
						formatter={inputFormat}
						parser={inputParse}
						style={{ width: '100%' }}
						placeholder={intl.formatMessage({ id: 'thongtinthu.hoadon.thanhtoan.nhapsotien' })}
						// addonAfter='VND'
					/>
				</Form.Item>
			),
		},
	];

	return (
		<>
			<Form layout='vertical' form={form} onFinish={onFinish}>
				{!!recHoaDon?.idDotThu ? (
					<Row gutter={[12, 12]}>
						<Col span={24} md={8}>
							<Form.Item
								label={
									<b className='text-success'>
										{intl.formatMessage({ id: 'thongtinthu.hoadon.thanhtoan.soduvikhadung' })}
									</b>
								}
							>
								<InputNumber
									value={soDuVi}
									readOnly
									addonAfter={intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
									formatter={inputFormat}
									style={{ width: '100%' }}
								/>
							</Form.Item>
						</Col>
					</Row>
				) : null}

				<Row gutter={[12, 0]}>
					<Col span={24} md={8}>
						<Form.Item
							name='topupAmount'
							label={
								<b className='text-error'>{intl.formatMessage({ id: 'thongtinthu.hoadon.thanhtoan.sotiennopthem' })}</b>
							}
						>
							<InputNumber
								step={1000}
								addonAfter={intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
								formatter={inputFormat}
								parser={inputParse}
								style={{ width: '100%' }}
								placeholder={intl.formatMessage({ id: 'thongtinthu.hoadon.thanhtoan.nhapsotien' })}
								min={0}
							/>
						</Form.Item>
					</Col>
					<Col span={24} md={16}>
						<Form.Item name='typePay' label={intl.formatMessage({ id: 'thongtinthu.hoadon.thanhtoan.chonkieunop' })}>
							<Radio.Group>
								<Radio value={-1}>{intl.formatMessage({ id: 'thongtinthu.hoadon.thanhtoan.noplondenho' })}</Radio>
								<Radio value={1}>{intl.formatMessage({ id: 'thongtinthu.hoadon.thanhtoan.nopnhodenlon' })}</Radio>
							</Radio.Group>
						</Form.Item>
					</Col>
					<Col span={24}>
						<Space style={{ marginBottom: 12, marginTop: 12 }}>
							<Button icon={<DownOutlined />} onClick={() => onNop()}>
								{intl.formatMessage({ id: 'thongtinthu.hoadon.thanhtoan.nop' })}
							</Button>
							<Button icon={<UpOutlined />} onClick={onDien}>
								{intl.formatMessage({ id: 'thongtinthu.hoadon.thanhtoan.dien' })}
							</Button>
						</Space>
					</Col>
				</Row>

				<Row gutter={[12, 12]}>
					<Col span={24}>
						<div className='fw500'>{intl.formatMessage({ id: 'thongtinthu.hoadon.thanhtoan.danhsachkhoanphi' })}</div>
						<TableStaticData
							data={dataHienThi}
							addStt
							columns={columns}
							size='small'
							otherProps={{
								pagination: false,
								summary: (pageData: readonly HoaDon.IBillItem[]) => {
									const totalDue = _.sumBy(pageData, (item) => item.amountDue);
									const totalUuDai = _.sumBy(pageData, (item) => item.amountDiscount);
									const totalPaid = _.sumBy(pageData, (item) => item.amountPaid);
									const totalRemain = _.sumBy(pageData, (item) => item.amountRemaining);

									return (
										<>
											<Table.Summary.Row>
												<Table.Summary.Cell index={0} colSpan={2}>
													<b>{intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.tongcong' })}</b>
												</Table.Summary.Cell>
												<Table.Summary.Cell align={'right'} index={1}>
													{inputFormat(totalDue ?? 0)} {intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
												</Table.Summary.Cell>
												<Table.Summary.Cell align={'right'} index={2}>
													{inputFormat(totalUuDai ?? 0)} {intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
												</Table.Summary.Cell>
												<Table.Summary.Cell align={'right'} index={3}>
													{inputFormat(totalPaid ?? 0)} {intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
												</Table.Summary.Cell>
												<Table.Summary.Cell align={'right'} index={4}>
													<b>{inputFormat(totalRemain ?? 0)} {intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}</b>
												</Table.Summary.Cell>
												<Table.Summary.Cell align={'right'} index={5}>
													<b className={totalRemain === totalPay ? 'text-success' : 'text-error'}>
														{inputFormat(totalPay ?? 0)} {intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
													</b>{' '}
													(3)
												</Table.Summary.Cell>
											</Table.Summary.Row>

											{!!recHoaDon?.idDotThu ? (
												<Table.Summary.Row>
													<Table.Summary.Cell index={0} colSpan={2}>
														<b>
															{intl.formatMessage({
																id: 'thongtinthu.hoadon.thanhtoan.soduvisauthanhtoan',
															})}
														</b>{' '}
														(1+2-3)
													</Table.Summary.Cell>
													<Table.Summary.Cell align={'right'} index={1}>
														<b> {inputFormat(totalSauThanhToan ?? 0)} {intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}</b>
													</Table.Summary.Cell>
												</Table.Summary.Row>
											) : null}
										</>
									);
								},
							}}
						/>
					</Col>

					<Col span={24} md={8}>
						<Form.Item
							name='paymentType'
							rules={[...rules.required]}
							label={intl.formatMessage({ id: 'thongtinthu.hoadon.thanhtoan.phuongthucthanhtoan' })}
						>
							<Select
								options={[ETransactionPaymentType.MANUAL, ETransactionPaymentType.BANK].map((item) => ({
									key: item,
									value: item,
									label: transactionPaymentLabel[item],
								}))}
								placeholder={intl.formatMessage({ id: 'thongtinthu.hoadon.thanhtoan.chonphuongthucthanhtoan' })}
							/>
						</Form.Item>
					</Col>
					<Col span={24} md={8}>
						<Form.Item
							name='transactionDate'
							rules={[...rules.required]}
							label={intl.formatMessage({ id: 'thongtinthu.hoadon.thanhtoan.thoigianthanhtoan' })}
						>
							<MyDatePicker
								showTime
								format='HH:mm DD/MM/YYYY'
								placeholder={intl.formatMessage({ id: 'thongtinthu.hoadon.thanhtoan.chonthoigian' })}
								disabledDate={(cur) => dayjs(cur).isAfter(dayjs())}
							/>
						</Form.Item>
					</Col>
					<Col span={24} md={8}>
						<Form.Item
							name='ghiChu'
							rules={[...rules.text, ...rules.length(200)]}
							label={intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.ghichu' })}
						>
							<Input placeholder={intl.formatMessage({ id: 'thongtinthu.phieuthu.note_placeholder' })} />
						</Form.Item>
					</Col>
				</Row>

				<div className='form-footer'>
					<ButtonExtend disabled={!topupAmount} onClick={() => handlePrintBienLai()}>
						{intl.formatMessage({ id: 'thongtinthu.hoadon.thanhtoan.inbienlai' })}
					</ButtonExtend>
					<Popconfirm
						disabled={totalSauThanhToan < 0 || !totalPay}
						title={
							<>
								{intl.formatMessage({ id: 'thongtinthu.hoadon.thanhtoan.confirmsodutruoc' })}:{' '}
								<b>{inputFormat(soDuVi)} {intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}</b>
								<br />
								{intl.formatMessage({ id: 'thongtinthu.hoadon.thanhtoan.confirmnopthem' })}:{' '}
								<b className='text-success'>{inputFormat(topupAmount)} {intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}</b>
								<br />
								{intl.formatMessage({ id: 'thongtinthu.hoadon.thanhtoan.confirmtongthanhtoan' })}:{' '}
								<b className='text-error'>{inputFormat(totalPay)} {intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}</b>
								<br />
								{intl.formatMessage({ id: 'thongtinthu.hoadon.thanhtoan.confirmsoducon' })}:{' '}
								<b>{inputFormat(totalSauThanhToan)} {intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}</b>
								<br />
								{intl.formatMessage({ id: 'thongtinthu.hoadon.thanhtoan.confirmxacnhan' })}
							</>
						}
						onConfirm={() => form.submit()}
					>
						<Button
							disabled={totalSauThanhToan < 0 || !totalPay}
							loading={formSubmiting}
							type='primary'
							icon={<SaveOutlined />}
						>
							{intl.formatMessage({ id: 'global.button.luulai' })}
						</Button>
					</Popconfirm>

					<Button
						disabled={totalSauThanhToan < 0 || !totalPay}
						className='btn-success'
						onClick={() => setVisibleKTM(true)}
					>
						{intl.formatMessage({ id: 'thongtinthu.hoadon.thanhtoan.thanhtoanktm' })}
					</Button>

					<Button onClick={() => setVisibleThanhToan(false)}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
				</div>
			</Form>

			<PrintBienLai
				ref={contentRef}
				dataHienThi={dataHienThi.map((item) => ({ ...item, amountDue: payList?.[item._id] ?? 0 }))}
				transactionDate={transactionDate}
				topupAmount={topupAmount}
			/>

			<ThanhToanKTMModal
				visible={visibleKTM}
				onCancel={() => setVisibleKTM(false)}
				form={form}
				onOk={() => {
					setSelectedIds([]);
					getData();
					getBillItems();
					setVisibleKTM(false);
					setVisibleThanhToan(false);
				}}
				amount={topupAmount}
				thanhToan={totalPay}
			/>
		</>
	);
};

export default FormThanhToan;
