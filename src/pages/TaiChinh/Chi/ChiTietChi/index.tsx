import TableBase from '@/components/Table';
import columns from '@/pages/TaiChinh/Chi/ChiTietChi/components/columns';
import type { ChiTietChi } from '@/services/TaiChinh/Chi/ChiTietChi/typings';
import { getTemplateImport } from '@/services/TaiChinh/Thu/ChiTietThu';
import { ExportOutlined, ImportOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { Button, Dropdown, Menu, Modal, Space, Tooltip } from 'antd';
import fileDownload from 'js-file-download';
import { useState } from 'react';
import { useIntl, useModel } from 'umi';
import Form from './components/Form';
import ThongTinThanhToan from './components/ThongTinThanhToan';

const ChiTietChiPage = () => {
	const intl = useIntl();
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
					...columns(intl),
					{
						title: intl.formatMessage({ id: 'thongtinchi.chitietchi.thaotac' }),
						align: 'center',
						width: 80,
						fixed: 'right',
						render: (val, rec) => (
							<>
								<Tooltip title={intl.formatMessage({ id: 'thongtinchi.chitietchi.thongtinthanhtoan' })}>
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
				title={intl.formatMessage({ id: 'thongtinchi.chitietchi.title' })}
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
														fileDownload(
															response.data,
															intl.formatMessage({ id: 'thongtinchi.chitietchi.bieumauimportfilename' }),
														);
													})
												}
											>
												{intl.formatMessage({ id: 'thongtinchi.chitietchi.taibieumau' })}
											</Menu.Item>
											<Menu.Item key='2'>{intl.formatMessage({ id: 'global.button.nhapdulieu' })}</Menu.Item>
										</Menu>
									}
								>
									<Button icon={<ImportOutlined />}>{intl.formatMessage({ id: 'global.button.nhapdulieu' })}</Button>
								</Dropdown>
								<Button icon={<ExportOutlined />}>
									{intl.formatMessage({ id: 'thongtinchi.chitietchi.xuatdoisoat' })}
								</Button>
							</>
						</Space>
						,
					</>,
				]}
			></TableBase>

			<Modal
				open={visibleModal}
				onCancel={() => setVisibleModal(false)}
				footer={null}
				style={{ padding: 0 }}
				width={1000}
				destroyOnClose
			>
				{record?._id ? <ThongTinThanhToan setVisible={setVisibleModal} /> : null}
			</Modal>
		</>
	);
};

export default ChiTietChiPage;
