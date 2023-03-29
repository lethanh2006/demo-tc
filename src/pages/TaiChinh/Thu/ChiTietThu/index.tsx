import TableBase from '@/components/Table';
import {
  EMaTrangThaiThanhToan,
  EMauTrangThaiThanhToan,
  ETrangThaiThanhToan,
} from '@/services/TaiChinh/constant';
import {
  getTemplateImport,
  postTachHoaDonThu,
} from '@/services/TaiChinh/Thu/ChiTietThu/chitietthu';
import type { ChiTietThu } from '@/services/TaiChinh/Thu/ChiTietThu/typings';
import type { IColumn } from '@/utils/interfaces';
import { inputFormat } from '@/utils/utils';
import { ImportOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { Button, Dropdown, Menu, message, Modal, Popconfirm, Tag, Tooltip } from 'antd';
import fileDownload from 'js-file-download';
import { useState } from 'react';
import { useModel } from 'umi';
import Form from './components/Form';
import ModalImportChiTietThu from './components/ModalImportChiTietThu';
import ThongTinThanhToan from './components/ThongTinThanhToan';

const ChiTietThuPage = () => {
  const { setRecord, getModel, record, page, limit, condition } = useModel('chitietthu');
  const [visibleModal, setVisibleModal] = useState<boolean>(false);
  const [visibleImport, setVisibleImport] = useState(false);

  // const handleEdit = (rec: ChiTietThu.Record) => {
  //   setRecord(rec);
  //   setVisibleForm(true);
  //   setEdit(true);
  // };

  const handleDetail = (rec: ChiTietThu.Record) => {
    setRecord(rec);
    setVisibleModal(true);
  };

  const onPhanTach = () => {
    postTachHoaDonThu()
      .then(() => {
        message.success('Phân tách thành công');
      })
      .catch((er) => console.log(er));
  };

  const columns: IColumn<ChiTietThu.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 60,
    },
    {
      title: 'Mã thanh toán',
      dataIndex: 'ma',
      align: 'center',
      width: 100,
    },
    {
      title: 'Họ và tên',
      dataIndex: ['khachHang', 'hoTen'],
      align: 'center',
      width: 150,
      search: 'search',
    },
    {
      title: 'Đợt thu',
      dataIndex: ['dotThu', 'tenDot'],
      align: 'center',
      width: 150,
      search: 'search',
    },
    {
      title: 'Khoản thu',
      dataIndex: ['nguonThu', 'name'],
      align: 'center',
      width: 150,
      search: 'search',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      align: 'center',
      width: 140,
      notRegex: true,
      render: (val) => (
        <Tag color={EMauTrangThaiThanhToan?.[val]}>{ETrangThaiThanhToan?.[val] ?? ''}</Tag>
      ),
      search: 'filterString',
      dataFilter: Object.values(EMaTrangThaiThanhToan).map((ma) => ({
        key: ma,
        value: ma,
        text: ETrangThaiThanhToan?.[ma],
      })),
    },
    {
      title: 'Số tiền phải thu',
      dataIndex: 'soTienPhaiTra',
      align: 'center',
      width: 120,
      render: (val) => inputFormat(val ?? 0),
    },
    {
      title: 'Số tiền đã thu',
      dataIndex: 'soTienDaTra',
      align: 'center',
      width: 120,
      render: (val) => inputFormat(val ?? 0),
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 80,
      fixed: 'right',
      render: (val, rec) => (
        <>
          <Tooltip title="Thông tin thanh toán">
            <Button onClick={() => handleDetail(rec)} type="primary" shape="circle">
              <UnorderedListOutlined />
            </Button>
          </Tooltip>
          {/* {rec.danhSachGiaoDich.length === 0 ? (
            <>
              <Divider type="vertical" />
              <Tooltip title="Chỉnh sửa">
                <Button onClick={() => handleEdit(rec)} type="default" shape="circle">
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
              <Button danger shape="circle">
                <DeleteOutlined />
              </Button>
            </Popconfirm>
          </Tooltip> */}
        </>
      ),
    },
  ];

  return (
    <>
      <TableBase
        columns={columns}
        getData={getModel}
        hascreate
        dependencies={[page, limit, condition]}
        modelName="chitietthu"
        title="Chi tiết thu"
        Form={Form}
        formType="Modal"
        widthDrawer={800}
      >
        <div style={{ display: 'inline-flex', gap: 8, flexWrap: 'wrap' }}>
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
          <Button>Xuất dữ liệu</Button>

          <Popconfirm title="Xác nhận phân tách hóa đơn?" onConfirm={onPhanTach}>
            <Button>Phân tách hóa đơn</Button>
          </Popconfirm>
        </div>
      </TableBase>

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

      <ModalImportChiTietThu visible={visibleImport} setVisible={setVisibleImport} />
    </>
  );
};

export default ChiTietThuPage;
