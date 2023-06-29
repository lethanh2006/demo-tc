import TableBase from '@/components/Table';
import { getTemplateImport } from '@/services/TaiChinh/Thu/ChiTietThu/chitietthu';
import type { ChiTietThu } from '@/services/TaiChinh/Thu/ChiTietThu/typings';
import { ExportOutlined, ImportOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { Button, Dropdown, Menu, Modal, Tooltip, Space } from 'antd';
import fileDownload from 'js-file-download';
import { useState } from 'react';
import { useModel } from 'umi';
import Form from './Form';
import ModalImportChiTietThu from './ModalImportChiTietThu';
import ThongTinThanhToan from './ThongTinThanhToan';
import columns from './columns';
// import { create } from 'lodash';

const TableChiTietThu = (props: { dotThu?: string; phanTach?: boolean }) => {
  const { setRecord, getModel, record, page, limit, condition } = useModel('chitietthu');
  const [visibleModal, setVisibleModal] = useState<boolean>(false);
  const [visibleImport, setVisibleImport] = useState(false);
  const { dotThu: dotThuCoDinh, phanTach } = props;

  // const handleEdit = (rec: ChiTietThu.Record) => {
  //   setRecord(rec);
  //   setVisibleForm(true);
  //   setEdit(true);
  // };
  // const data:string= phanTach ? 'tach-hoa-don/page' : 'page'

  const getData = () => getModel({ dotThuId: dotThuCoDinh });

  const handleDetail = (rec: ChiTietThu.Record) => {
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
                <Tooltip title="Thông tin thanh toán">
                  <Button onClick={() => handleDetail(rec)} type="link">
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
        dependencies={[page, limit, condition, phanTach]}
        modelName="chitietthu"
        Form={Form}
        widthDrawer={800}
        hideCard
        otherProps={{ size: !!dotThuCoDinh ? 'small' : undefined }}
        otherButtons={[
          <Space key="1">
            {!dotThuCoDinh && !phanTach ? (
              <>
                <Dropdown
                  overlay={
                    <Menu>
                      <Menu.Item
                        key="1"
                        onClick={() =>
                          getTemplateImport().then((response) => {
                            fileDownload(response.data, 'Biểu mẫu import Chi tiết thu.xlsx');
                          })
                        }
                      >
                        Tải biểu mẫu
                      </Menu.Item>
                      <Menu.Item key="2" onClick={() => setVisibleImport(true)}>
                        Nhập dữ liệu
                      </Menu.Item>
                    </Menu>
                  }
                >
                  <Button icon={<ImportOutlined />}>Nhập dữ liệu</Button>
                </Dropdown>
                <Button icon={<ExportOutlined />}>Xuất dữ liệu</Button>
              </>
            ) : null}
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
        <ModalImportChiTietThu
          visible={visibleImport}
          setVisible={setVisibleImport}
          dotThu={dotThuCoDinh}
        />
      ) : null}
    </>
  );
};

export default TableChiTietThu;
