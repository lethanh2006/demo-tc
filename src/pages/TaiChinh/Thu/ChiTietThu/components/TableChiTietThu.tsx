import TableBase from '@/components/Table';
import { getTemplateImport } from '@/services/TaiChinh/Thu/ChiTietThu';
import type { ChiTietThu } from '@/services/TaiChinh/Thu/ChiTietThu/typings';
import {BankOutlined, ExportOutlined, ImportOutlined, UnorderedListOutlined} from '@ant-design/icons';
import { Button, Dropdown, Menu, Modal, Tooltip, Space, Select } from 'antd';
import fileDownload from 'js-file-download';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import Form from './Form';
import ModalImportChiTietThu from './ModalImportChiTietThu';
import ThongTinThanhToan from './ThongTinThanhToan';
import columns from './columns';
import ModalExportDoiSoat from './ModalExportDoiSoat';
import ModalTraCuuDoiSoatNganHang from "@/pages/TaiChinh/Thu/ChiTietThu/components/ModalTraCuuDoiSoatNganHag";
// import { create } from 'lodash';

const TableChiTietThu = (props: { dotThu?: string; phanTach?: boolean }) => {
	const { setRecord, getModel, record, page, limit, condition } = useModel('chitietthu');
	const [visibleModal, setVisibleModal] = useState<boolean>(false);
	const [visibleImport, setVisibleImport] = useState(false);
	const [visibleExport, setVisibleExport] = useState(false);
	const [visibleTraCuu, setVisibleTraCuu] = useState(false);
	const { dotThu: dotThuCoDinh, phanTach }: any = props;

	// const handleEdit = (rec: ChiTietThu.Record) => {
	//   setRecord(rec);
	//   setVisibleForm(true);
	//   setEdit(true);
	// };
	// const data:string= phanTach ? 'tach-hoa-don/page' : 'page'

	const { getAllModel, record: recordDotThu, setRecord: setRecordDotThu, danhSach }: any = useModel('dotthu');

	const getData = () => getModel({ dotThu: dotThuCoDinh || recordDotThu?._id });

	const handleDetail = (rec: ChiTietThu.Record) => {
		setRecord(rec);
		setVisibleModal(true);
	};

	useEffect(() => {
		if (props.phanTach) getAllModel(true);
		else if (!dotThuCoDinh) setRecordDotThu();
	}, [props.phanTach]);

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
              onConfirm={() => deleteModel(rec._id, getData)}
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
				getData={getData}
				buttons={{ create: !dotThuCoDinh && !phanTach }}
				dependencies={[page, limit, condition, phanTach, recordDotThu?._id, dotThuCoDinh]}
				modelName='chitietthu'
				Form={Form}
				widthDrawer={800}
				hideCard
				otherProps={{ size: !!dotThuCoDinh ? 'small' : undefined }}
				otherButtons={[
					<Space key='1'>
						{!dotThuCoDinh && !phanTach ? (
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
											<Menu.Item key='2' onClick={() => setVisibleImport(true)}>
												Nhập dữ liệu
											</Menu.Item>
										</Menu>
									}
								>
									<Button icon={<ImportOutlined />}>Nhập dữ liệu</Button>
								</Dropdown>
								<Button icon={<ExportOutlined />} onClick={() => setVisibleExport(true)}>
									Xuất đối soát
								</Button>
                <Button icon={<BankOutlined />} onClick={() => setVisibleTraCuu(true)}>
                  Đối soát với ngân hàng
                </Button>
							</>
						) : (
							<Select
								value={recordDotThu?._id}
								onChange={(val) => setRecordDotThu(danhSach.find((item: any) => item._id === val))}
								style={{ width: 300 }}
								options={danhSach.map((item: any) => ({ value: item._id, label: item.tenDot }))}
							/>
						)}
					</Space>,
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

			{!dotThuCoDinh ? (
				<ModalImportChiTietThu visible={visibleImport} setVisible={setVisibleImport} dotThu={dotThuCoDinh} />
			) : null}

			<ModalExportDoiSoat visible={visibleExport} setVisible={setVisibleExport} />
			<ModalTraCuuDoiSoatNganHang visible={visibleTraCuu} setVisible={setVisibleTraCuu} />

		</>
	);
};

export default TableChiTietThu;
