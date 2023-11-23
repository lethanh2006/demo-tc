import rules from '@/utils/rules';
import { currencyFormat } from '@/utils/utils';
import { CloseOutlined, DownloadOutlined, EditOutlined, PrinterOutlined } from '@ant-design/icons';
import { Button, DatePicker, Form, InputNumber, Popconfirm, Radio, Table, message, Modal, Spin } from 'antd';
import moment from 'moment';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useModel } from 'umi';
import ReactToPrint from 'react-to-print';
import PrintWithUrl from '@/components/PrintWithUrl';
import { ip3 } from '@/utils/ip';
import axios from 'axios';
import PDFViewer from '@/components/PDFViewer';
import { exportBienLaiPreview } from '@/services/TaiChinh/Thu/ChiTietThu';
import { ELoaiThanhToan } from '@/services/TaiChinh/constant';

const FormThanhToan = (props: { mode: 'pay' | 'edit' | 'refund' }) => {
	// const {
	//   invoice,
	//   payInvoiceByIdentityCodeModel,
	//   // refundInvoiceByIdentityCodeModel,
	//   editInvoiceByIdentityCodeModel,
	//   loading,
	//   setVisibleFormThanhToan,
	// } = useModel('thanhtoan');
	const { record, putThanhToanThuModel, getByIdModel, loading, setVisibleFormThanhToan } = useModel('thu.chitietthu');
	const invoice = { ...record };
	const [form] = Form.useForm();
	const [chiTietGiaoDich, setChiTietGiaoDich] = useState<{ priceId: string; amountPaid: number }[]>([]);
	const [totalPhaiNop, setTotalPhaiNop] = useState<number>(0);
	const [visibleModalPrint, setVisibleModalPrint] = useState<boolean>(false);
	const [currentAmountNop, setCurrentAmountNop] = useState<number | undefined>(0);
	const [isSave, setIsSave] = useState<boolean>(false);
	const [loadingPreview, setLoadingPreview] = useState<boolean>(false);
	const [dataFilePreview, setDataFilePreview] = useState<any>();
	const printRef = useRef<HTMLDivElement>(null);
	const tongTien = useMemo(() => {
		let result = 0;
		invoice?.items?.map((item: { quantity: number; unitAmount: number }) => {
			result += item?.quantity * item?.unitAmount;
		});

		return result;
	}, [invoice?._id]);

	const tongTienThanhToan = useMemo(() => {
		console.log('chiTietGiaoDich', chiTietGiaoDich);
		let result = 0;
		chiTietGiaoDich?.map((item) => {
			result += item?.amountPaid ?? 0;
		});

		return result;
	}, [invoice?._id, chiTietGiaoDich]);

	const arrPaidHistoryFinal = useMemo(() => {
		const indexOfLastEdit = invoice?.paidHistory?.map((paid: { type: any }) => paid.type)?.lastIndexOf('pay') ?? -1;
		return indexOfLastEdit < 0
			? invoice?.paidHistory ?? []
			: invoice?.paidHistory.filter((item: any, index: number) => index >= indexOfLastEdit);
	}, [invoice?._id]);

	useEffect(() => {
		// if (props.mode === 'edit') {
		//   const chiTietGiaoDichTemp: any = invoice?.items?.map((recordHoaDon: { priceId: any }) => {
		//     let initValue = 0;
		//     arrPaidHistoryFinal?.map((paid: { chiTietGiaoDich: any[] }) => {
		//       paid?.chiTietGiaoDich?.map((chiTiet: { priceId: any; amountPaid: number }) => {
		//         if (chiTiet.priceId === recordHoaDon?.priceId) {
		//           initValue += chiTiet?.amountPaid;
		//         }
		//       });
		//     });
		//     return {
		//       priceId: recordHoaDon?.priceId,
		//       amountPaid: initValue,
		//     };
		//   });
		//   setChiTietGiaoDich(chiTietGiaoDichTemp);
		// }
		let totalSum2 = 0;
		record?.items?.forEach((item) => {
			if (item?.priceId) {
				const initValue = item?.amountPaid ?? 0;
				const soTienConLaiPhaiNop = item?.quantity * item?.unitAmount - initValue;
				totalSum2 += soTienConLaiPhaiNop;
			}
		});
		// if (!isSave) {
		setTotalPhaiNop(totalSum2);

		const obj = record?.items?.map((val) => {
			return {
				priceId: val?.priceId,
				amountPaid: val?.quantity * val?.unitAmount - (val?.amountPaid ?? 0),
			};
		});
		const obj2 = {};
		obj?.forEach((value) => {
			// @ts-ignore
			obj2[value?.priceId?._id ?? value?.priceId] = value?.amountPaid;
		});
		console.log('obj2', obj2);
		console.log('data record', record);
		if (isSave) {
			form.setFieldsValue({ ...obj2 });
		} else {
			const obj3 = obj?.map((val) => {
				return {
					priceId: val?.priceId?._id ?? val?.priceId,
					amountPaid: val?.amountPaid,
				};
			});
			setChiTietGiaoDich(obj3);
		}

		// }
	}, [props.mode, record]);

	const data: any[] = [
		...(invoice?.items?.map((item: any, index: any) => ({ ...item, index })) ?? []),
		{
			index: invoice?.items?.length,
			productName: 'Tổng',
			quantity: 1,
			unitAmount: tongTien,
			isTong: true,
		},
	];

	const columns: any[] = [
		// {
		//   title: 'STT',
		//   dataIndex: 'index',
		//   width: 80,
		//   align: 'center',
		//   render: (val: any) => (val !== undefined ? val + 1 : ''),
		// },
		{
			title: 'Nội dung',
			dataIndex: 'productName',
			align: 'center',
			render: (val: string, recordHoaDon: any) => (
				<div style={{ textAlign: 'left' }}>
					{recordHoaDon.priceId?.name ?? recordHoaDon.productName}
					{recordHoaDon?.priceId ? '' : '(Không khả dụng)'}
				</div>
			),
		},
		{
			title: 'Số tiền phải nộp',
			width: 150,
			align: 'center',
			render: (recordHoaDon: any) => {
				return (
					<div>
						{recordHoaDon?.isTong
							? currencyFormat(tongTien)
							: currencyFormat(recordHoaDon?.quantity * recordHoaDon?.unitAmount)}{' '}
						VND
					</div>
				);
			},
		},
		{
			title: 'Số tiền đã nộp',
			width: 150,
			align: 'center',
			render: (recordHoaDon: any) => {
				const initValue = recordHoaDon?.amountPaid;
				// arrPaidHistoryFinal?.map((paid: { chiTietGiaoDich: any[] }) => {
				// 	paid?.chiTietGiaoDich?.map((chiTiet) => {
				// 		if (chiTiet.priceId === recordHoaDon?.priceId?._id||chiTiet.priceId === recordHoaDon?.priceId) {
				// 			initValue += chiTiet?.amountPaid;
				// 		}
				// 	});
				// });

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
				// arrPaidHistoryFinal?.map((paid: { chiTietGiaoDich: any[] }) => {
				//   paid?.chiTietGiaoDich?.map((chiTiet) => {
				//     if (chiTiet.priceId === recordHoaDon?.priceId?._id) {
				//       initValue += chiTiet?.amountPaid;
				//     }
				//   });
				// });
				const soTienConLaiPhaiNop = recordHoaDon?.quantity * recordHoaDon?.unitAmount - initValue;
				return <div>{currencyFormat(recordHoaDon?.isTong ? invoice?.amountRemaining : soTienConLaiPhaiNop)} VND</div>;
			},
		},
		// {
		//   title: 'Số tiền cần hoàn trả',
		//   width: 150,
		//   align: 'center',
		//   render: (recordHoaDon: any) => {
		//     let initValue = 0;
		//     invoice?.paidHistory?.map((paid) => {
		//       paid?.chiTietGiaoDich?.map((chiTiet) => {
		//         if (chiTiet.priceId === recordHoaDon?.priceId) {
		//           initValue += chiTiet?.amountPaid;
		//         }
		//       });
		//     });
		//     const soTienConLaiPhaiNop = recordHoaDon?.quantity * recordHoaDon?.unitAmount - initValue;
		//     let soTienPhaiHoanTra = 0;
		//     if (soTienConLaiPhaiNop < 0) {
		//       soTienPhaiHoanTra = -soTienConLaiPhaiNop;
		//     }
		//     return (
		//       <div>
		//         {currencyFormat(recordHoaDon?.isTong ? invoice?.amountRefund ?? 0 : soTienPhaiHoanTra)}{' '}
		//         VND
		//       </div>
		//     );
		//   },
		// },
		{
			title: 'Thanh toán',
			width: 150,
			align: 'center',
			hide: props.mode === 'edit',
			render: (recordHoaDon: any) => {
				const initValue = recordHoaDon?.amountPaid;
				const soTienConLaiPhaiNop = recordHoaDon?.quantity * recordHoaDon?.unitAmount - initValue;
				// arrPaidHistoryFinal?.map((paid: { chiTietGiaoDich: any[] }) => {
				//   paid?.chiTietGiaoDich?.map((chiTiet) => {
				//     if (chiTiet.priceId === recordHoaDon?.priceId?._id) {
				//       initValue += chiTiet?.amountPaid;
				//     }
				//   });
				// });
				console.log('soTienConLaiPhaiNop', soTienConLaiPhaiNop);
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
							disabled={!recordHoaDon?.priceId}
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
	const setFieldData = (data: any) => {
		let obj = [...data];
		let obj2 = {};
		obj?.forEach((value) => {
			obj2[value?.priceId] = value?.amountPaid;
		});
		form.setFieldsValue({ ...obj2 });
		let totalSum2 = 0;
		data?.forEach((item: { priceId: any; amountPaid: number }) => {
			if (item?.priceId) {
				totalSum2 += item?.amountPaid;
			}
		});
		// if (!isSave) {
		setTotalPhaiNop(totalSum2);
	};
	const caculateTien = (arrInput: any[], total: number): any => {
		let totalRes = total;
		const arrTemp = [];
		for (let i = 0; i < arrInput?.length; i++) {
			if (arrInput[i]?.amountPaid <= totalRes) {
				totalRes -= arrInput[i]?.amountPaid;
				arrTemp?.push({
					priceId: arrInput[i]?.priceId?._id ?? arrInput[i]?.priceId,
					amountPaid: arrInput[i]?.amountPaid,
				});
			} else if (totalRes === 0) {
				arrTemp?.push({ priceId: arrInput[i]?.priceId?._id ?? arrInput[i]?.priceId, amountPaid: 0 });
			} else {
				const a1 = totalRes;
				totalRes = 0;
				console.log('a1', a1);
				arrTemp?.push({ priceId: arrInput[i]?.priceId?._id ?? arrInput[i]?.priceId, amountPaid: a1 });
			}
		}

		return arrTemp;
	};
	const initValuePrice = (chiTiet?: any[]) => {
		const obj = chiTiet?.map((val) => {
			return {
				priceId: val?.priceId?._id ?? val?.priceId,
				amountPaid: val?.amountPaid,
			};
		});
		setChiTietGiaoDich(obj);
	};
	const sapXepSoTien = (total: number, type: number) => {
		if (type === 1 && record?.items && record?.items?.length > 0) {
			const objects = record?.items?.map((val) => {
				return {
					priceId: val?.priceId,
					// @ts-ignore
					amountPaid: val?.quantity * val?.unitAmount - val?.amountPaid,
				};
			});
			// objects.sort((a, b) => a.age - b.age);
			objects.sort((a, b) => a.amountPaid - b.amountPaid);
			const arrTemp = caculateTien(objects, total);
			setFieldData(arrTemp);
			setChiTietGiaoDich(arrTemp);
		}
		if (type === 2 && record?.items && record?.items?.length > 0) {
			const objects2 = record?.items?.map((val) => {
				return {
					priceId: val?.priceId,
					// @ts-ignore
					amountPaid: val?.quantity * val?.unitAmount - val?.amountPaid,
				};
			});
			// objects.sort((a, b) => a.age - b.age);
			objects2.sort((a, b) => b.amountPaid - a.amountPaid);
			const arrTemp = caculateTien(objects2, total);
			console.log('arrTemp 2', arrTemp);
			setFieldData(arrTemp);
			setChiTietGiaoDich(arrTemp);
		}
	};
	const handleSubmitForm2 = (val: any) => {
		try {
			console.log('vallll', val);
			sapXepSoTien(val?.tong ?? 0, val?.type ?? 1);
		} catch (e) {
			console.log(e);
		}
	};
	const handlePreviewFile = async () => {
		try {
			setLoadingPreview(true);
			const res = await exportBienLaiPreview(record?.identityCode ?? '', chiTietGiaoDich);
			if (res) {
				setDataFilePreview(res?.data);
				setVisibleModalPrint(true);
			}
		} catch (e) {
			console.log(e);
		} finally {
			setLoadingPreview(false);
		}
	};
	return (
		<Spin spinning={loadingPreview}>
			<Form onFinish={handleSubmitForm2}>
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
					<Button icon={<PrinterOutlined />} onClick={() => handlePreviewFile()}>
						Xem trước biên lai
					</Button>
				</Form.Item>
			</Form>
			<Form
				onFinish={(val) => {
					console.log('tongTienThanhToan', tongTienThanhToan);
					const payload = {
						amountPaid: tongTienThanhToan,
						transactionDate: moment(val?.transactionDate)?.toISOString(),
						// hinhThucThanhToan: val?.hinhThucThanhToan,
						maChiTietThu: record?.identityCode,
						updateNganHang: val?.updateNganHang,
						chiTietGiaoDich,
					};
					//Kiểm tra xem số tiền nộp đầu vào khớp với số tiền nộp thanh toán hay chưa
					if (currentAmountNop && currentAmountNop !== totalPhaiNop) {
						message.warn('Vui lòng kiểm tra lại số tiền nộp đầu vào với tổng tiền thanh toán');
						return;
					}

					//Kiểm tra xem tất cả các thanh toán nhập vào =0
					let check = false;
					chiTietGiaoDich?.forEach((val) => {
						if (val?.amountPaid > 0) {
							check = true;
						}
					});
					if (props.mode === 'pay' && check) {
						setIsSave(true);
						putThanhToanThuModel(payload).then(() => {
							getByIdModel(record?._id ?? '');
							setVisibleFormThanhToan(false);
						});
					} else {
						if (!check) {
							message.warn('Hiện tại số tiền thanh toán đang bằng 0');
						}
					}
				}}
				onFieldsChange={(changedFields, allFields) => {
					if (
						changedFields?.[0]?.name?.[0] === 'transactionDate' ||
						changedFields?.[0]?.name?.[0] === 'updateNganHang' ||
						changedFields?.[0]?.name?.[0] === 'hinhThucThanhToan'
					)
						return;
					setChiTietGiaoDich(
						allFields
							?.filter(
								(item) =>
									item?.name?.[0] !== 'transactionDate' &&
									item?.name?.[0] !== 'hinhThucThanhToan' &&
									item?.name?.[0] !== 'updateNganHang',
							)
							.map((item) => ({
								priceId: item.name[0],
								amountPaid: item?.value ?? 0,
							})),
					);
					const arr = allFields
						?.filter(
							(item) =>
								item?.name?.[0] !== 'transactionDate' &&
								item?.name?.[0] !== 'hinhThucThanhToan' &&
								item?.name?.[0] !== 'updateNganHang',
						)
						.map((item) => ({
							priceId: item.name[0],
							amountPaid: item?.value ?? 0,
						}));
					let totalSum = 0;
					arr?.forEach((item) => {
						totalSum += item?.amountPaid;
					});
					setTotalPhaiNop(totalSum);
				}}
				form={form}
			>
				<div style={{ fontWeight: 'bold', marginBottom: '8px' }}>Danh sách khoản phí</div>

				<Table
					pagination={false}
					dataSource={record?.items}
					columns={columns.filter((item) => item?.hide !== true)}
					summary={(pageData) => {
						let totalAmontDue = 0;
						let totalAmountPaid = 0;
						let totalAmountPaided = 0;
						console.log('page dât', pageData);
						pageData.forEach(({ amountDue, amountPaid, quantity, unitAmount }) => {
							totalAmontDue += amountDue ?? 0;
							totalAmountPaid += amountPaid ?? 0;
							// @ts-ignore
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
				<Form.Item label='Thời gian thanh toán' initialValue={moment(invoice?.transactionDate)} name='transactionDate'>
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
				{/*<Form.Item*/}
				{/*  rules={[...rules.required]}*/}
				{/*  label="Hình thức thanh toán"*/}
				{/*  initialValue={invoice?.paidHistory?.[invoice.paidHistory.length - 1]?.hinhThucThanhToan}*/}
				{/*  name="hinhThucThanhToan"*/}
				{/*>*/}
				{/*  <Radio.Group*/}
				{/*    options={Object.values(EHinhThucThanhToanTien).map((item) => ({*/}
				{/*      value: item,*/}
				{/*      label: item,*/}
				{/*    }))}*/}
				{/*  />*/}
				{/*</Form.Item>*/}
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
			<Modal
				destroyOnClose
				visible={visibleModalPrint}
				onCancel={() => setVisibleModalPrint(false)}
				footer={null}
				title='In biên lai'
				width={'80%'}
				bodyStyle={{ paddingTop: 12 }}
			>
				{/*<Button*/}
				{/*  style={{ marginRight: 8 }}*/}
				{/*  icon={<DownloadOutlined />}*/}
				{/*  onClick={() => handleExportBienLai(props?.identityCode, currentTransactionId ?? '')}*/}
				{/*>*/}
				{/*  Tải xuống*/}
				{/*</Button>*/}
				<ReactToPrint
					trigger={() => {
						// NOTE: could just as easily return <SomeComponent />. Do NOT pass an `onClick` prop
						// to the root node of the returned component as it will be overwritten.
						return (
							<Button icon={<PrinterOutlined />} type={'primary'}>
								In biên lai
							</Button>
						);
					}}
					content={() => printRef?.current}
				/>
				<PrintWithUrl isPdfViewer={true} fileType={'pdf'} file={dataFilePreview} ref={printRef} />
				{/*<div style={{display:'flex',justifyContent:'center',width:'100%',height:'100%'}}>*/}

				{/*</div>*/}
			</Modal>
		</Spin>
	);
};

export default FormThanhToan;
