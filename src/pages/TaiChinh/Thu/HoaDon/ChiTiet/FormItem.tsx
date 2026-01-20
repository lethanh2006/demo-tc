import ExpandText from '@/components/ExpandText';
import ButtonExtend from '@/components/Table/ButtonExtend';
import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import { EMaTrangThaiThanhToan, EMauTrangThaiThanhToanTable, ETrangThaiThanhToan } from '@/services/TaiChinh/constant';
import dayjs from '@/utils/dayjs';
import { inputFormat } from '@/utils/utils';
import { CloseOutlined, PlusOutlined } from '@ant-design/icons';
import { Col, Modal, Popconfirm, Row, Table, Tag } from 'antd';
import _ from 'lodash';
import { useEffect } from 'react';
import { useIntl, useModel } from 'umi';
import FormHoaDonChiTiet from './Form';

const FormItemHoaDonChiTiet = (props: {
	value?: HoaDon.IBillItem[];
	onChange?: (data: HoaDon.IBillItem[]) => void;
	isThanhToan?: boolean;
	getData?: () => void;
	xemRutGonChiTiet?: boolean;
}) => {
	const intl = useIntl();
	const { record: recHoaDon } = useModel('thu.hoadon');
	const {
		visibleForm,
		setVisibleForm,
		getAllModel,
		danhSach,
		deleteModel,
		postModel,
		selectedIds,
		setSelectedIds,
		loading,
	} = useModel('thu.hoadonchitiet');
	const { onChange, isThanhToan, getData: getBills, value = [], xemRutGonChiTiet = false } = props;
	const dataHienThi = (recHoaDon?.identityCode ? danhSach : value).filter(
		(i) => !xemRutGonChiTiet || i.status !== EMaTrangThaiThanhToan.DONG,
	);

	/** Get Bill Items and Auto select all  */
	const getBillItems = () =>
		recHoaDon?.identityCode &&
		getAllModel(undefined, undefined, { billIdentityCode: recHoaDon?.identityCode }).then((res) => {
			setSelectedIds(
				res
					.filter((item) =>
						[EMaTrangThaiThanhToan.CHUA_THANH_TOAN, EMaTrangThaiThanhToan.CHUA_THANH_TOAN_DU].includes(item.status),
					)
					.map((item) => item._id),
			);
		});

	const getData = () => {
		getBillItems();
		if (getBills) getBills();
	};

	useEffect(() => {
		getBillItems();
	}, [recHoaDon?.identityCode]);

	const onDelete = (index: number, rec: HoaDon.IBillItem) => {
		if (recHoaDon?._id) {
			deleteModel(rec._id, getData)
				.then()
				.catch((err) => console.log(err));
		} else {
			const data = [...value];
			data.splice(index, 1);
			if (onChange) onChange(data);
		}
	};

	const onAdd = (rec: HoaDon.IBillItem) => {
		const dataHoaDon = {
			...rec,
			billIdentityCode: recHoaDon?.identityCode,
			amountDue: rec.quantity * rec.unitAmount * rec.heSo,
			amountRemaining: rec.quantity * rec.unitAmount * rec.heSo,
			amountPaid: 0,
			amountRefund: 0,
			status: EMaTrangThaiThanhToan.CHUA_THANH_TOAN,
		};
		if (recHoaDon?.identityCode) {
			postModel(dataHoaDon, getData)
				.then()
				.catch((err) => console.log(err));
		} else {
			const data = [...value, dataHoaDon];
			if (onChange) {
				onChange(data);
			}
			setVisibleForm(false);
		}
	};

	const columns: IColumn<HoaDon.IBillItem & { index: number }>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.noidung' }),
			dataIndex: 'ten',
			width: 180,
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.loaikhoanthu' }),
			dataIndex: 'maKhoanThu',
			width: 120,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.dongia' }),
			dataIndex: 'unitAmount',
			width: 120,
			align: 'right',
			render: (val, rec) => `${inputFormat(val)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}${rec.unitLabel ? `/${rec.unitLabel}` : ''}`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.heso' }),
			dataIndex: 'heSo',
			width: 50,
			align: 'center',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.sl' }),
			dataIndex: 'quantity',
			width: 45,
			align: 'center',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.thanhtien' }),
			dataIndex: 'amountDue',
			width: 110,
			align: 'right',
			render: (val, rec) => (
				<span className={rec.status === EMaTrangThaiThanhToan.DONG ? 'text-line' : undefined}>
					{inputFormat(val)} {intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
				</span>
			),
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.uudai' }),
			dataIndex: 'amountDiscount',
			align: 'right',
			width: 110,
			render: (val, rec) => (
				<span className={rec.status === EMaTrangThaiThanhToan.DONG ? 'text-line' : undefined}>
					{inputFormat(val)} {intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
				</span>
			),
			hide: !isThanhToan,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.dathanhtoan' }),
			dataIndex: 'amountPaid',
			align: 'right',
			width: 110,
			render: (val, rec) => (
				<span className={rec.status === EMaTrangThaiThanhToan.DONG ? 'text-line' : undefined}>
					{inputFormat(val)} {intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}
				</span>
			),
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.dathanhtoan' }),
			dataIndex: 'status',
			align: 'center',
			width: 120,
			render: (val: EMaTrangThaiThanhToan) =>
				val && <Tag color={EMauTrangThaiThanhToanTable?.[val]}>{ETrangThaiThanhToan?.[val] ?? ''}</Tag>,
			// hide: !isThanhToan,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.ghichu' }),
			dataIndex: 'ghiChu',
			width: 120,
			render: (val, rec) => (
				<ExpandText>
					{rec.tamThu ? <div>{intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.tamthu' })}</div> : null}
					{val ?? null}
				</ExpandText>
			),
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.thoigiantao' }),
			dataIndex: 'createdAt',
			width: 120,
			render: (val) => dayjs(val).format('HH:mm DD/MM/YYYY'),
			hide: !isThanhToan,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.thaotac' }),
			width: 60,
			align: 'center',
			fixed: 'right',
			hide: !onChange,
			render: (val, rec) => (
				<Popconfirm
					title={intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.xacnhandong' })}
					onConfirm={() => onDelete(rec.index - 1, rec)}
					disabled={rec.status === EMaTrangThaiThanhToan.DONG}
					placement='topRight'
				>
					<ButtonExtend
						tooltip={intl.formatMessage({ id: 'global.button.dong' })}
						icon={<CloseOutlined />}
						danger
						type='link'
						disabled={rec.status === EMaTrangThaiThanhToan.DONG}
					/>
				</Popconfirm>
			),
		},
	];

	return (
		<Row gutter={[12, 0]}>
			{!!onChange ? (
				<Col span={24}>
					<ButtonExtend size='small' type='primary' icon={<PlusOutlined />} onClick={() => setVisibleForm(true)}>
						{intl.formatMessage({ id: 'global.button.themmoi' })}
					</ButtonExtend>
				</Col>
			) : null}

			<Col span={24}>
				<TableStaticData
					columns={columns}
					data={dataHienThi}
					addStt
					loading={loading}
					size='small'
					otherProps={{
						summary: (data: readonly HoaDon.IBillItem[]) => {
							const dataFiltered = data.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG);
							const sumDue = _.sumBy(dataFiltered, (item) => item.amountDue);
							const sumDiscount = _.sumBy(dataFiltered, (item) => item.amountDiscount);
							const sumPaid = _.sumBy(dataFiltered, (item) => item.amountPaid);
							return (
								<Table.Summary fixed>
									<Table.Summary.Row>
										<Table.Summary.Cell index={0} colSpan={isThanhToan ? 7 : 6} align='center'>
											<b>{intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.tongcong' })}</b>
										</Table.Summary.Cell>
										<Table.Summary.Cell index={1} align='right'>
											<b>{inputFormat(sumDue)} {intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}</b>
										</Table.Summary.Cell>
										{isThanhToan ? (
											<Table.Summary.Cell index={2} align='right'>
												<b>{inputFormat(sumDiscount)} {intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}</b>
											</Table.Summary.Cell>
										) : null}
										<Table.Summary.Cell index={3} align='right'>
											<b>{inputFormat(sumPaid)} {intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}</b>
										</Table.Summary.Cell>
										<Table.Summary.Cell index={4} colSpan={isThanhToan ? 3 : 4} />
									</Table.Summary.Row>
								</Table.Summary>
							);
						},
						rowKey: (rec: HoaDon.IBillItem) => rec._id,
						rowSelection: isThanhToan
							? {
									type: 'checkbox',
									selectedRowKeys: selectedIds ?? [],
									preserveSelectedRowKeys: true,
									onChange: (selectedRowKeys: any[]) => setSelectedIds(selectedRowKeys),
									getCheckboxProps: (rec: HoaDon.IBillItem) => ({
										disabled: ![
											EMaTrangThaiThanhToan.CHUA_THANH_TOAN,
											EMaTrangThaiThanhToan.CHUA_THANH_TOAN_DU,
										].includes(rec.status),
									}),
									columnWidth: 40,
								}
							: undefined,
						pagination: false,
						scroll: { y: 400 },
					}}
				/>
			</Col>

			<Modal
				open={visibleForm}
				onCancel={() => setVisibleForm(false)}
				footer={null}
				title={intl.formatMessage({ id: 'global.button.themmoi' })}
				width={600}
				maskClosable={false}
			>
				<FormHoaDonChiTiet onOk={onAdd} />
			</Modal>
		</Row>
	);
};

export default FormItemHoaDonChiTiet;
