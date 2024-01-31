import TableBase from '@/components/Table';
import type { ChiTietChi } from '@/services/TaiChinh/Chi/ChiTietChi/typings';
import { ExportOutlined, ImportOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { Button, Dropdown, Menu, Modal, Space, Tooltip } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import Form from './components/Form';
import ThongTinThanhToan from './components/ThongTinThanhToan';
import columns from '@/pages/TaiChinh/Chi/ChiTietChi/components/columns';
import { getTemplateImport } from '@/services/TaiChinh/Thu/ChiTietThu';
import fileDownload from 'js-file-download';

const ChiTietChiPage = () => {
	const { setRecord, record, page, limit } = useModel('chi.chitietchi');
	const [visibleModal, setVisibleModal] = useState<boolean>(false);

	const handleDetail = (rec: ChiTietChi.Record) => {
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
						width: 80,
						fixed: 'right',
						render: (val, rec) => (
							<>
								<Tooltip title='Thông tin thanh toán'>
									<Button onClick={() => handleDetail(rec)} type='link'>
										<UnorderedListOutlined />
									</Button>
								</Tooltip>
								{/* {rec.danhSachGiaoDich.length === 0 ? (
            <>
                   <Tooltip title="Chỉnh sửa">
                <Button onClick={() => handleEdit(rec)} type="link"  >
                  <EditOutlined />
                </Button>
              </Tooltip>
            </>
          ) : null} */}
								{/* <Divider type="vertical" />
          <Tooltip title="Xóa">
            <Popconfirm
              onConfirm={() => deleteModel(rec._id, getModel)}
              title="Bạn có chắc chắn muốn khoản thu này?"
            >
               <Button danger type="link"  >
                <DeleteOutlined />
              </Button>
            </Popconfirm>
          </Tooltip> */}
							</>
						),
					},
				]}
				dependencies={[page, limit]}
				modelName='chi.chitietchi'
				title='Chi tiết chi'
				Form={Form}
				widthDrawer={800}
				otherButtons={[
					<>
						<Space key='1'>
							<>
								<Dropdown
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
											<Menu.Item key='2'>Nhập dữ liệu</Menu.Item>
										</Menu>
									}
								>
									<Button icon={<ImportOutlined />}>Nhập dữ liệu</Button>
								</Dropdown>
								<Button icon={<ExportOutlined />}>Xuất đối soát</Button>
							</>
						</Space>
						,
					</>,
				]}
			></TableBase>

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

export default ChiTietChiPage;
