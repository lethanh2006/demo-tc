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
import { useCallback, useEffect, useRef, useState } from 'react';
import ReactToPrint from 'react-to-print';
import { useModel } from 'umi';
import ThanhToanKTMModal from '../ThanhToanKTM';
import PrintBienLai from './PrintBienLai';

const FormThanhToan = (props: { getData: () => void }) => {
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
	const componentRef = useRef(null);
	const [visibleKTM, setVisibleKTM] = useState<boolean>(false);

	const reactToPrintContent = useCallback(() => componentRef.current, [componentRef.current]);

	const reactToPrintTrigger = useCallback(
		() => <ButtonExtend disabled={!topupAmount}>In biên lai</ButtonExtend>,
		[topupAmount],
	);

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
			message.warn('Chưa thanh toán cho khoản thu nào');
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
			title: 'Nội dung',
			dataIndex: 'ten',
			width: 240,
		},
		{
			title: 'Thành tiền',
			dataIndex: 'amountDue',
			width: 120,
			align: 'right',
			render: (val) => `${inputFormat(val)} VND`,
		},
		{
			title: 'Ưu đãi',
			dataIndex: 'amountDiscount',
			width: 120,
			align: 'right',
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Đã TT',
			dataIndex: 'amountPaid',
			width: 120,
			align: 'right',
			render: (val) => `${inputFormat(val)} VND`,
		},
		{
			title: 'Còn lại',
			dataIndex: 'amountRemaining',
			width: 120,
			align: 'right',
			render: (val) => `${inputFormat(val)} VND`,
		},
		{
			title: 'Thanh toán',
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
						placeholder='Nhập số tiền'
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
							<Form.Item label={<b className='text-success'>Số dư ví sinh viên khả dụng (1)</b>}>
								<InputNumber
									value={soDuVi}
									readOnly
									addonAfter='VND'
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
							label={<b className='text-error'>Số tiền sinh viên nộp thêm cho chuyên viên (2)</b>}
						>
							<InputNumber
								step={1000}
								addonAfter='VND'
								formatter={inputFormat}
								parser={inputParse}
								style={{ width: '100%' }}
								placeholder={'Nhập số tiền'}
								min={0}
							/>
						</Form.Item>
					</Col>
					<Col span={24} md={16}>
						<Form.Item name='typePay' label={'Chọn kiểu nộp'}>
							<Radio.Group>
								<Radio value={-1}>Nộp các khoản từ lớn đến nhỏ</Radio>
								<Radio value={1}>Nộp các khoản từ nhỏ đến lớn</Radio>
							</Radio.Group>
						</Form.Item>
					</Col>
					<Col span={24}>
						<Space style={{ marginBottom: 12, marginTop: 12 }}>
							<Button icon={<DownOutlined />} onClick={() => onNop()}>
								Nộp
							</Button>
							<Button icon={<UpOutlined />} onClick={onDien}>
								Điền
							</Button>
						</Space>
					</Col>
				</Row>

				<Row gutter={[12, 12]}>
					<Col span={24}>
						<div className='fw500'>Danh sách khoản phí</div>
						<TableStaticData
							data={dataHienThi}
							addStt
							columns={columns}
							size='small'
							otherProps={{
								pagination: false,
								summary: (pageData: HoaDon.IBillItem[]) => {
									const totalDue = _.sumBy(pageData, (item) => item.amountDue);
									const totalUuDai = _.sumBy(pageData, (item) => item.amountDiscount);
									const totalPaid = _.sumBy(pageData, (item) => item.amountPaid);
									const totalRemain = _.sumBy(pageData, (item) => item.amountRemaining);

									return (
										<>
											<Table.Summary.Row>
												<Table.Summary.Cell index={0} colSpan={2}>
													<b>Tổng cộng</b>
												</Table.Summary.Cell>
												<Table.Summary.Cell align={'right'} index={1}>
													{inputFormat(totalDue ?? 0)} VND
												</Table.Summary.Cell>
												<Table.Summary.Cell align={'right'} index={2}>
													{inputFormat(totalUuDai ?? 0)} VND
												</Table.Summary.Cell>
												<Table.Summary.Cell align={'right'} index={3}>
													{inputFormat(totalPaid ?? 0)} VND
												</Table.Summary.Cell>
												<Table.Summary.Cell align={'right'} index={4}>
													<b>{inputFormat(totalRemain ?? 0)} VND</b>
												</Table.Summary.Cell>
												<Table.Summary.Cell align={'right'} index={5}>
													<b className={totalRemain === totalPay ? 'text-success' : 'text-error'}>
														{inputFormat(totalPay ?? 0)} VND
													</b>{' '}
													(3)
												</Table.Summary.Cell>
											</Table.Summary.Row>

											{!!recHoaDon?.idDotThu ? (
												<Table.Summary.Row>
													<Table.Summary.Cell index={0} colSpan={2}>
														<b>Số dư ví sau khi thanh toán</b> (1+2-3)
													</Table.Summary.Cell>
													<Table.Summary.Cell align={'right'} index={1}>
														<b> {inputFormat(totalSauThanhToan ?? 0)} VND</b>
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
						<Form.Item name='paymentType' rules={[...rules.required]} label='Phương thức thanh toán'>
							<Select
								options={[ETransactionPaymentType.MANUAL, ETransactionPaymentType.BANK].map((item) => ({
									key: item,
									value: item,
									label: transactionPaymentLabel[item],
								}))}
								placeholder='Chọn phương thức thanh toán'
							/>
						</Form.Item>
					</Col>
					<Col span={24} md={8}>
						<Form.Item name='transactionDate' rules={[...rules.required]} label='Thời gian thanh toán'>
							<MyDatePicker
								showTime
								format='HH:mm DD/MM/YYYY'
								placeholder='Chọn thời gian'
								disabledDate={(cur) => dayjs(cur).isAfter(dayjs())}
							/>
						</Form.Item>
					</Col>
					<Col span={24} md={8}>
						<Form.Item name='ghiChu' rules={[...rules.text, ...rules.length(200)]} label='Ghi chú'>
							<Input placeholder='Nhập ghi chú' />
						</Form.Item>
					</Col>
				</Row>

				<div className='form-footer'>
					<ReactToPrint
						content={reactToPrintContent}
						documentTitle='Biên lai thanh toán'
						trigger={reactToPrintTrigger}
						removeAfterPrint
					/>
					<Popconfirm
						disabled={totalSauThanhToan < 0 || !totalPay}
						title={
							<>
								Số dư ví trước giao dịch: <b>{inputFormat(soDuVi)} VND</b>
								<br />
								Số tiền nộp thêm: <b className='text-success'>{inputFormat(topupAmount)} VND</b>
								<br />
								Tổng thanh toán: <b className='text-error'>{inputFormat(totalPay)} VND</b>
								<br />
								Số dư ví còn lại: <b>{inputFormat(totalSauThanhToan)} VND</b>
								<br />
								Xác nhận giao dịch thanh toán?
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
							Lưu lại
						</Button>
					</Popconfirm>

					<Button
						disabled={totalSauThanhToan < 0 || !totalPay}
						className='btn-success'
						onClick={() => setVisibleKTM(true)}
					>
						Thanh toán không tiền mặt
					</Button>

					<Button onClick={() => setVisibleThanhToan(false)}>Hủy</Button>
				</div>
			</Form>

			<PrintBienLai
				ref={componentRef}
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
