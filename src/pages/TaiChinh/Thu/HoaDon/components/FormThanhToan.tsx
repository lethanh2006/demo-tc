import { ELoaiThanhToan } from '@/services/TaiChinh/constant';
import rules from '@/utils/rules';
import { currencyFormat } from '@/utils/utils';
import { CloseOutlined, EditOutlined, PrinterOutlined } from '@ant-design/icons';
import { Button, Col, DatePicker, Form, InputNumber, Popconfirm, Radio, Row, Table } from 'antd';
import moment from 'moment';
import { useMemo, useState } from 'react';
import { useModel } from 'umi';

const FormThanhToan = (props: {
	mode?: 'pay' | 'edit' | 'refund';
	setVisibleFormThanhToan: (val: boolean) => void;
}) => {
	const { setVisibleFormThanhToan } = props;
	const { record, loading, danhSach, selectedIds } = useModel('thu.hoadonchitiet');

	const [form] = Form.useForm();
	const [chiTietGiaoDich, setChiTietGiaoDich] = useState<{ priceId: string; amountPaid: number }[]>([]);
	const [totalPhaiNop, setTotalPhaiNop] = useState<number>(0);
	const [visibleModalPrint, setVisibleModalPrint] = useState<boolean>(false);
	const [currentAmountNop, setCurrentAmountNop] = useState<number | undefined>(0);

	const tongTienThanhToan = useMemo(() => {
		console.log('chiTietGiaoDich', chiTietGiaoDich);
		let result = 0;
		chiTietGiaoDich?.map((item) => {
			result += item?.amountPaid ?? 0;
		});

		return result;
	}, [record?._id, chiTietGiaoDich]);

	// useEffect(() => {
	// 	let totalSum2 = 0;
	// 	record?.?.forEach((item) => {
	// 		if (item?.priceId) {
	// 			const initValue = item?.amountPaid ?? 0;
	// 			const soTienConLaiPhaiNop = item?.quantity * item?.unitAmount - initValue;
	// 			totalSum2 += soTienConLaiPhaiNop;
	// 		}
	// 	});

	// 	setTotalPhaiNop(totalSum2)
	// }, [props.mode, record]);

	const columns: any[] = [
		{
			title: 'Nội dung',
			dataIndex: 'tenKhoanThu',
			align: 'center',
		},
		{
			title: 'Số tiền phải nộp',
			width: 150,
			align: 'center',
			render: (recordHoaDon: any) => {
				return <div>{currencyFormat(recordHoaDon?.quantity * recordHoaDon?.unitAmount)} VND</div>;
			},
		},
		{
			title: 'Số tiền đã nộp',
			width: 150,
			align: 'center',
			render: (recordHoaDon: any) => {
				const initValue = recordHoaDon?.amountPaid;
				return props.mode !== 'edit' || recordHoaDon?.isTong ? (
					<div>{currencyFormat(recordHoaDon?.amountPaid)} VND</div>
				) : (
					<Form.Item
						style={{ marginBottom: 0 }}
						initialValue={initValue}
						rules={[...rules.required]}
						name={recordHoaDon?.priceId?._id ?? recordHoaDon?.priceId}
					>
						<InputNumber
							onChange={(val) => {
								if (!val) return;
							}}
							step={1000}
							addonAfter='VND'
							formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
							max={recordHoaDon?.quantity * recordHoaDon?.unitAmount}
							style={{ width: 150 }}
							placeholder={'Nhập số tiền'}
							min={0}
						/>
					</Form.Item>
				);
			},
		},
		{
			title: 'Số tiền còn lại phải nộp',
			width: 180,
			align: 'center',
			render: (recordHoaDon: any) => {
				const initValue = recordHoaDon?.amountPaid;
				const soTienConLaiPhaiNop = recordHoaDon?.quantity * recordHoaDon?.unitAmount - initValue;
				return <div>{currencyFormat(recordHoaDon?.isTong ? record?.amountRemaining : soTienConLaiPhaiNop)} VND</div>;
			},
		},
		{
			title: 'Thanh toán',
			width: 150,
			align: 'center',
			render: (recordHoaDon: any) => {
				const initValue = recordHoaDon?.amountPaid;
				const soTienConLaiPhaiNop = recordHoaDon?.quantity * recordHoaDon?.unitAmount - initValue;
				return recordHoaDon?.isTong ? (
					<div>{currencyFormat(recordHoaDon?.isTong ? tongTienThanhToan : 0)} VND</div>
				) : (
					<Form.Item
						style={{ marginBottom: 0 }}
						initialValue={soTienConLaiPhaiNop}
						rules={[...rules.required]}
						name={recordHoaDon?.priceId?._id ?? recordHoaDon?.priceId}
					>
						<InputNumber
							// disabled={!recordHoaDon?.priceId}
							onChange={(val) => {
								if (!val) return;
							}}
							step={1000}
							addonAfter='VND'
							formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
							max={recordHoaDon?.quantity * recordHoaDon?.unitAmount - initValue}
							style={{ width: 150 }}
							placeholder={'Nhập số tiền'}
							min={0}
						/>
					</Form.Item>
				);
			},
		},
	];

	return (
		<>
			<Form
			//  onFinish={}
			>
				<Row gutter={[12, 0]}>
					<Col span={12}>
						<Form.Item label='Số tiền dư trong ví'>
							<InputNumber
								value={5000000}
								disabled
								addonAfter='VND'
								formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
								style={{ width: 300 }}
							/>
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item name='' label='Bạn có muốn sử dụng số tiền trong ví' rules={[...rules.required]}>
							<Radio.Group>
								<Radio value={2}>Có</Radio>
								<Radio value={1}>Không</Radio>
							</Radio.Group>
						</Form.Item>
					</Col>
				</Row>
				<Form.Item name='tong' label={'Nhập số tiền nộp'}>
					<InputNumber
						onChange={(val) => {
							if (!val) {
								setCurrentAmountNop(undefined);
								return;
							} else setCurrentAmountNop(val);
						}}
						step={1000}
						addonAfter='VND'
						formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
						style={{ width: 300 }}
						placeholder={'Nhập số tiền'}
						// max={totalPhaiNop}
						min={0}
					/>
				</Form.Item>
				<Form.Item name='type' label={'Chọn kiểu nộp'} initialValue={2}>
					<Radio.Group>
						<Radio value={2}>Nộp các khoản theo từ lớn xuống thấp</Radio>
						<Radio value={1}>Nộp các khoản theo từ nhỏ đến lớn</Radio>
					</Radio.Group>
				</Form.Item>
				<Form.Item>
					<Button style={{ marginRight: 8 }} type='primary' htmlType={'submit'}>
						Nộp
					</Button>
					<Button icon={<PrinterOutlined />} onClick={() => <></>}>
						Xem trước biên lai
					</Button>
				</Form.Item>
			</Form>
			<Form
				// onFinish={}
				// onFieldsChange={}
				form={form}
			>
				<div style={{ fontWeight: 'bold', marginBottom: '8px' }}>Danh sách khoản phí</div>

				<Table
					pagination={false}
					dataSource={danhSach.filter((item) => selectedIds?.includes(item._id))}
					columns={columns.filter((item) => item?.hide !== true)}
					summary={(pageData) => {
						let totalAmontDue = 0;
						let totalAmountPaid = 0;
						let totalAmountPaided = 0;
						pageData.forEach(({ amountDue, amountPaid, quantity, unitAmount }) => {
							totalAmontDue += amountDue ?? 0;
							totalAmountPaid += amountPaid ?? 0;
							totalAmountPaided += quantity * unitAmount - amountPaid;
						});

						return (
							<>
								<Table.Summary.Row>
									<Table.Summary.Cell index={0}>
										<b>Tổng</b>
									</Table.Summary.Cell>
									<Table.Summary.Cell align={'center'} index={1}>
										<b> {currencyFormat(totalAmontDue ?? 0)} VND</b>
									</Table.Summary.Cell>
									<Table.Summary.Cell align={'center'} index={2}>
										<b>{currencyFormat(totalAmountPaid ?? 0)} VND</b>
									</Table.Summary.Cell>
									<Table.Summary.Cell align={'center'} index={3}>
										<b>{currencyFormat(totalAmountPaided ?? 0)} VND</b>
									</Table.Summary.Cell>
									<Table.Summary.Cell align={'center'} index={4}>
										<b> {currencyFormat(totalPhaiNop ?? 0)} VND</b>
									</Table.Summary.Cell>
								</Table.Summary.Row>
							</>
						);
					}}
				/>
				<br />
				<Form.Item
					label='Thời gian thanh toán'
					//  initialValue={moment(record?.)}
					name='transactionDate'
				>
					<DatePicker
						style={{ width: 180, minWidth: 180 }}
						showTime
						format='HH:mm DD/MM/YYYY'
						placeholder='Chọn thời gian'
						disabledDate={(cur) => moment(cur).isAfter(moment())}
					/>
				</Form.Item>
				<Form.Item label='Loại thanh toán' initialValue={ELoaiThanhToan.manual} name='updateNganHang'>
					<Radio.Group>
						<Radio value={ELoaiThanhToan.manual}>Chuyên viên duyệt thanh toán</Radio>
						<Radio value={ELoaiThanhToan.bank}>Gạch thanh toán ngân hàng</Radio>
					</Radio.Group>
				</Form.Item>
				<Form.Item style={{ textAlign: 'center', marginBottom: 0, marginTop: 8 }}>
					<Popconfirm
						placement='top'
						title='Bạn có chắc chắn muốn lưu lại thông tin thanh toán?'
						onConfirm={() => {
							form.submit();
						}}
						okText='Đồng ý'
						cancelText='Hủy'
					>
						<Button
							loading={loading}
							icon={<EditOutlined />}
							type='primary'
							htmlType='submit'
							style={{ marginTop: 10, marginRight: 8 }}
						>
							Lưu
						</Button>
					</Popconfirm>

					<Button
						icon={<CloseOutlined />}
						onClick={() => {
							setVisibleFormThanhToan(false);
						}}
						style={{ marginTop: 10 }}
					>
						Đóng
					</Button>
				</Form.Item>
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
