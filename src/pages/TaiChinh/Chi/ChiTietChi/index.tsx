import TableBase from '@/components/Table';
import { EMaTrangThaiThanhToan, ETrangThaiThanhToan } from '@/services/TaiChinh/constant';
import type { ChiTietChi } from '@/services/TaiChinh/Chi/ChiTietChi/typings';
import type { IColumn } from '@/utils/interfaces';
import { inputFormat } from '@/utils/utils';
import { UnorderedListOutlined } from '@ant-design/icons';
import { Button, Modal, Tag, Tooltip } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import Form from './components/Form';
import ThongTinThanhToan from './components/ThongTinThanhToan';

const ChiTietChiPage = () => {
  const { setRecord, getModel, record, page, limit, condition, loading } = useModel('chitietchi');
  const [visibleModal, setVisibleModal] = useState<boolean>(false);

  // const handleEdit = (rec: ChiTietChi.Record) => {
  //   setRecord(rec);
  //   setVisibleForm(true);
  //   setEdit(true);
  // };

  const handleDetail = (rec: ChiTietChi.Record) => {
    setRecord(rec);
    setVisibleModal(true);
  };

  const columns: IColumn<ChiTietChi.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 60,
    },
    {
      title: 'Họ và tên',
      dataIndex: ['khachHang', 'hoTen'],
      align: 'center',
      width: 120,
      search: 'search',
    },
    {
      title: 'Nguồn chi',
      dataIndex: ['nguonChi', 'name'],
      align: 'center',
      width: 100,
    },
    {
      title: 'Khoản chi',
      dataIndex: ['khoanChi', 'name'],
      align: 'center',
      width: 150,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      align: 'center',
      width: 120,
      render: (val) => (
        <Tag
          color={
            val === EMaTrangThaiThanhToan.DA_THANH_TOAN_DU
              ? 'green'
              : val === EMaTrangThaiThanhToan.THANH_TOAN_THUA
              ? 'orange'
              : val === EMaTrangThaiThanhToan.CHUA_THANH_TOAN_DU
              ? 'gold'
              : undefined
          }
        >
          {ETrangThaiThanhToan?.[val] ?? ''}
        </Tag>
      ),
      search: 'filterString',
      dataFilter: Object.values(EMaTrangThaiThanhToan).map((ma) => ({
        key: ma,
        value: ma,
        text: ETrangThaiThanhToan?.[ma],
      })),
    },
    {
      title: 'Số tiền phải chi',
      dataIndex: 'soTienPhaiChi',
      align: 'center',
      width: 100,
      render: (val) => inputFormat(val ?? 0),
    },
    {
      title: 'Số tiền đã chi',
      dataIndex: 'soTienDaChi',
      align: 'center',
      width: 100,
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
        loading={loading}
        hascreate
        dependencies={[page, limit, condition]}
        modelName="chitietchi"
        title="Chi tiết chi"
        Form={Form}
        formType="Modal"
        widthDrawer={800}
        scroll={{ x: 1000 }}
      >
        <div style={{ display: 'inline-flex', gap: 8 }}>
          <Button>Nhập dữ liệu</Button>
          <Button>Xuất dữ liệu</Button>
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
    </>
  );
};

export default ChiTietChiPage;
