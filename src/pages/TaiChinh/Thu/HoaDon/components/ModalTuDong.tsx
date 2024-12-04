import ButtonExtend from '@/components/Table/ButtonExtend';
import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import { EMaTrangThaiThanhToan, EMauTrangThaiThanhToanTable, ETrangThaiThanhToan } from '@/services/TaiChinh/constant';
import { inputFormat } from '@/utils/utils';
import { CheckOutlined } from '@ant-design/icons';
import { Button, Modal, Popconfirm, Space, Tag } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const ModalTuDongThanhToan = (props: {
	visible: boolean;
	setVisible: (val: boolean) => void;
	getData?: () => void;
}) => {
	const { record: recDot } = useModel('thu.dotthu');
	const { selectedIds, setSelectedIds, getAllModel, loading } = useModel('thu.hoadon');
	const { formSubmiting, thanhToanTuDongModel } = useModel('thu.giaodich');
	const [danhSach, setDanhSach] = useState<HoaDon.IRecord[]>([]);
	const { visible, setVisible, getData } = props;

	const getDataInternal = () =>
		recDot?._id &&
		visible &&
		getAllModel(
			undefined,
			undefined,
			{ idDotThu: recDot._id },
			undefined,
			`unfinished/many/dot-thu/${recDot?._id}`,
			false,
		).then((res) => setDanhSach(res));

	useEffect(() => {
		getDataInternal();
	}, [recDot?._id, visible]);

	const onCancel = () => {
		setSelectedIds([]);
		setVisible(false);
	};

	// const handleThongBao = () => {};

	const handleThanhToan = () => {
		if (selectedIds?.length)
			thanhToanTuDongModel({ billIdentityCode: selectedIds })
				.then(() => {
					if (getData) getData();
					onCancel();
				})
				.catch((er) => console.log(er));
	};

	// const handleThanhToanAll = () => {};

	const columns: IColumn<HoaDon.IRecord>[] = [
		{
			title: 'Mã SV',
			width: 120,
			dataIndex: 'userCode',
			align: 'center',
			filterType: 'string',
		},
		{
			title: 'Họ tên',
			width: 160,
			dataIndex: 'userFullname',
			filterType: 'string',
		},
		{
			title: 'Trạng thái',
			dataIndex: 'status',
			align: 'center',
			width: 150,
			render: (val: EMaTrangThaiThanhToan) =>
				val && <Tag color={EMauTrangThaiThanhToanTable?.[val]}>{ETrangThaiThanhToan?.[val] ?? ''}</Tag>,
			filterType: 'select',
			filterData: Object.values(EMaTrangThaiThanhToan).map((item) => ({
				label: ETrangThaiThanhToan[item],
				value: item,
			})),
		},
		{
			title: 'Số tiền phải thu',
			width: 120,
			align: 'right',
			render: (val, rec) => {
				const totalAmountDue = rec?.billItems
					?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
					?.reduce((acc, item) => acc + ((item.amountDue ?? 0) - (item.amountDiscount ?? 0)), 0);
				return `${inputFormat(totalAmountDue ?? 0)} VND`;
			},
		},
		{
			title: 'Số tiền đã thu',
			width: 120,
			align: 'right',
			render: (val, rec) => {
				const totalAmountDue = rec?.billItems
					?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
					?.reduce((acc, item) => acc + (item.amountPaid || 0), 0);
				return `${inputFormat(totalAmountDue ?? 0)} VND`;
			},
		},
		{
			title: 'Số dư ví',
			dataIndex: 'wallet',
			width: 120,
			align: 'right',
			render: (val, rec) => {
				const remain =
					rec?.billItems
						?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
						?.reduce(
							(acc, item) => acc + ((item.amountDue ?? 0) - (item.amountDiscount ?? 0) - (item.amountPaid ?? 0)),
							0,
						) ?? 0;
				return val && <span className={val >= remain ? 'text-success' : undefined}>{inputFormat(val)} VND</span>;
			},
		},
		{
			title: 'Lớp',
			width: 120,
			dataIndex: 'userLopHanhChinh',
			filterType: 'string',
		},
	];

	return (
		<Modal visible={visible} onCancel={onCancel} title='Thanh toán công nợ' width={1000} footer={null}>
			<div style={{ marginBottom: 8 }}>Danh sách phiếu thu kèm số dư ví khả dụng của sinh viên</div>
			<div style={{ marginBottom: 12 }}>
				Đợt thu: <span className='fw500'>{recDot?.tenDot ?? '--'}</span>
			</div>

			<TableStaticData
				columns={columns}
				data={danhSach}
				addStt
				size='small'
				hasTotal
				loading={loading}
				otherProps={{
					rowKey: (rec: HoaDon.IRecord) => rec.identityCode,
					rowSelection: {
						type: 'checkbox',
						selectedRowKeys: selectedIds ?? [],
						onChange: (selectedRowKeys: string[]) => setSelectedIds(selectedRowKeys),
						columnWidth: 40,
					},
				}}
			>
				<Space wrap>
					{/* <Popconfirm title='Gửi thông báo nhắc thanh toán cho sinh viên?' onConfirm={handleThongBao}>
						<ButtonExtend disabled={!danhSach?.length} loading={formSubmiting} icon={<BellOutlined />}>
							Thông báo
						</ButtonExtend>
					</Popconfirm> */}
					<Popconfirm
						title={`Xác nhận thanh toán cho ${selectedIds?.length ?? 0} sinh viên?`}
						onConfirm={handleThanhToan}
					>
						<ButtonExtend
							loading={formSubmiting}
							icon={<CheckOutlined />}
							className='btn-success'
							disabled={!selectedIds?.length}
						>
							Thanh toán ({selectedIds?.length ?? 0})
						</ButtonExtend>
					</Popconfirm>
					{/* <Popconfirm
						title={`Xác nhận thanh toán cho toàn bộ ${selectedIds?.length ?? 0} sinh viên?`}
						onConfirm={handleThanhToanAll}
					>
						<ButtonExtend loading={formSubmiting} icon={<IssuesCloseOutlined />} className='btn-success' type='primary'>
							Thanh toán tất cả
						</ButtonExtend>
					</Popconfirm> */}
				</Space>
			</TableStaticData>

			<div className='form-footer'>
				<Button onClick={onCancel}>Hủy</Button>
			</div>
		</Modal>
	);
};

export default ModalTuDongThanhToan;
