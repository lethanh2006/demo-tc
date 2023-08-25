import MyDatePicker from '@/components/MyDatePicker';
import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
import { type ChiTietThu } from '@/services/TaiChinh/Thu/ChiTietThu/typings';
import type { ELoaiThanhToan } from '@/services/TaiChinh/constant';
import { MapKeyLoaiThanhToan } from '@/services/TaiChinh/constant';
import rules from '@/utils/rules';
import { inputFormat, inputParse } from '@/utils/utils';
import { EditOutlined, PrinterOutlined } from '@ant-design/icons';
import { Button, Col, Form, InputNumber, Modal, Row } from 'antd';
import moment from 'moment';
import { useState } from 'react';
import { exportBienLai } from '@/services/TaiChinh/Thu/ChiTietThu';
import fileDownload from "js-file-download";

const TableDanhSachGiaoDich = (props: any) => {
	const value: ChiTietThu.IThongTinGiaoDich[] = props.value;
	const onChange: (val: ChiTietThu.IThongTinGiaoDich) => any = props.onChange;
	const [visibleModal, setVisibleModal] = useState<boolean>(false);
	const [form] = Form.useForm();

	const onFinish = (val: ChiTietThu.IThongTinGiaoDich) => {
		onChange(val);
		setVisibleModal(false);
		form.resetFields();
	};
	const handleExportBienLai = async (identityCode: string, transactionId: string) => {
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
      hide:!props?.identityCode,
			render: (val, rec) => (
				<Button
					icon={<PrinterOutlined />}
					type={'link'}
					onClick={() => {
						// form.setFieldsValue({ ...rec, transactionDate: moment(rec.transactionDate) });
						// setVisibleModal(true);
						if (props?.identityCode) handleExportBienLai(props?.identityCode ?? '', rec?.transactionId ?? '');
					}}
				/>
			),
		},
	];

	return (
		<Row gutter={[12, 12]}>
			<Col span={24}>
				<TableStaticData columns={columns?.filter((item)=>!item?.hide)} data={value} addStt size='small' />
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
		</Row>
	);
};

export default TableDanhSachGiaoDich;
