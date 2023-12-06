import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import { getTemplateImport } from '@/services/TaiChinh/Thu/ChiTietThu';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import { EMaTrangThaiThanhToan, EMauTrangThaiThanhToanTable, ETrangThaiThanhToan } from '@/services/TaiChinh/constant';
import { inputFormat } from '@/utils/utils';
import { DeleteOutlined, EditOutlined, ExportOutlined, ImportOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { Button, Dropdown, Menu, Modal, Popconfirm, Tag } from 'antd';
import fileDownload from 'js-file-download';
import { useState } from 'react';
import { useModel } from 'umi';
import Form from './components/Form';
import ThongTinThanhToan from './components/ThongTinThanhToan';
import SelectDotThu from '../DotThu/components/SelectDotThu';
// import ModalImportChiTietThu from './ModalImportChiTietThu';
// import ThongTinThanhToan from './ThongTinThanhToan';
// import ModalExportDoiSoat from './ModalExportDoiSoat';
// import ModalTraCuuDoiSoatNganHang from '@/pages/TaiChinh/Thu/ChiTietThu/components/ModalTraCuuDoiSoatNganHag';

const HoaDonThuPage = (props: { idDotThu?: string }) => {
	const { getModel, page, limit, handleEdit, deleteModel, setRecord } = useModel('thu.hoadon');
	const [visibleModal, setVisibleModal] = useState<boolean>(false);
	const [visibleImport, setVisibleImport] = useState(false);
	const [visibleExport, setVisibleExport] = useState(false);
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
				buttons={{ create: !dotThuCoDinh }}
				hideCard={!!dotThuCoDinh}
				dependencies={[page, limit, dotThuCoDinh]}
				modelName='thu.hoadon'
				title='Khoản thu'
				Form={Form}
				widthDrawer={1000}
				otherButtons={[
					<Dropdown
						key='import'
						overlay={
							<Menu>
								<Menu.Item
									key='1'
									onClick={() =>
										getTemplateImport().then((response) => {
											fileDownload(response.data, 'Biểu mẫu import Chi tiết thu.xlsx');
										})
									}
								>
									Tải biểu mẫu
								</Menu.Item>
								<Menu.Item key='2' onClick={() => setVisibleImport(true)}>
									Nhập dữ liệu
								</Menu.Item>
							</Menu>
						}
					>
						<Button icon={<ImportOutlined />}>Nhập dữ liệu</Button>
					</Dropdown>,
					<Button key='export' icon={<ExportOutlined />} onClick={() => setVisibleExport(true)}>
						Xuất đối soát
					</Button>,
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
		</>
	);
};

export default HoaDonThuPage;
