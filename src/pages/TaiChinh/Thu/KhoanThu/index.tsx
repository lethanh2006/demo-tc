import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import { exportTemplateImportKhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/khoanthu';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import { EDinhKy, ELoaiXuatHoaDon, EMaLoaiTinhThueKhoanThu } from '@/services/TaiChinh/constant';
import { DeleteOutlined, EditOutlined, ImportOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { Button, Dropdown, Menu, Modal, Popconfirm, Tooltip } from 'antd';
import fileDownload from 'js-file-download';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import MucThuPage from '../MucThu';
import SelectNguonThu from '../TaiChinhNguonThu/components/SelectnguonThu';
import Form from './components/Form';
import ModalImportKhoanThu from './components/ModalImportKhoanThu';

const KhoanThuPage = () => {
	const { setRecord, getModel, record, page, limit, deleteModel, handleEdit } = useModel('khoanthu');
	const { getAllModel } = useModel('nguonthu');
	const [visibleModal, setVisibleModal] = useState<boolean>(false);
	const [visibleImport, setVisibleImport] = useState(false);

	useEffect(() => {
		getAllModel(false, undefined, { kichHoat: true });
	}, []);

	const columns: IColumn<KhoanThu.Record>[] = [
		{
			title: 'Mã',
			dataIndex: 'code',
			align: 'center',
			width: 120,
			filterType: 'string',
		},
		{
			title: 'Tên loại khoản thu',
			dataIndex: 'name',
			width: 200,
			filterType: 'string',
		},
		{
			title: 'Nguồn thu',
			dataIndex: 'nguonThu',
			width: 200,
			render: (val, rec) => rec.nguonThuChiTiet?.[0]?.name,
			filterType: 'customselect',
			filterCustomSelect: <SelectNguonThu hasCreate={false} multiple />,
		},
		{
			title: 'Loại dịch vụ',
			dataIndex: 'loaiTinhThue',
			width: 120,
			align: 'center',
			filterType: 'select',
			filterData: Object.values(EMaLoaiTinhThueKhoanThu),
			render: (val, rec) => `${val} ${val === EMaLoaiTinhThueKhoanThu.TINH_THUE ? `(${rec.mucThue}%)` : ''}`,
		},
		{
			title: 'Xuất hóa đơn',
			dataIndex: 'xuatHoaDon',
			width: 120,
			align: 'center',
			filterType: 'select',
			filterData: Object.values(ELoaiXuatHoaDon),
		},
		{
			title: 'Định kỳ',
			dataIndex: 'dinhKy',
			width: 150,
			align: 'center',
			filterType: 'select',
			filterData: Object.values(EDinhKy),
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 120,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<Tooltip title='Thêm mức thu'>
						<Button
							onClick={() => {
								setRecord(rec);
								setVisibleModal(true);
							}}
							type='link'
							icon={<PlusCircleOutlined />}
						/>
					</Tooltip>
					<Tooltip title='Chỉnh sửa'>
						<Button onClick={() => handleEdit(rec)} type='link' icon={<EditOutlined />} />
					</Tooltip>
					<Tooltip title='Xóa'>
						<Popconfirm onConfirm={() => deleteModel(rec._id, getModel)} title='Bạn có chắc chắn muốn khoản thu này?'>
							<Button type='link' danger icon={<DeleteOutlined />} />
						</Popconfirm>
					</Tooltip>
				</>
			),
		},
	];
useEffect(()=>{
  return(()=>{
   setRecord(undefined)
  })
},[])
	return (
		<>
			<TableBase
				columns={columns}
				dependencies={[page, limit]}
				modelName='khoanthu'
				title='Loại khoản thu'
				Form={Form}
				widthDrawer={600}
				otherButtons={[
					<Dropdown
						key={'IMPORT'}
						overlay={
							<Menu>
								<Menu.Item
									key='1'
									onClick={() =>
										exportTemplateImportKhoanThu().then((response) => {
											fileDownload(response.data, 'Biểu mẫu import Loại khoản thu.xlsx');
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
				]}
			/>

			<Modal
				visible={visibleModal}
				onCancel={() => setVisibleModal(false)}
				footer={null}
				bodyStyle={{ padding: 0 }}
				width={1000}
			>
				{record?._id ? <MucThuPage khoanThu={record._id} /> : null}
			</Modal>
			<ModalImportKhoanThu visible={visibleImport} setVisible={setVisibleImport} />
		</>
	);
};

export default KhoanThuPage;
