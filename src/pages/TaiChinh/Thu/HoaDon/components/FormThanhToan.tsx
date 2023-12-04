import MyDatePicker from '@/components/MyDatePicker';
import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import { ELoaiThanhToan } from '@/services/TaiChinh/constant';
import rules from '@/utils/rules';
import { inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import { DownOutlined, EditOutlined, PrinterOutlined, UpOutlined } from '@ant-design/icons';
import { Button, Col, Form, InputNumber, Popconfirm, Radio, Row, Segmented, Space, Table } from 'antd';
import _ from 'lodash';
import moment from 'moment';
import { useEffect } from 'react';
import { useModel } from 'umi';

const FormThanhToan = () => {
	const { loading, danhSach, selectedIds, visibleThanhToan, setVisibleThanhToan } = useModel('thu.hoadonchitiet');
	const [form] = Form.useForm();
	const payList: Record<string, number> = Form.useWatch('payList', form);
	const amountPay: number = Form.useWatch('amountPay', form) ?? 0;
	const typePay: number = Form.useWatch('typePay', form) ?? -1;
	const dataHienThi = danhSach.filter((item) => selectedIds?.includes(item._id)) ?? [];

	// TODO: In biên lai, Thanh toán

	useEffect(() => {
		if (!visibleThanhToan) resetFieldsForm(form);
	}, [visibleThanhToan]);

	/** Tự động điền số tiền nộp vào các Bill Items */
	const onNop = (amount: number = amountPay) => {
		const data = [...dataHienThi].sort((a, b) => (a.quantity * a.unitAmount - b.quantity * b.unitAmount) * typePay);
		const pay: any = {};
		let remain = amount;
		data.forEach((item) => {
			if (remain > 0) {
				const payItem = item.quantity * item.unitAmount - item.amountPaid;
				pay[item._id] = remain >= payItem ? payItem : remain;
				remain -= payItem;
			} else pay[item._id] = 0;
		});
		form.setFieldsValue({ payList: pay });
	};

	/** Tự động tính số tiền cần thanh toán => Fill vào số tiền */
	const onDien = () => {
		const remain = _.sumBy(dataHienThi, (item) => item.quantity * item.unitAmount - item.amountPaid);
		form.setFieldsValue({ amountPay: remain });
		onNop(remain);
	};

	const columns: IColumn<HoaDon.IBillItem>[] = [
		{
			title: 'Nội dung',
			dataIndex: 'tenKhoanThu',
			width: 200,
		},
		{
			title: 'Số tiền phải nộp',
			width: 120,
			align: 'right',
			render: (val, rec) => `${inputFormat(rec?.quantity * rec?.unitAmount)} VND`,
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
			render: (val, rec) => `${inputFormat(rec.quantity * rec.unitAmount - rec.amountPaid)} VND`,
		},
		{
			title: 'Thanh toán',
			width: 180,
			align: 'right',
			render: (val, rec) => (
				<Form.Item noStyle rules={[...rules.required]} name={['payList', rec?._id]}>
					<InputNumber
						step={1000}
						min={0}
						max={rec.quantity * rec.unitAmount - rec.amountPaid}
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
			<Form layout='vertical' form={form}>
				<Row gutter={[12, 0]}>
					<Col span={24} md={8}>
						<Form.Item label='Số tiền dư trong ví'>
							<InputNumber
								value={5000000}
								disabled
								addonAfter='VND'
								formatter={inputFormat}
								style={{ width: '100%' }}
							/>
						</Form.Item>
					</Col>
					<Col span={24} md={16}>
						<Form.Item name='useWallet' label='Bạn có muốn sử dụng số tiền trong ví' rules={[...rules.required]}>
							<Segmented options={['Có', 'Không']} />
						</Form.Item>
					</Col>

					<Col span={24} md={8}>
						<Form.Item name='amountPay' label='Nhập số tiền nộp'>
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
						<Form.Item name='typePay' label={'Chọn kiểu nộp'} initialValue={-1}>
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
									const totalDue = _.sumBy(pageData, (item) => item.quantity * item.unitAmount);
									const totalPaid = _.sumBy(pageData, (item) => item.amountPaid);
									const totalRemain = totalDue - totalPaid;
									const totalPhaiNop = _.sum(Object.values(payList ?? {}));

									return (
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
									);
								},
							}}
						/>
					</Col>

					<Col span={24} md={8}>
						<Form.Item
							label='Thời gian thanh toán'
							initialValue={moment()}
							name='transactionDate'
							rules={[...rules.required]}
						>
							<MyDatePicker
								showTime
								format='HH:mm DD/MM/YYYY'
								placeholder='Chọn thời gian'
								disabledDate={(cur) => moment(cur).isAfter(moment())}
							/>
						</Form.Item>
					</Col>
					<Col span={24} md={16}>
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
					</Col>
				</Row>

				<div className='form-footer'>
					<Button icon={<PrinterOutlined />} onClick={() => {}}>
						Xem trước biên lai
					</Button>
					<Popconfirm title='Bạn có chắc chắn muốn lưu lại thông tin thanh toán?' onConfirm={() => form.submit()}>
						<Button loading={loading} icon={<EditOutlined />} type='primary'>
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
