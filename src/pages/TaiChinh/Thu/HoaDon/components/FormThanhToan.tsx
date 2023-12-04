import MyDatePicker from '@/components/MyDatePicker';
import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import { ELoaiThanhToan } from '@/services/TaiChinh/constant';
import rules from '@/utils/rules';
import { currencyFormat, inputFormat, inputParse, resetFieldsForm } from '@/utils/utils';
import { DownOutlined, EditOutlined, PrinterOutlined } from '@ant-design/icons';
import { Button, Col, Form, InputNumber, Popconfirm, Radio, Row, Table } from 'antd';
import moment from 'moment';
import { useEffect, useMemo, useState } from 'react';
import { useModel } from 'umi';

const FormThanhToan = (props: { mode?: 'pay' | 'edit' | 'refund' }) => {
	const { record, loading, danhSach, selectedIds, visibleForm, setVisibleForm } = useModel('thu.hoadonchitiet');
	const [form] = Form.useForm();
	const [chiTietGiaoDich, setChiTietGiaoDich] = useState<{ priceId: string; amountPaid: number }[]>([]);
	const [totalPhaiNop, setTotalPhaiNop] = useState<number>(0);
	const [visibleModalPrint, setVisibleModalPrint] = useState<boolean>(false);
	const [currentAmountNop, setCurrentAmountNop] = useState<number | undefined>(0);
	// TODO: Tách components, Nộp, In biên lai, Thanh toán

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
	}, [visibleForm]);

	const tongTienThanhToan = useMemo(() => {
		let result = 0;
		chiTietGiaoDich?.map((item) => {
			result += item?.amountPaid ?? 0;
		});

		return result;
	}, [record?._id, chiTietGiaoDich]);

	useEffect(() => {
		let totalSum2 = 0;
		danhSach
			.filter((item) => selectedIds?.includes(item._id))
			?.forEach((item) => {
				const initValue = item?.amountPaid ?? 0;
				const soTienConLaiPhaiNop = item?.quantity * item?.unitAmount - initValue;
				totalSum2 += soTienConLaiPhaiNop;
			});

		setTotalPhaiNop(totalSum2);
	}, [props.mode, record]);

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
			render: (recordHoaDon: any) => `${currencyFormat(recordHoaDon?.quantity * recordHoaDon?.unitAmount)} VND`,
		},
		{
			title: 'Số tiền đã nộp',
			width: 120,
			align: 'right',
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
			title: 'Số tiền còn lại',
			width: 120,
			align: 'right',
			render: (recordHoaDon: any) => {
				const initValue = recordHoaDon?.amountPaid;
				const soTienConLaiPhaiNop = recordHoaDon?.quantity * recordHoaDon?.unitAmount - initValue;
				return <div>{currencyFormat(recordHoaDon?.isTong ? record?.amountRemaining : soTienConLaiPhaiNop)} VND</div>;
			},
		},
		{
			title: 'Thanh toán',
			width: 180,
			align: 'right',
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
							formatter={inputFormat}
							parser={inputParse}
							max={recordHoaDon?.quantity * recordHoaDon?.unitAmount - initValue}
							min={0}
							style={{ width: '100%' }}
							placeholder={'Nhập số tiền'}
						/>
					</Form.Item>
				);
			},
		},
	];

	return (
		<>
			<Form
				layout='vertical'
				//  onFinish={}
				form={form}
			>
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
						<Form.Item name='' label='Bạn có muốn sử dụng số tiền trong ví' rules={[...rules.required]}>
							<Radio.Group>
								<Radio value={2}>Có</Radio>
								<Radio value={1}>Không</Radio>
							</Radio.Group>
						</Form.Item>
					</Col>

					<Col span={24} md={8}>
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
								formatter={inputFormat}
								parser={inputParse}
								style={{ width: '100%' }}
								placeholder={'Nhập số tiền'}
								min={0}
							/>
						</Form.Item>
					</Col>
					<Col span={24} md={16}>
						<Form.Item name='type' label={'Chọn kiểu nộp'} initialValue={2}>
							<Radio.Group>
								<Radio value={2}>Nộp các khoản theo từ lớn xuống thấp</Radio>
								<Radio value={1}>Nộp các khoản theo từ nhỏ đến lớn</Radio>
							</Radio.Group>
						</Form.Item>
					</Col>
				</Row>

				<div style={{ marginBottom: 12, marginTop: 12 }}>
					<Button icon={<DownOutlined />}>Nộp</Button>
				</div>

				<Row gutter={[12, 12]}>
					<Col span={24}>
						<div className='fw500'>Danh sách khoản phí</div>
						<TableStaticData
							data={danhSach.filter((item) => selectedIds?.includes(item._id))}
							columns={columns}
							size='small'
							otherProps={{
								pagination: false,
								summary: (pageData: HoaDon.IBillItem[]) => {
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
												<Table.Summary.Cell align={'right'} index={1}>
													<b> {currencyFormat(totalAmontDue ?? 0)} VND</b>
												</Table.Summary.Cell>
												<Table.Summary.Cell align={'right'} index={2}>
													<b>{currencyFormat(totalAmountPaid ?? 0)} VND</b>
												</Table.Summary.Cell>
												<Table.Summary.Cell align={'right'} index={3}>
													<b>{currencyFormat(totalAmountPaided ?? 0)} VND</b>
												</Table.Summary.Cell>
												<Table.Summary.Cell align={'right'} index={4}>
													<b>{currencyFormat(totalPhaiNop ?? 0)} VND</b>
												</Table.Summary.Cell>
											</Table.Summary.Row>
										</>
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

					<Button onClick={() => setVisibleForm(false)}>Hủy</Button>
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
