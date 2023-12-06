import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import { EMaTrangThaiThanhToan, EMauTrangThaiThanhToanTable, ETrangThaiThanhToan } from '@/services/TaiChinh/constant';
import { inputFormat } from '@/utils/utils';
import { BankOutlined, DeleteOutlined, EditOutlined, ExportOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { Button, Dropdown, Menu, Modal, Popconfirm, Tag } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import SelectDotThu from '../DotThu/components/SelectDotThu';
import Form from './components/Form';
import ModalExportDoiSoat from './components/ModalExportDoiSoat';
import ModalTraCuuDoiSoatNganHang from './components/ModalTraCuuDoiSoatNganHag';
import ThongTinThanhToan from './components/ThongTinThanhToan';

const HoaDonThuPage = (props: { idDotThu?: string }) => {
	const { getModel, page, limit, handleEdit, deleteModel, setRecord } = useModel('thu.hoadon');
	const [visibleModal, setVisibleModal] = useState<boolean>(false);
	const [visibleExport, setVisibleExport] = useState(false);
	const [visibleTraCuu, setVisibleTraCuu] = useState(false);
	const { idDotThu: dotThuCoDinh } = props;

	const getData = () => getModel({ idDotThu: dotThuCoDinh });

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
			title: 'Khoản thu',
			width: 300,
			render: (val, rec) => (
				<ExpandText>
					{rec?.billItems?.map((item) => (
						<div key={item._id}>- {item?.tenKhoanThu}</div>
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
			width: 150,
			align: 'right',
			render: (val, rec) => {
				const totalAmountDue = rec?.billItems
					?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
					?.reduce((acc, item) => acc + (item.amountDue || 0), 0);
				return `${inputFormat(totalAmountDue ?? 0)} VND`;
			},
		},
		{
			title: 'Số tiền đã thu',
			width: 150,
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
				buttons={{ create: !dotThuCoDinh, import: true, export: true }}
				hideCard={!!dotThuCoDinh}
				dependencies={[page, limit, dotThuCoDinh]}
				modelName='thu.hoadon'
				title='Khoản thu'
				Form={Form}
				widthDrawer={1000}
				otherButtons={[
					<>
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
							<Button>Đối soát</Button>
						</Dropdown>
						{/* <Button key='export' icon={<ExportOutlined />} onClick={() => setVisibleExport(true)}>
							Xuất đối soát
						</Button>
						<Button icon={<BankOutlined />} onClick={() => setVisibleTraCuu(true)}>
							Đối soát với ngân hàng
						</Button> */}
					</>,
				]}
			/>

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
