import MyDatePicker from '@/components/MyDatePicker';
import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import type { GiaoDich } from '@/services/TaiChinh/Thu/GiaoDich/typing';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import rules from '@/utils/rules';
import { inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import { DownOutlined, EditOutlined, PrinterOutlined, UpOutlined } from '@ant-design/icons';
import { Button, Col, Form, InputNumber, Popconfirm, Radio, Row, Space, Table } from 'antd';
import _ from 'lodash';
import moment from 'moment';
import { useEffect } from 'react';
import { useModel } from 'umi';

const FormThanhToan = (props: { getData: () => void }) => {
	const { getData } = props;
	const { loading, danhSach, selectedIds, setSelectedIds, visibleThanhToan, setVisibleThanhToan, getAllModel } =
		useModel('thu.hoadonchitiet');
	const { getSoDuViSinhVienModel, soDuVi, chuyenVienThanhToanModel } = useModel('thu.giaodich');
	const { record: recHoaDon } = useModel('thu.hoadon');
	const [form] = Form.useForm();
	const payList: Record<string, number> = Form.useWatch('payList', form);
	const amount: number = Form.useWatch('amount', form) ?? 0;
	const totalPhaiNop = _.sum(Object.values(payList ?? {})) ?? 0;
	const totalSauThanhToan = (soDuVi ?? 0) + amount - totalPhaiNop;
	const typePay: number = Form.useWatch('typePay', form) ?? -1;
	const dataHienThi = danhSach.filter((item) => selectedIds?.includes(item._id)) ?? [];

	const getBillItems = () =>
		recHoaDon?._id && getAllModel(undefined, undefined, { billIdentityCode: recHoaDon?.identityCode });

	// TODO: In biên lai

	useEffect(() => {
		if (!visibleThanhToan) resetFieldsForm(form);
		else {
			if (recHoaDon?.userSsoId) getSoDuViSinhVienModel(recHoaDon?.userSsoId);
			form.setFieldsValue({ typePay: -1, transactionDate: moment().toISOString() });
		}
	}, [recHoaDon?.userSsoId, visibleThanhToan]);

	/** Tự động điền số tiền nộp vào các Bill Items */
	const onNop = (amountPay: number = amount) => {
		const data = [...dataHienThi].sort((a, b) => (a.amountDue - b.amountDue) * typePay);
		const pay: any = {};
		let remain = amountPay;
		data.forEach((item) => {
			if (remain > 0) {
				const payItem = item.amountDue - item.amountPaid;
				pay[item._id] = remain >= payItem ? payItem : remain;
				remain -= payItem;
			} else pay[item._id] = 0;
		});
		form.setFieldsValue({ payList: pay });
	};

	/** Tự động tính số tiền cần thanh toán => Fill vào số tiền */
	const onDien = () => {
		const remain = _.sumBy(dataHienThi, (item) => item.amountDue - item.amountPaid) - (soDuVi ?? 0);
		form.setFieldsValue({ amount: remain });
		onNop(remain);
	};

	const onChangePayList = (item: GiaoDich.TPayItem) => {
		const totalPhaiNop1 = _.sumBy(
			Object.entries(payList).filter((i) => i[0] !== item.billItemId),
			(i) => i[1],
		);
		form.setFieldsValue({ amount: totalPhaiNop1 + item.amount - (soDuVi ?? 0) });
	};

	const onFinish = (values: any) => {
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
			title: 'Số tiền phải nộp',
			dataIndex: 'amountDue',
			width: 120,
			align: 'right',
			render: (val, rec) => `${inputFormat(val)} VND`,
		},
		{
			title: 'Số tiền đã nộp',
			dataIndex: 'amountPaid',
			width: 120,
			align: 'right',
			render: (val, rec) => `${inputFormat(val)} VND`,
		},
		{
			title: 'Số tiền còn lại',
			dataIndex: 'amountRemaining',
			width: 120,
			align: 'right',
			render: (val, rec) => `${inputFormat(rec.amountDue - rec.amountPaid)} VND`,
		},
		{
			title: 'Thanh toán',
			width: 180,
			align: 'right',
			render: (val, rec) => (
				<Form.Item noStyle rules={[...rules.required]} name={['payList', rec?._id]}>
					<InputNumber
						onChange={(value) => onChangePayList({ billItemId: rec._id, amount: value ?? 0 })}
						step={1000}
						min={0}
						max={rec.amountDue - rec.amountPaid}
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
				<Row gutter={[12, 0]}>
					<Col span={24}>
						<Col md={8}>
							<Form.Item label='Số tiền dư trong ví sinh viên'>
								<InputNumber
									value={soDuVi}
									disabled
									addonAfter='VND'
									formatter={inputFormat}
									style={{ width: '100%' }}
								/>
							</Form.Item>
						</Col>
					</Col>
					{/* <Col span={24} md={16}>
						<Form.Item name='useWallet' label='Bạn có muốn sử dụng số tiền trong ví' rules={[...rules.required]}>
							<Segmented options={['Có', 'Không']} />
						</Form.Item>
					</Col> */}

					<Col span={24} md={8}>
						<Form.Item name='amount' label='Số tiền sinh viên nộp thêm'>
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
				</Row>

				<Space style={{ marginBottom: 12, marginTop: 12 }}>
					<Button icon={<DownOutlined />} onClick={() => onNop()}>
						Nộp
					</Button>
					<Button icon={<UpOutlined />} onClick={onDien}>
						Điền
					</Button>
				</Space>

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
									const totalPaid = _.sumBy(pageData, (item) => item.amountPaid);
									const totalRemain = totalDue - totalPaid;

									return (
										<>
											<Table.Summary.Row>
												<Table.Summary.Cell index={0} colSpan={2}>
													<b>Tổng</b>
												</Table.Summary.Cell>
												<Table.Summary.Cell align={'right'} index={1}>
													<b> {inputFormat(totalDue ?? 0)} VND</b>
												</Table.Summary.Cell>
												<Table.Summary.Cell align={'right'} index={2}>
													<b>{inputFormat(totalPaid ?? 0)} VND</b>
												</Table.Summary.Cell>
												<Table.Summary.Cell align={'right'} index={3}>
													<b>{inputFormat(totalRemain ?? 0)} VND</b>
												</Table.Summary.Cell>
												<Table.Summary.Cell align={'right'} index={4}>
													<b>{inputFormat(totalPhaiNop ?? 0)} VND</b>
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
					<Button icon={<PrinterOutlined />} onClick={() => {}}>
						Xem trước biên lai
					</Button>
					<Popconfirm
						disabled={totalSauThanhToan < 0}
						title={
							<>
								Số dư ví trước giao dịch: <b>{inputFormat(soDuVi)} VND</b>
								<br />
								Số tiền nộp thêm: <b className='text-success'>{inputFormat(amount)} VND</b>
								<br />
								Số tiền thanh toán: <b className='text-error'>{inputFormat(totalPhaiNop)} VND</b>
								<br />
								Số dư còn lại: <b>{inputFormat(totalSauThanhToan)} VND</b>
								<br />
								Xác nhận thanh toán?
							</>
						}
						onConfirm={() => form.submit()}
					>
						<Button disabled={totalSauThanhToan < 0} loading={loading} icon={<EditOutlined />} type='primary'>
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
