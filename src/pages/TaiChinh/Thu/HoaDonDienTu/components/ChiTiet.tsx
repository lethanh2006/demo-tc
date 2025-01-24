import ExpandText from '@/components/ExpandText';
import ButtonExtend from '@/components/Table/ButtonExtend';
import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import { colorTrangThaiHoaDonDienTu, type ETrangThaiHoaDonDienTu } from '@/services/TaiChinh/constant';
import { chiTietHoaDonDienTu } from '@/services/TaiChinh/Thu/GiaoDich';
import type { GiaoDich } from '@/services/TaiChinh/Thu/GiaoDich/typing';
import { inputFormat } from '@/utils/utils';
import { EyeOutlined } from '@ant-design/icons';
import { Button, Card, Col, Descriptions, Divider, Row, Tag } from 'antd';
import { useModel } from 'umi';

const ChiTietHoaDonDienTu = (props: any) => {
	const { segmented } = props;
	const { record, setVisibleForm } = useModel('thu.giaodich');

	const numberToVietnameseWords = (num: number): string => {
		const units = ['', 'nghìn', 'triệu', 'tỷ', 'nghìn tỷ'];
		const digits = ['', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];

		const readThreeDigits = (n: number): string => {
			let str = '';
			const hundred = Math.floor(n / 100);
			const ten = Math.floor((n % 100) / 10);
			const unit = n % 10;

			if (hundred) str += `${digits[hundred]} trăm `;
			if (ten > 1) str += `${digits[ten]} mươi `;
			else if (ten === 1) str += 'mười ';

			if (unit > 0) {
				if (ten === 0 && hundred > 0) str += 'lẻ ';
				if (unit === 1 && ten > 1) str += 'mốt';
				else if (unit === 5 && ten > 0) str += 'lăm';
				else str += digits[unit];
			}

			return str.trim();
		};

		if (num === 0) return 'Không đồng';
		let result = '';
		let i = 0;

		while (num > 0) {
			const chunk = num % 1000;
			if (chunk > 0) {
				result = `${readThreeDigits(chunk)} ${units[i]} ` + result;
			}
			// eslint-disable-next-line no-param-reassign
			num = Math.floor(num / 1000);
			i++;
		}

		// Viết hoa chữ cái đầu
		const finalResult = (result.trim() + ' đồng').replace(/^\w/, (c) => c.toUpperCase());
		return finalResult;
	};

	const columns: IColumn<GiaoDich.TInvoiceDetails>[] = [
		{
			title: 'Tên dịch vụ',
			dataIndex: 'Description',
			width: 120,
			align: 'center',
			filterType: 'string',
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: 'ĐVT',
			dataIndex: 'UnitName',
			width: 80,
			align: 'center',
		},
		{
			title: 'Số lượng',
			align: 'center',
			dataIndex: 'Quantity',
			width: 80,
			sortable: true,
		},
		{
			title: 'Đơn giá',
			dataIndex: 'Amount',
			align: 'right',
			width: 120,
			render: (val) => `${inputFormat(val)} VNĐ`,
			filterType: 'number',
			sortable: true,
		},
		{
			title: 'Thành tiền',
			dataIndex: 'AmountOC',
			width: 120,
			render: (val) => `${inputFormat(val)} VNĐ`,
			filterType: 'number',
			align: 'right',
			sortable: true,
		},
	];

	const columns1: IColumn<GiaoDich.TOriginalInvoiceDetail>[] = [
		{
			title: 'Tên dịch vụ',
			dataIndex: 'ItemName',
			width: 120,
			align: 'center',
			filterType: 'string',
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: 'ĐVT',
			dataIndex: 'UnitName',
			width: 80,
			align: 'center',
		},
		{
			title: 'Số lượng',
			align: 'center',
			dataIndex: 'Quantity',
			width: 80,
			sortable: true,
		},
		{
			title: 'Đơn giá',
			dataIndex: 'Amount',
			align: 'right',
			width: 120,
			render: (val) => `${inputFormat(val)} VNĐ`,
			filterType: 'number',
			sortable: true,
		},
		{
			title: 'Thành tiền',
			dataIndex: 'AmountOC',
			width: 120,
			render: (val) => `${inputFormat(val)} VNĐ`,
			filterType: 'number',
			align: 'right',
			sortable: true,
		},
		{
			title: 'Thuế GTGT',
			width: 200,
			children: [
				{
					title: '%',
					dataIndex: 'VATAmount',
					align: 'center',
					width: 80,
				},
				{
					title: 'Thành tiền',
					dataIndex: 'AmountWithoutVAT',
					width: 120,
					render: (val) => `${inputFormat(val)} VNĐ`,
					filterType: 'number',
					align: 'right',
					sortable: true,
				},
			],
		},
	];

	const handleXemChiTiet = (transaction: string) => {
		chiTietHoaDonDienTu(transaction).then((res) => window.open(res?.data?.data, '_blank'));
	};

	return (
		<Card title='Chi tiết hóa đơn điện tử'>
			<Row gutter={[12, 0]}>
				{record?.thongTinHoaDon?.map((item) => (
					<>
						<Col span={24}>
							<Descriptions column={1}>
								<Descriptions.Item label='Mã sinh viên'>{record?.userCode ?? '--'}</Descriptions.Item>
								<Descriptions.Item label='Họ tên'>{record?.userFullname ?? '--'}</Descriptions.Item>
								<Descriptions.Item label='Số điện thoại'>{record?.userPhone ?? '--'}</Descriptions.Item>
								<Descriptions.Item label='Email'>{record?.userEmail ?? '--'}</Descriptions.Item>
							</Descriptions>
						</Col>
						<Col span={24}>
							<Descriptions column={{ md: 2 }}>
								<Descriptions.Item label='Loại xuất hóa đơn'>{item?.loaiXuatHoaDon ?? '--'}</Descriptions.Item>
								<Descriptions.Item label='Ngày đối soát'>{item?.ngayDoiSoat ?? '--'}</Descriptions.Item>
								<Descriptions.Item label='Trạng thái hóa đơn'>
									<Tag color={colorTrangThaiHoaDonDienTu[item?.trangThaiHoaDon as ETrangThaiHoaDonDienTu]}>
										{item?.trangThaiHoaDon ?? '--'}
									</Tag>
								</Descriptions.Item>

								<Descriptions.Item label='Ngày hóa đơn'>{item?.dataJson?.InvDate ?? '--'}</Descriptions.Item>
								<Descriptions.Item label='Số hóa đơn'>{item?.dataJson?.InvNo ?? '--'}</Descriptions.Item>
								<Descriptions.Item label='Seri hóa đơn'>{item?.dataJson?.InvSeries ?? '--'}</Descriptions.Item>

								<Descriptions.Item label='Mã giao dịch'>{item?.transactionID ?? '--'}</Descriptions.Item>
							</Descriptions>
						</Col>

						{segmented === '3' && !!item?.transactionID ? (
							<Col span={24}>
								<ButtonExtend icon={<EyeOutlined />} onClick={() => handleXemChiTiet(item?.transactionID)}>
									Xem chi tiết
								</ButtonExtend>
							</Col>
						) : null}

						<Col span={24}>
							<TableStaticData
								addStt
								hasTotal
								data={
									segmented === '3' ? item?.dataJson?.OriginalInvoiceDetail ?? [] : item?.dataJson?.InvoiceDetails ?? []
								}
								columns={segmented === '3' ? columns1 : columns}
								size='small'
								otherProps={{
									pagination: false,
									scroll: { y: 300 },
								}}
							/>
						</Col>

						<Col span={24} style={{ marginTop: 12 }}>
							<div>
								Tổng tiền thanh toán: <b>{inputFormat(item?.tongTien ?? 0)} VNĐ</b>
							</div>
							<div>
								Số tiền viết bằng chữ: <b>{numberToVietnameseWords(item?.tongTien ?? 0)}</b>
							</div>
						</Col>

						{(record?.thongTinHoaDon?.length ?? 0) > 1 && (
							<Col span={24}>
								<Divider />
							</Col>
						)}
					</>
				))}
			</Row>

			<div className='form-footer'>
				<Button onClick={() => setVisibleForm(false)}>Đóng</Button>
			</div>
		</Card>
	);
};

export default ChiTietHoaDonDienTu;
