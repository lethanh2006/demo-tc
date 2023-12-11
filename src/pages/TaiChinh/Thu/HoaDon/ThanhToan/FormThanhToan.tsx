import MyDatePicker from '@/components/MyDatePicker';
import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import type { GiaoDich } from '@/services/TaiChinh/Thu/GiaoDich/typing';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import rules from '@/utils/rules';
import { inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import { DownOutlined, EditOutlined, UpOutlined } from '@ant-design/icons';
import { Button, Col, Form, InputNumber, Popconfirm, Radio, Row, Space, Table, message } from 'antd';
import _ from 'lodash';
import moment from 'moment';
import { useEffect } from 'react';
import { useModel } from 'umi';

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
	const totalPay = _.sum(Object.values(payList ?? {})) ?? 0;
	const totalSauThanhToan = (soDuVi ?? 0) + topupAmount - totalPay;
	const typePay: number = Form.useWatch('typePay', form) ?? -1;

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
			if (recHoaDon?.userSsoId) getSoDuViSinhVienModel(recHoaDon?.userSsoId).then((wallet) => onNop(0, wallet));
			form.setFieldsValue({ typePay: -1, transactionDate: moment().toISOString(), topupAmount: 0 });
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
			dataIndex: 'tenKhoanThu',
			width: 200,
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
			title: 'Đã nộp',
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
			width: 180,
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
						addonAfter='VND'
					/>
				</Form.Item>
			),
		},
	];

	return (
		<>
			<Form layout='vertical' form={form} onFinish={onFinish}>
				<Row gutter={[12, 12]}>
					<Col span={24} md={8}>
						<Form.Item label='Số tiền dư trong ví sinh viên'>
							<InputNumber value={soDuVi} disabled addonAfter='VND' formatter={inputFormat} style={{ width: '100%' }} />
						</Form.Item>
					</Col>
				</Row>

				<Row gutter={[12, 0]}>
					<Col span={24} md={8}>
						<Form.Item name='topupAmount' label='Số tiền sinh viên nộp thêm'>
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
													<b> {inputFormat(totalDue ?? 0)} VND</b>
												</Table.Summary.Cell>
												<Table.Summary.Cell align={'right'} index={2}>
													<b>{inputFormat(totalUuDai ?? 0)} VND</b>
												</Table.Summary.Cell>
												<Table.Summary.Cell align={'right'} index={3}>
													<b>{inputFormat(totalPaid ?? 0)} VND</b>
												</Table.Summary.Cell>
												<Table.Summary.Cell align={'right'} index={4}>
													<b>{inputFormat(totalRemain ?? 0)} VND</b>
												</Table.Summary.Cell>
												<Table.Summary.Cell align={'right'} index={5}>
													<b>{inputFormat(totalPay ?? 0)} VND</b>
												</Table.Summary.Cell>
											</Table.Summary.Row>

											<Table.Summary.Row>
												<Table.Summary.Cell index={0} colSpan={2}>
													<b>Số tiền dư nợ sau khi thanh toán</b>
												</Table.Summary.Cell>
												<Table.Summary.Cell align={'right'} index={1}>
													<b> {inputFormat(totalSauThanhToan ?? 0)} VND</b>
												</Table.Summary.Cell>
											</Table.Summary.Row>
										</>
									);
								},
							}}
						/>
					</Col>

					<Col span={24} md={8}>
						<Form.Item name='transactionDate' rules={[...rules.required]} label='Thời gian thanh toán'>
							<MyDatePicker
								showTime
								format='HH:mm DD/MM/YYYY'
								placeholder='Chọn thời gian'
								disabledDate={(cur) => moment(cur).isAfter(moment())}
							/>
						</Form.Item>
					</Col>
					{/* <Col span={24} md={16}>
						<Form.Item
							label='Loại thanh toán'
							initialValue={ELoaiThanhToan.manual}
							name='updateNganHang'
							rules={[...rules.required]}
						>
							<Radio.Group>
								<Radio value={ELoaiThanhToan.manual}>Chuyên viên duyệt thanh toán</Radio>
								<Radio value={ELoaiThanhToan.bank}>Gạch thanh toán ngân hàng</Radio>
							</Radio.Group>
						</Form.Item>
					</Col> */}
				</Row>

				<div className='form-footer'>
					{/* <Button icon={<PrinterOutlined />} onClick={() => {}}>
						Xem trước biên lai
					</Button> */}
					<Popconfirm
						disabled={totalSauThanhToan < 0}
						title={
							<>
								Số dư ví trước giao dịch: <b>{inputFormat(soDuVi)} VND</b>
								<br />
								Số tiền nộp thêm: <b className='text-success'>{inputFormat(topupAmount)} VND</b>
								<br />
								Số tiền thanh toán: <b className='text-error'>{inputFormat(totalPay)} VND</b>
								<br />
								Số dư còn lại: <b>{inputFormat(totalSauThanhToan)} VND</b>
								<br />
								Xác nhận thanh toán?
							</>
						}
						onConfirm={() => form.submit()}
					>
						<Button disabled={totalSauThanhToan < 0} loading={formSubmiting} icon={<EditOutlined />} type='primary'>
							Lưu lại
						</Button>
					</Popconfirm>

					<Button onClick={() => setVisibleThanhToan(false)}>Hủy</Button>
				</div>
			</Form>

			{/* <Modal
				destroyOnClose
				visible={visibleModalPrint}
				onCancel={() => setVisibleModalPrint(false)}
				footer={null}
				title='In biên lai'
				width={'80%'}
				bodyStyle={{ paddingTop: 12 }}
			>
				<ReactToPrint
					trigger={() => {
						return (
							<Button icon={<PrinterOutlined />} type={'primary'}>
								In biên lai
							</Button>
						);
					}}
					content={() => printRef?.current}
				/>
				<PrintWithUrl isPdfViewer={true} fileType={'pdf'} file={dataFilePreview} ref={printRef} />
			</Modal> */}
		</>
	);
};

export default FormThanhToan;
