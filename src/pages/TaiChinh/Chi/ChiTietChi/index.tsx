import TableBase from '@/components/Table';
import { EMaTrangThaiThanhToan } from '@/services/TaiChinh/constant';
import type { ChiTietChi } from '@/services/TaiChinh/Chi/ChiTietChi/typings';
import { type IColumn } from '@/components/Table/typing';
import { inputFormat } from '@/utils/utils';
import { UnorderedListOutlined } from '@ant-design/icons';
import { Button, Modal, Tag, Tooltip } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import Form from './components/Form';
import ThongTinThanhToan from './components/ThongTinThanhToan';
import SelectNguonChi from '../TaiChinhNguonChi/components/SelectnguonChi';
import SelectKhoanChi from '../KhoanChi/components/SelectKhoanChi';

const ChiTietChiPage = () => {
  const { setRecord, record, page, limit } = useModel('chitietchi');
  const [visibleModal, setVisibleModal] = useState<boolean>(false);

  const handleDetail = (rec: ChiTietChi.Record) => {
    setRecord(rec);
    setVisibleModal(true);
  };

  const columns: IColumn<ChiTietChi.Record>[] = [
    {
      title: 'Họ và tên',
      width: 120,
      render: (val, rec) => rec.khachHang.hoTen,
    },
    {
      title: 'Nguồn chi',
      dataIndex: 'nguonChiId',
      width: 100,
      render: (val, rec) => rec.nguonChi?.name,
      filterType: 'customselect',
      filterCustomSelect: <SelectNguonChi hasCreate={false} multiple />,
    },
    {
      title: 'Khoản chi',
      dataIndex: 'khoanChiId',
      width: 150,
      render: (val, rec) => rec.khoanChi?.ten,
      filterType: 'customselect',
      filterCustomSelect: <SelectKhoanChi hasCreate={false} multiple />,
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
          {val ?? ''}
        </Tag>
      ),
      filterType: 'select',
      filterData: Object.values(EMaTrangThaiThanhToan),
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
  ];

  return (
    <>
      <TableBase
        columns={columns}
        dependencies={[page, limit]}
        modelName="chitietchi"
        title="Chi tiết chi"
        Form={Form}
        widthDrawer={800}
      >
        <div style={{ display: 'inline-flex', gap: 8, marginBottom: 12 }}>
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
