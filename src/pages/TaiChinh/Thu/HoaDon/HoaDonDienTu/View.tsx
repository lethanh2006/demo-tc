import ExpandText from '@/components/ExpandText';
import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import {
	colorTrangThaiHoaDonDienTu,
	ELoaiXuatHoaDonDienTu,
	type ETrangThaiHoaDonDienTu,
} from '@/services/TaiChinh/constant';
import { chiTietHoaDonDienTu } from '@/services/TaiChinh/Thu/HoaDon';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import dayjs from '@/utils/dayjs';
import { inputFormat, numberToVietnameseWords } from '@/utils/utils';
import { Button, Card, Collapse, Descriptions, Empty, Tag } from 'antd';
import { useModel } from 'umi';

const ChiTietHoaDonDienTu = () => {
	const { record, setVisibleForm } = useModel('thu.hoadon');

	const columns: IColumn<HoaDon.TInvoiceDetails>[] = [
		{
			title: 'Tên dịch vụ',
			dataIndex: 'Description',
			width: 250,
			filterType: 'string',
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: 'ĐVT',
			dataIndex: 'UnitName',
			width: 60,
			align: 'center',
		},
		{
			title: 'SL',
			align: 'center',
			dataIndex: 'Quantity',
			width: 60,
			sortable: true,
		},
		{
			title: 'Đơn giá',
			dataIndex: 'Amount',
			align: 'right',
			width: 120,
			render: (val) => `${inputFormat(val?.toFixed(2))} VNĐ`,
			filterType: 'number',
			sortable: true,
		},
		{
			title: 'Thành tiền',
			dataIndex: 'AmountOC',
			width: 120,
			render: (val) => `${inputFormat(val?.toFixed(2))} VNĐ`,
			filterType: 'number',
			align: 'right',
			sortable: true,
		},
	];

	const columnsTrucTiep: IColumn<HoaDon.TOriginalInvoiceDetail>[] = [
		{
			title: 'Tên dịch vụ',
			dataIndex: 'ItemName',
			width: 250,
			filterType: 'string',
			render: (val) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: 'ĐVT',
			dataIndex: 'UnitName',
			width: 60,
			align: 'center',
		},
		{
			title: 'SL',
			align: 'center',
			dataIndex: 'Quantity',
			width: 60,
			sortable: true,
		},
		{
			title: 'Đơn giá',
			dataIndex: 'Amount',
			align: 'right',
			width: 120,
			render: (val) => `${inputFormat(val?.toFixed(2))} VNĐ`,
			filterType: 'number',
			sortable: true,
		},
		{
			title: 'Thành tiền',
			dataIndex: 'AmountOC',
			width: 120,
			render: (val) => `${inputFormat(val?.toFixed(2))} VNĐ`,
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
					dataIndex: 'VATRate',
					align: 'center',
					width: 60,
				},
				{
					title: 'Thành tiền',
					dataIndex: 'VATAmount',
					width: 120,
					render: (val) => val && `${inputFormat(val?.toFixed(2))} VNĐ`,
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
			<Descriptions
				column={{ xs: 1, sm: 1, md: 2 }}
				bordered
				style={{ marginBottom: 18 }}
				title='Thông tin người nộp tiền'
			>
				<Descriptions.Item label='Mã SV/CCCD'>{record?.userCode ?? '--'}</Descriptions.Item>
				<Descriptions.Item label='Họ tên'>{record?.userFullname ?? '--'}</Descriptions.Item>
				<Descriptions.Item label='Số điện thoại'>{record?.userPhone ?? '--'}</Descriptions.Item>
				<Descriptions.Item label='Email'>{record?.userEmail ?? '--'}</Descriptions.Item>
			</Descriptions>

			{record?.thongTinHoaDon?.length ? (
				<Collapse defaultActiveKey={0}>
					{record.thongTinHoaDon?.map((item, index) => (
						<Collapse.Panel
							// eslint-disable-next-line react/no-array-index-key
							key={index}
							header={
								<>
									Hóa đơn số {index + 1} ({item?.loaiXuatHoaDon}){' '}
									<Tag color={colorTrangThaiHoaDonDienTu[item?.trangThaiHoaDon as ETrangThaiHoaDonDienTu]}>
										{item?.trangThaiHoaDon ?? '--'}
									</Tag>
								</>
							}
						>
							<Descriptions size='small'>
								<Descriptions.Item label='Ngày xuất hóa đơn'>
									{item?.ngayDoiSoat ? dayjs(item.ngayDoiSoat, 'DD-MM-YYYY').format('DD/MM/YYYY') : '--'}
								</Descriptions.Item>
								<Descriptions.Item label='Số hóa đơn'>{item?.soHoaDon ?? '--'}</Descriptions.Item>
								{/* <Descriptions.Item label='Seri hóa đơn'>{item?.dataJson?.InvSeries ?? '--'}</Descriptions.Item> */}
								<Descriptions.Item label='Mã giao dịch'>
									{item?.transactionID ? (
										<a
											href='#!'
											title='Xem chi tiết'
											onClick={(e) => {
												e.preventDefault();
												handleXemChiTiet(item.transactionID);
											}}
										>
											{item.transactionID}
										</a>
									) : (
										'--'
									)}
								</Descriptions.Item>

								{item.loaiXuatHoaDon === ELoaiXuatHoaDonDienTu.NHAP ? (
									<Descriptions.Item label='Thuế'>
										<b>{item?.dataJson?.VATRate > 0 ? `${item?.dataJson?.VATRate} %` : 'KTC'}</b>
									</Descriptions.Item>
								) : null}
								<Descriptions.Item label='Tổng tiền'>
									<b>{inputFormat(item?.tongTien ?? 0)} VNĐ</b>
								</Descriptions.Item>
								<Descriptions.Item label='Bằng chữ' span={2}>
									<b>{numberToVietnameseWords(item?.tongTien ?? 0, true)} Đồng</b>
								</Descriptions.Item>
							</Descriptions>

							<TableStaticData
								addStt
								hasTotal
								data={
									item.loaiXuatHoaDon === ELoaiXuatHoaDonDienTu.TRUC_TIEP
										? (item?.dataJson?.OriginalInvoiceDetail ?? [])
										: (item.dataJson?.InvoiceDetails ?? [])
								}
								columns={item.loaiXuatHoaDon === ELoaiXuatHoaDonDienTu.TRUC_TIEP ? columnsTrucTiep : columns}
								size='small'
								otherProps={{ pagination: false, scroll: { y: 300 } }}
							/>
						</Collapse.Panel>
					))}
				</Collapse>
			) : (
				<Empty description='Không có thông tin hóa đơn' />
			)}

			<div className='form-footer'>
				<Button onClick={() => setVisibleForm(false)}>Đóng</Button>
			</div>
		</Card>
	);
};

export default ChiTietHoaDonDienTu;
