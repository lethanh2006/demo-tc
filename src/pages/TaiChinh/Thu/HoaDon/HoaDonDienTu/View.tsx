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
import { useIntl, useModel } from 'umi';

const ChiTietHoaDonDienTu = () => {
	const { record, setVisibleForm } = useModel('thu.hoadon');
	const intl = useIntl();

	const columns: IColumn<HoaDon.TInvoiceDetails>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.view.ten_dich_vu' }),
			dataIndex: 'Description',
			width: 250,
			filterType: 'string',
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.view.dvt' }),
			dataIndex: 'UnitName',
			width: 60,
			align: 'center',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.view.sl' }),
			align: 'center',
			dataIndex: 'Quantity',
			width: 60,
			sortable: true,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.view.don_gia' }),
			dataIndex: 'Amount',
			align: 'right',
			width: 120,
			render: (val) =>
				`${inputFormat(val?.toFixed(2))} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`,
			filterType: 'number',
			sortable: true,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.view.thanh_tien' }),
			dataIndex: 'AmountOC',
			width: 120,
			render: (val) =>
				`${inputFormat(val?.toFixed(2))} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`,
			filterType: 'number',
			align: 'right',
			sortable: true,
		},
	];

	const columnsTrucTiep: IColumn<HoaDon.TOriginalInvoiceDetail>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.view.ten_dich_vu' }),
			dataIndex: 'ItemName',
			width: 250,
			filterType: 'string',
			render: (val) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.view.dvt' }),
			dataIndex: 'UnitName',
			width: 60,
			align: 'center',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.view.sl' }),
			align: 'center',
			dataIndex: 'Quantity',
			width: 60,
			sortable: true,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.view.don_gia' }),
			dataIndex: 'Amount',
			align: 'right',
			width: 120,
			render: (val) =>
				`${inputFormat(val?.toFixed(2))} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`,
			filterType: 'number',
			sortable: true,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.view.thanh_tien' }),
			dataIndex: 'AmountOC',
			width: 120,
			render: (val) =>
				`${inputFormat(val?.toFixed(2))} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`,
			filterType: 'number',
			align: 'right',
			sortable: true,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.view.thue_gtgt' }),
			width: 200,
			children: [
				{
					title: '%',
					dataIndex: 'VATRate',
					align: 'center',
					width: 60,
				},
				{
					title: intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.view.thanh_tien' }),
					dataIndex: 'VATAmount',
					width: 120,
					render: (val) =>
						val && `${inputFormat(val?.toFixed(2))} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`,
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
		<Card title={intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.view.title' })}>
			<Descriptions
				column={{ xs: 1, sm: 1, md: 2 }}
				bordered
				style={{ marginBottom: 18 }}
				title={intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.view.thong_tin_nguoi_nop' })}
			>
				<Descriptions.Item label={intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.ma_sv' })}>
					{record?.userCode ?? '--'}
				</Descriptions.Item>
				<Descriptions.Item label={intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.ho_ten' })}>
					{record?.userFullname ?? '--'}
				</Descriptions.Item>
				<Descriptions.Item label={intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.view.so_dien_thoai' })}>
					{record?.userPhone ?? '--'}
				</Descriptions.Item>
				<Descriptions.Item label={intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.view.email' })}>
					{record?.userEmail ?? '--'}
				</Descriptions.Item>
			</Descriptions>

			{record?.thongTinHoaDon?.length ? (
				<Collapse defaultActiveKey={0}>
					{record.thongTinHoaDon?.map((item, index) => (
						<Collapse.Panel
							// eslint-disable-next-line react/no-array-index-key
							key={index}
							header={
								<>
									{intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.view.hoa_don_so' })} {index + 1} (
									{item?.loaiXuatHoaDon}){' '}
									<Tag color={colorTrangThaiHoaDonDienTu[item?.trangThaiHoaDon as ETrangThaiHoaDonDienTu]}>
										{item?.trangThaiHoaDon ?? '--'}
									</Tag>
								</>
							}
						>
							<Descriptions size='small'>
								<Descriptions.Item
									label={intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.view.ngay_xuat_hd' })}
								>
									{item?.ngayDoiSoat ? dayjs(item.ngayDoiSoat, 'DD-MM-YYYY').format('DD/MM/YYYY') : '--'}
								</Descriptions.Item>
								<Descriptions.Item
									label={intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.view.so_hoa_don' })}
								>
									{item?.soHoaDon ?? '--'}
								</Descriptions.Item>
								{/* <Descriptions.Item label='Seri hóa đơn'>{item?.dataJson?.InvSeries ?? '--'}</Descriptions.Item> */}
								<Descriptions.Item
									label={intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.view.ma_giao_dich' })}
								>
									{item?.transactionID ? (
										<a
											href='#!'
											title={intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.xem_chi_tiet' })}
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
									<Descriptions.Item label={intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.view.thue' })}>
										<b>{item?.dataJson?.VATRate > 0 ? `${item?.dataJson?.VATRate} %` : 'KTC'}</b>
									</Descriptions.Item>
								) : null}
								<Descriptions.Item label={intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.view.tong_tien' })}>
									<b>
										{inputFormat(item?.tongTien ?? 0)} {intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
									</b>
								</Descriptions.Item>
								<Descriptions.Item
									label={intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.view.bang_chu' })}
									span={2}
								>
									<b>
										{numberToVietnameseWords(item?.tongTien ?? 0, true)}{' '}
										{intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.view.dong' })}
									</b>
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
				<Empty description={intl.formatMessage({ id: 'thongtinthu.hoadon.hoadondientu.view.khong_co_thong_tin' })} />
			)}

			<div className='form-footer'>
				<Button onClick={() => setVisibleForm(false)}>{intl.formatMessage({ id: 'global.button.dong' })}</Button>
			</div>
		</Card>
	);
};

export default ChiTietHoaDonDienTu;
