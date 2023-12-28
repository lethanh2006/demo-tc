import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import { EMaTrangThaiThanhToan, EMauTrangThaiThanhToanTable, ETrangThaiThanhToan } from '@/services/TaiChinh/constant';
import { inputFormat } from '@/utils/utils';
import {
	BankOutlined,
	DeleteOutlined,
	EditOutlined,
	ExportOutlined,
	RetweetOutlined,
	UnorderedListOutlined,
} from '@ant-design/icons';
import { Button, Dropdown, Menu, Modal, Popconfirm, Tag } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import SelectDotThu from '../DotThu/components/SelectDotThu';
import ThongTinThanhToan from './ThanhToan/ThongTinThanhToan';
import Form from './components/Form';
import ModalExportDoiSoat from './components/ModalExportDoiSoat';
import ModalTraCuuDoiSoatNganHang from './components/ModalTraCuuDoiSoatNganHag';

const HoaDonThuPage = (props: { idDotThu?: string }) => {
	const { getModel, page, limit, handleEdit, deleteModel, record, setRecord } = useModel('thu.hoadon');
	const { record: recDotThu, setRecord: setRecDotThu, danhSach: danhSachDotThu } = useModel('thu.dotthu');
	console.log('🚀 ~ file: index.tsx:28 ~ HoaDonThuPage ~ recDotThu:', recDotThu);
	const [visibleModal, setVisibleModal] = useState<boolean>(false);
	const [visibleExport, setVisibleExport] = useState(false);
	const [visibleTraCuu, setVisibleTraCuu] = useState(false);
	const { idDotThu: dotThuCoDinh } = props;

	const getData = () =>
		getModel({ idDotThu: recDotThu?._id ?? dotThuCoDinh }).then((res) => {
			// Sau khi thanh toán => Get lại danh sách và set lại record hóa đơn hiện tại
			if (record?._id) setRecord(res.find((item) => item._id === record._id));
		});

	const handleDetail = (rec: HoaDon.IRecord) => {
		setRecord(rec);
		setVisibleModal(true);
	};

	const columns: IColumn<HoaDon.IRecord>[] = [
		{
			title: 'Mã TT',
			dataIndex: 'identityCode',
			align: 'center',
			filterType: 'string',
			width: 120,
		},
		{
			title: 'Mã sinh viên',
			width: 120,
			dataIndex: 'userCode',
			align: 'center',
			filterType: 'string',
		},
		{
			title: 'Họ tên',
			width: 180,
			dataIndex: 'userFullname',
			filterType: 'string',
		},
		{
			title: 'Đợt thu',
			dataIndex: 'idDotThu',
			width: 180,
			render: (val, rec) => rec.dotThu?.tenDot,
			hide: !!dotThuCoDinh,
			filterType: 'customselect',
			filterCustomSelect: <SelectDotThu multiple hasCreate={false} />,
		},
		{
			title: 'Loại khoản thu',
			width: 250,
			render: (val, rec) => (
				<ExpandText>
					{rec?.billItems?.map((item) => (
						<div key={item._id}>- {item.ten ?? item?.tenKhoanThu}</div>
					))}
				</ExpandText>
			),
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
			title: 'Thao tác',
			align: 'center',
			width: 120,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend
						tooltip='Thông tin thanh toán'
						onClick={() => handleDetail(rec)}
						type='link'
						className='text-success'
						icon={<UnorderedListOutlined />}
					/>
					<ButtonExtend tooltip='Chỉnh sửa' onClick={() => handleEdit(rec)} type='link' icon={<EditOutlined />} />
					<Popconfirm onConfirm={() => deleteModel(rec._id, getData)} title='Bạn có chắc chắn muốn khoản thu này?'>
						<ButtonExtend tooltip='Xóa' danger type='link' icon={<DeleteOutlined />} />
					</Popconfirm>
				</>
			),
		},
	];

	return (
		<>
			<TableBase
				columns={columns}
				getData={getData}
				params={{ idDotThu: recDotThu?._id ?? dotThuCoDinh }}
				buttons={{ create: !dotThuCoDinh, import: true }}
				hideCard={!!dotThuCoDinh}
				dependencies={[page, limit, dotThuCoDinh, recDotThu?._id]}
				modelName='thu.hoadon'
				title='Khoản thu'
				Form={Form}
				widthDrawer={1000}
				otherButtons={[
					<Dropdown
						key='import'
						overlay={
							<Menu>
								<Menu.Item key='1' icon={<ExportOutlined />} onClick={() => setVisibleExport(true)}>
									Xuất đối soát
								</Menu.Item>
								<Menu.Item key='2' icon={<BankOutlined />} onClick={() => setVisibleTraCuu(true)}>
									Đối soát với ngân hàng
								</Menu.Item>
							</Menu>
						}
					>
						<Button icon={<RetweetOutlined />}>Đối soát</Button>
					</Dropdown>,
				]}
			>
				{!dotThuCoDinh ? (
					<div style={{ marginBottom: 12 }}>
						<SelectDotThu
							hasCreate={false}
							value={recDotThu?._id}
							onChange={(val: any) => {
								setRecDotThu(danhSachDotThu.find((item) => item._id === val));
							}}
							style={{ width: 250 }}
							allowClear
							isSetRecord
						/>
					</div>
				) : null}
			</TableBase>

			<Modal
				visible={visibleModal}
				onCancel={() => setVisibleModal(false)}
				footer={null}
				bodyStyle={{ padding: 0 }}
				width={1000}
			>
				<ThongTinThanhToan setVisible={setVisibleModal} getData={getData} />
			</Modal>

			<ModalExportDoiSoat visible={visibleExport} setVisible={setVisibleExport} />

			<ModalTraCuuDoiSoatNganHang visible={visibleTraCuu} setVisible={setVisibleTraCuu} />
		</>
	);
};

export default HoaDonThuPage;
