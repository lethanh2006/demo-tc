import ExpandText from '@/components/ExpandText';
import ButtonExtend from '@/components/Table/ButtonExtend';
import ModalExpandable from '@/components/Table/ModalExpandable';
import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import UploadFile from '@/components/Upload/UploadFile';
import { colorTransactionStatus, ETransactionStatus, transactionStatus } from '@/services/TaiChinh/constant';
import { doiSoatNganHang, xemTruocDoiSoatNganHang } from '@/services/TaiChinh/Thu/GiaoDich';
import type { GiaoDich } from '@/services/TaiChinh/Thu/GiaoDich/typing';
import dayjs from '@/utils/dayjs';
import rules from '@/utils/rules';
import { genExcelFile, inputFormat, resetFieldsForm } from '@/utils/utils';
import { CheckOutlined, DownloadOutlined, InfoCircleOutlined } from '@ant-design/icons';
import { Button, Card, Checkbox, Col, Form, Row, Spin, Tag, Tooltip } from 'antd';
import fileDownload from 'js-file-download';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import FormGachNoThuCong from './FormGachNo';

const ModalDoiSoatNganHang = (props: {
	visible: boolean;
	setVisible: (val: boolean) => void;
	getData?: () => void;
}) => {
	const { chuyenVienGachNoModel, formSubmiting } = useModel('thu.giaodich');
	const { visible, setVisible, getData } = props;
	const [form] = Form.useForm();
	const [formGachNo] = Form.useForm();
	const [loading, setLoading] = useState<boolean>(false);
	const [dataResult, setDataResult] = useState<Record<string, any>[]>([]);
	const [valueForm, setValueForm] = useState<any>();
	const mapResult = Object.values(ETransactionStatus).reduce<Partial<Record<ETransactionStatus, number>>>(
		(pre, cur) => {
			pre[cur] = dataResult.filter((i) => i['Trạng thái thanh toán'] === cur).length ?? 0;
			return pre;
		},
		{},
	);
	const cntFailure = (mapResult[ETransactionStatus.CANCEL] ?? 0) + (mapResult[ETransactionStatus.PENDING] ?? 0);
	const hasFailure = !!cntFailure;

	useEffect(() => {
		if (!visible) {
			resetFieldsForm(form, { luuDoiSoat: true });
			resetFieldsForm(formGachNo, { transactionDate: dayjs() });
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

	const onGachNoMany = (values: any) => {
		const transToUpdate = dataResult.filter(
			(row) =>
				row['Kết quả tra soát'] === 'Thành công' &&
				[ETransactionStatus.CANCEL, ETransactionStatus.PENDING].includes(row['Trạng thái thanh toán']),
		);
		if (!transToUpdate.length) return;

		const payload: GiaoDich.TAdminPayBill[] = transToUpdate.map((trans) => ({
			identityCode: trans['Mã giao dịch'],
			amount: trans['So Tien Giao dich'],
			...values,
		}));
		chuyenVienGachNoModel(payload, getData)
			.then(() => {
				setVisible(false);
			})
			.catch(console.log);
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
			title: 'Thông tin trên hệ thống',
			width: 480,
			children: [
				{
					title: 'Mã GD',
					dataIndex: 'Mã giao dịch',
					align: 'center',
					width: 120,
					filterType: 'string',
				},
				{
					title: 'Trạng thái thanh toán',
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
			],
		},
	];

	const onDownloadTemplate = () => {
		genExcelFile([['STT', 'Ngay Giao dich', 'So Tien Giao dich', 'Dien Giai']], 'BIỂU MẪU ĐỐI SOÁT NGÂN HÀNG.xlsx');
	};

	const onDownloadResult = () => {
		if (!dataResult.length) return;
		const headers = Array.from(new Set(dataResult.map((item) => Object.keys(item)).flat()));
		const data = dataResult.map((item) => headers.map((key) => item[key]));
		genExcelFile([headers, ...data], `KẾT QUẢ ĐỐI SOÁT NGÂN HÀNG_${dayjs().format('DDMMYYYY')}.xlsx`);
		// setVisible(false);
	};

	const onDownloadResult1 = (): void => {
		setLoading(true);
		doiSoatNganHang(valueForm, valueForm?.luuDoiSoat)
			.then((res) => {
				fileDownload(res.data, `TraCuuKetQuaThanhToanNganHang_${dayjs().format('DDMMYYYY')}.xlsx`);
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
						<Form.Item name='luuDoiSoat' valuePropName='checked' initialValue={true}>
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
			<Row gutter={[8, 8]} style={{ marginBottom: 12 }}>
				{/* <Col span={24} md={6}>
					<Card className='card-stat-small'>
						<span className='num'>{dataResult.length ?? 0}</span>
						<span>Tổng giao dịch</span>
					</Card>
				</Col> */}
				<Col span={24} md={6}>
					<Card className='card-stat-small'>
						<span className='num'>{dataResult.filter((i) => !!i['Mã giao dịch']).length}</span>
						<span>GD có thông tin trên hệ thống</span>
					</Card>
				</Col>
				<Col span={24} md={6}>
					<Card className='card-stat-small'>
						<span className='num' style={{ color: 'green' }}>
							{mapResult[ETransactionStatus.SUCCESS]}
						</span>
						<span>GD thành công</span>
					</Card>
				</Col>
				<Col span={24} md={6}>
					<Card className='card-stat-small'>
						<span className='num' style={{ color: 'blue' }}>
							{mapResult[ETransactionStatus.PENDING]}
						</span>
						<span>GD chưa thành công</span>
					</Card>
				</Col>
				<Col span={24} md={6}>
					<Card className='card-stat-small'>
						<span className='num' style={{ color: 'orange' }}>
							{mapResult[ETransactionStatus.CANCEL]}
						</span>
						<span>GD đã hủy</span>
					</Card>
				</Col>
			</Row>

			<TableStaticData data={dataResult} columns={columns} addStt size='small' hasTotal />

			<div>
				<b className='text-error'>CHÚ THÍCH:</b>
				<br />
				<ul>
					<li>
						<u>Giao dịch có thông tin trên hệ thống</u>: Những giao dịch mà sinh viên/người dùng thực hiện thông qua hệ
						thống Thanh toán Không tiền mặt (quét QR). Những giao dịch khác có thể do sinh viên tự chuyển khoản hoặc
						những khoản thu khác của đơn vị.
					</li>
					<li>
						<u>Giao dịch thành công</u>: Đã được ngân hàng gọi lệnh gạch nợ và cập nhật trạng thái &quot;Thành
						công&quot; trên hệ thống.
					</li>
					<li>
						<u>Giao dịch chưa thành công</u>: Ngân hàng chưa thực hiện gạch nợ về hệ thống.
					</li>
					<li>
						<u>Giao dịch đã hủy</u>: Trường hợp sinh viên đã quét mã QR, đã thanh toán thành công nhưng lại chủ động ấn
						Hủy giao dịch. Ngoài ra với những giao dịch chưa thành công, hệ thống sẽ tự động HỦY sau 1 khoảng thời gian
						nhất định.
					</li>
					<li>
						Đối với các giao dịch chưa thành công hoặc đã hủy, chuyên viên kế toán vui lòng kiểm tra lại dữ liệu từ phía
						ngân hàng, so sánh với dữ liệu trên hệ thống. Trường hợp xác nhận tiền đã về ngân hàng, chuyên viên thực
						hiện <b>Gạch nợ thủ công</b> những giao dịch này để đảm bảo sự đồng nhất trên hệ thống.
					</li>
				</ul>
			</div>

			<Form form={formGachNo} layout='vertical' onFinish={onGachNoMany}>
				{hasFailure && <FormGachNoThuCong />}

				<div className='form-footer'>
					<ButtonExtend
						type='primary'
						htmlType='submit'
						disabled={!hasFailure}
						loading={formSubmiting}
						icon={<CheckOutlined />}
						notHideText
						tooltip={!hasFailure ? 'Toàn bộ giao dịch tra soát có trong hệ thống đã hoàn thành' : undefined}
					>
						Gạch nợ thủ công ({cntFailure})
					</ButtonExtend>
					<Button icon={<DownloadOutlined />} onClick={() => onDownloadResult()} loading={loading}>
						Tải xuống kết quả chi tiết
					</Button>
					<Button onClick={() => setVisible(false)}>Đóng</Button>
				</div>
			</Form>
		</>
	);

	return (
		<ModalExpandable
			title='Tra cứu đối soát ngân hàng'
			open={visible}
			onCancel={() => setVisible(false)}
			footer={null}
			destroyOnClose
			width={dataResult.length > 0 ? 1200 : 600}
		>
			<div style={{ display: dataResult.length > 0 ? 'block' : 'none' }}>{contentResult()}</div>
			<div style={{ display: dataResult.length > 0 ? 'none' : 'block' }}>{contentForm()}</div>
		</ModalExpandable>
	);
};

export default ModalDoiSoatNganHang;
