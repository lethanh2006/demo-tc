import MyDatePicker from '@/components/MyDatePicker';
import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
import { type ChiTietThu } from '@/services/TaiChinh/Thu/ChiTietThu/typings';
import type { ELoaiThanhToan } from '@/services/TaiChinh/constant';
import { MapKeyLoaiThanhToan } from '@/services/TaiChinh/constant';
import rules from '@/utils/rules';
import { inputFormat, inputParse } from '@/utils/utils';
import { DownloadOutlined, EditOutlined, PrinterOutlined } from '@ant-design/icons';
import { Button, Col, Form, InputNumber, Modal, Row } from 'antd';
import moment from 'moment';
import { useEffect, useRef, useState } from 'react';
import { exportBienLai } from '@/services/TaiChinh/Thu/ChiTietThu';
import fileDownload from 'js-file-download';
import PrintWithUrl from '@/components/PrintWithUrl';
import ReactToPrint from 'react-to-print';
import axios from '@/utils/axios';

const TableDanhSachGiaoDich = (props: any) => {
	const value: ChiTietThu.IThongTinGiaoDich[] = props.value;
	const onChange: (val: ChiTietThu.IThongTinGiaoDich) => any = props.onChange;
	const [visibleModal, setVisibleModal] = useState<boolean>(false);
	const [visibleModalPrint, setVisibleModalPrint] = useState<boolean>(false);
	const [currentTransactionId, setCurrentTransactionId] = useState<string>();
	const [form] = Form.useForm();
	const printRef = useRef<HTMLDivElement>(null);
	const onFinish = (val: ChiTietThu.IThongTinGiaoDich) => {
		onChange(val);
		setVisibleModal(false);
		form.resetFields();
	};
	const handleExportBienLai = async (identityCode: string, transactionId: string) => {
		setCurrentTransactionId(transactionId);
		try {
			const res = await exportBienLai(identityCode, transactionId);
			if (res) {
				fileDownload(res.data, 'Biên lai.xlsx');
			}
		} catch (e) {
			console.log(e);
		}
	};
	const columns: IColumn<ChiTietThu.IThongTinGiaoDich>[] = [
		{
			title: 'Số tiền',
			dataIndex: 'amountPaid',
			width: 80,
			align: 'center',
			render: (val) => `${inputFormat(val)} VNĐ`,
		},
		{
			title: 'Thời gian',
			dataIndex: 'transactionDate',
			width: 120,
			align: 'center',
			render: (val) => moment(val).format('HH:mm DD/MM/YYYY'),
		},
		{ title: 'Người thực hiện', dataIndex: ['nguoiThucHien', 'hoTen'], width: 120, align: 'center' },
		{
			title: 'Hình thức',
			dataIndex: 'paymentType',
			width: 120,
			align: 'center',
			render: (val: ELoaiThanhToan) => MapKeyLoaiThanhToan?.[val] ?? '',
		},
		{
			title: 'Thao tác',
			width: 60,
			align: 'center',
			hide: !props?.identityCode,
			render: (val, rec) => (
				<Button
					icon={<PrinterOutlined />}
					type={'link'}
					onClick={() => {
						// form.setFieldsValue({ ...rec, transactionDate: moment(rec.transactionDate) });
						// setVisibleModal(true);
						setCurrentTransactionId(rec?.transactionId);
						setVisibleModalPrint(true);
						// if (props?.identityCode) handleExportBienLai(props?.identityCode ?? '', rec?.transactionId ?? '');
					}}
				/>
			),
		},
	];

	return (
		<Row gutter={[12, 12]}>
			<Col span={24}>
				<TableStaticData columns={columns?.filter((item) => !item?.hide)} data={value} addStt size='small' />
			</Col>

			<Modal
				destroyOnClose
				visible={visibleModal}
				onCancel={() => setVisibleModal(false)}
				footer={null}
				title='Chỉnh sửa'
				width={400}
				bodyStyle={{ paddingTop: 12 }}
			>
				<Form form={form} layout='vertical' onFinish={onFinish}>
					<Form.Item name='amountPaid' label='Số tiền' rules={[...rules.required]}>
						<InputNumber
							placeholder='Số tiền đã trả'
							min={0}
							style={{ width: '100%' }}
							formatter={inputFormat}
							parser={inputParse}
						/>
					</Form.Item>

					<Form.Item name='transactionDate' label='Thời gian thực hiện' rules={[...rules.required]}>
						<MyDatePicker
							placeholder='Thời gian thực hiện'
							style={{ width: '100%' }}
							// showTime
							format={'HH:mm DD/MM/YYYY'}
						/>
					</Form.Item>

					<div className='form-footer'>
						<Button htmlType='submit' type='primary'>
							Cập nhật
						</Button>
						<Button onClick={() => setVisibleModal(false)}>Hủy</Button>
					</div>
				</Form>
			</Modal>
			<Modal
				destroyOnClose
				visible={visibleModalPrint}
				onCancel={() => setVisibleModalPrint(false)}
				footer={null}
				title='In biên bản'
				width={'80%'}
				bodyStyle={{ paddingTop: 12 }}
			>
				<Button
					style={{ marginRight: 8 }}
					icon={<DownloadOutlined />}
					onClick={() => handleExportBienLai(props?.identityCode, currentTransactionId ?? '')}
				>
					Tải xuống
				</Button>
				<ReactToPrint
					trigger={() => {
						// NOTE: could just as easily return <SomeComponent />. Do NOT pass an `onClick` prop
						// to the root node of the returned component as it will be overwritten.
						return (
							<Button icon={<PrinterOutlined />} type={'primary'}>
								In biên bản
							</Button>
						);
					}}
					content={() => printRef?.current}
				/>

				{/*<div style={{display:'flex',justifyContent:'center',width:'100%',height:'100%'}}>*/}
				<PrintWithUrl
					ref={printRef}
					urlFile={
						//'https://ais.aisenote.com/dev/slink/file/64df12ceca5ebd6ef70ebb0c/Bi%C3%83%C2%AAn%20b%C3%A1%C2%BA%C2%A3n%20h%C3%A1%C2%BBp%20Sinh%20ho%C3%A1%C2%BA%C2%A1t%20ST%C3%84V%20th%C3%83%C2%A1ng%208_2023.docx'
						`https://ais.aisenote.com/dev/tai-chinh-api/chi-tiet-thu/public/${props?.identityCode}/giao-dich/${currentTransactionId}/bien-lai.pdf`
					}
					fileType={'pdf'}
				/>
				{/*</div>*/}
			</Modal>
		</Row>
	);
};

export default TableDanhSachGiaoDich;
