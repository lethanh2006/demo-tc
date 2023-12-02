import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { getTemplateImport } from '@/services/TaiChinh/Thu/ChiTietThu';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import { DeleteOutlined, EditOutlined, ExportOutlined, ImportOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { Button, Dropdown, Menu, Modal, Popconfirm } from 'antd';
import fileDownload from 'js-file-download';
import { useState } from 'react';
import { useModel } from 'umi';
import Form from './components/Form';
import ThongTinThanhToan from './components/ThongTinThanhToan';
import columns from './components/columns';
// import ModalImportChiTietThu from './ModalImportChiTietThu';
// import ThongTinThanhToan from './ThongTinThanhToan';
// import ModalExportDoiSoat from './ModalExportDoiSoat';
// import ModalTraCuuDoiSoatNganHang from '@/pages/TaiChinh/Thu/ChiTietThu/components/ModalTraCuuDoiSoatNganHag';

const HoaDonThuPage = (props: { idDotThu?: string }) => {
	const { getModel, page, limit, handleEdit, deleteModel, setRecord, record } = useModel('thu.hoadon');
	const [visibleModal, setVisibleModal] = useState<boolean>(false);
	const [visibleImport, setVisibleImport] = useState(false);
	const [visibleExport, setVisibleExport] = useState(false);
	const [visibleTraCuu, setVisibleTraCuu] = useState(false);
	const { idDotThu: dotThuCoDinh } = props;

	const getData = () => getModel({ idDotThu: dotThuCoDinh });

	const handleDetail = (rec: HoaDon.IRecord) => {
		setRecord(rec);
		setVisibleModal(true);
	};

	return (
		<>
			<TableBase
				columns={[
					...columns,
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
								<Popconfirm
									onConfirm={() => deleteModel(rec._id, getData)}
									title='Bạn có chắc chắn muốn khoản thu này?'
								>
									<ButtonExtend tooltip='Xóa' danger type='link' icon={<DeleteOutlined />} />
								</Popconfirm>
							</>
						),
					},
				]}
				getData={getData}
				buttons={{ create: !dotThuCoDinh }}
				dependencies={[page, limit, dotThuCoDinh]}
				modelName='thu.hoadon'
				title='Khoản thu'
				Form={Form}
				widthDrawer={800}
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
				destroyOnClose
			>
				{record?._id ? <ThongTinThanhToan setVisible={setVisibleModal} /> : null}
			</Modal>
		</>
	);
};

export default HoaDonThuPage;
