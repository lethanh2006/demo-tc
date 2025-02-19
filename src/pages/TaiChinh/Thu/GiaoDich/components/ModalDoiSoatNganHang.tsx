import ExpandText from '@/components/ExpandText';
import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import UploadFile from '@/components/Upload/UploadFile';
import { colorTransactionStatus, ETransactionStatus, transactionStatus } from '@/services/TaiChinh/constant';
import { doiSoatNganHang, xemTruocDoiSoatNganHang } from '@/services/TaiChinh/Thu/GiaoDich';
import rules from '@/utils/rules';
import { genExcelFile, inputFormat, resetFieldsForm } from '@/utils/utils';
import { DownloadOutlined, InfoCircleOutlined } from '@ant-design/icons';
import { Button, Checkbox, Col, Form, Modal, Row, Spin, Tag, Tooltip } from 'antd';
import fileDownload from 'js-file-download';
import moment from 'moment';
import { useEffect, useState } from 'react';

const ModalDoiSoatNganHang = (props: { visible: boolean; setVisible: (val: boolean) => void }) => {
	const { visible, setVisible } = props;
	const [form] = Form.useForm();
	const [loading, setLoading] = useState<boolean>(false);
	const [dataResult, setDataResult] = useState<Record<string, any>[]>([]);
	const [valueForm, setValueForm] = useState<any>();

	useEffect(() => {
		if (!visible) {
			resetFieldsForm(form);
			setDataResult([]);
		}
	}, [visible]);

	const onFinish = (values: any): void => {
		setValueForm(values);
		setLoading(true);
		xemTruocDoiSoatNganHang(values, values?.luuDoiSoat)
			.then((res) => {
				setDataResult(res.data?.data ?? []);
			})
			.catch((err) => console.log(err))
			.finally(() => setLoading(false));
	};

	const columns: IColumn<any>[] = [
		{ title: 'Ngày GD', dataIndex: 'Ngay Giao dich', width: 100, align: 'center' },
		{
			title: 'Số tiền',
			dataIndex: 'So Tien Giao dich',
			width: 120,
			align: 'right',
			render: (val) => val && `${inputFormat(val)} VND`,
		},
		{
			title: 'Diễn giải',
			dataIndex: 'Dien Giai',
			width: 250,
			filterType: 'string',
			render: (val) => val && <ExpandText>{val}</ExpandText>,
		},
		{
			title: 'Kết quả tra soát',
			dataIndex: 'Kết quả tra soát',
			width: 140,
			render: (val) => val && <ExpandText>{val}</ExpandText>,
			filterType: 'string',
		},
		{
			title: 'TT thanh toán trên hệ thống',
			dataIndex: 'Trạng thái thanh toán',
			width: 140,
			align: 'center',
			filterType: 'select',
			filterData: Object.values(ETransactionStatus)?.map((val) => ({
				label: transactionStatus[val],
				value: val,
			})),
			render: (val: ETransactionStatus) => (
				<Tag color={colorTransactionStatus[val]}>{transactionStatus[val] ?? ''}</Tag>
			),
		},
		{
			title: 'Tên sản phẩm',
			dataIndex: 'Tên sản phẩm',
			width: 220,
			render: (val) => val && <ExpandText>{val}</ExpandText>,
		},
	];

	const onDownloadTemplate = () => {
		genExcelFile([['STT', 'Ngay Giao dich', 'So Tien Giao dich', 'Dien Giai']], 'BIỂU MẪU ĐỐI SOÁT NGÂN HÀNG.xlsx');
	};

	const onDownloadResult = () => {
		if (!dataResult.length) return;
		const headers = Array.from(new Set(dataResult.map((item) => Object.keys(item)).flat()));
		const data = dataResult.map((item) => headers.map((key) => item[key]));
		genExcelFile([headers, ...data], `KẾT QUẢ ĐỐI SOÁT NGÂN HÀNG_${moment().format('DDMMYYYY')}.xlsx`);
		// setVisible(false);
	};

	const onDownloadResult1 = (): void => {
		setLoading(true);
		doiSoatNganHang(valueForm, valueForm?.luuDoiSoat)
			.then((res) => {
				fileDownload(res.data, `TraCuuKetQuaThanhToanNganHang_${moment().format('DDMMYYYY')}.xlsx`);
			})
			.catch((err) => console.log(err))
			.finally(() => setLoading(false));
	};

	const contentForm = () => (
		<Spin spinning={loading}>
			<Form form={form} layout='vertical' onFinish={onFinish}>
				<Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
					<Col span={24}>
						<Form.Item name='file' label='Tập tin' rules={[...rules.fileRequired]}>
							<UploadFile drag />
						</Form.Item>
					</Col>

					<Col span={24} style={{ textAlign: 'center', margin: '8px auto 12px' }}>
						<i>Sử dụng tập dữ liệu mẫu để việc xử lý được thực hiện nhanh chóng và chính xác</i>
						<br />
						<Button icon={<DownloadOutlined />} type='link' onClick={() => onDownloadTemplate()}>
							Tải tập tin mẫu
						</Button>
					</Col>

					<Col span={24}>
						<Form.Item name='luuDoiSoat' valuePropName='checked' initialValue={false}>
							<Checkbox>
								Lưu lịch sử đối soát với các giao dịch thành công{' '}
								<Tooltip title='Dùng để tính tổng tiền thu được trong ngày khi xuất Hóa đơn điện tử'>
									<InfoCircleOutlined />
								</Tooltip>
							</Checkbox>
						</Form.Item>
					</Col>
				</Row>

				<div className='form-footer'>
					<Button type='primary' htmlType='submit' loading={loading}>
						Xác nhận
					</Button>
					<Button onClick={() => setVisible(false)}>Hủy</Button>
				</div>
			</Form>
		</Spin>
	);

	const contentResult = () => (
		<>
			<TableStaticData data={dataResult} columns={columns} addStt size='small' hasTotal />

			<div className='form-footer'>
				<Button icon={<DownloadOutlined />} onClick={() => onDownloadResult()} type='primary' loading={loading}>
					Tải xuống kết quả chi tiết
				</Button>
				<Button onClick={() => setVisible(false)}>Đóng</Button>
			</div>
		</>
	);

	return (
		<Modal
			title='Tra cứu đối soát ngân hàng'
			visible={visible}
			onCancel={() => setVisible(false)}
			footer={null}
			destroyOnClose
			width={dataResult.length > 0 ? 1200 : 600}
		>
			<div style={{ display: dataResult.length > 0 ? 'block' : 'none' }}>{contentResult()}</div>
			<div style={{ display: dataResult.length > 0 ? 'none' : 'block' }}>{contentForm()}</div>
		</Modal>
	);
};

export default ModalDoiSoatNganHang;
