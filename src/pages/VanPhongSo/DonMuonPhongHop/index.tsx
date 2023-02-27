import { IColumn } from '@/utils/interfaces';
import TableBase from '@/components/Table';
import { useModel } from 'umi';
import { Tag, Tooltip, Button, Modal } from 'antd';
import moment from 'moment';
import { MaDichVuVps, TrangThaiDonDVMC } from '@/utils/constants';
import FormTao from './components/FormTao';
import { useEffect, useState } from 'react';
import { DichVuMotCuaV2 } from '@/services/DichVuMotCuaV2/typing';
import { EyeOutlined } from '@ant-design/icons';
import FormBieuMau from '@/pages/DichVuMotCuaV2/components/FormBieuMau';

const DonMuonPhongHop = () => {
  const {
    getDonSinhVienModel,
    page,
    limit,
    condition,
    loading,
    getAllBieuMauModel,
    recordDon,
    setRecordDon,
    setLoaiDichVu,
  } = useModel('dichvumotcuav2');
  const { getCsvcByIdModel } = useModel('quantriphonghop');
  const [visible, setVisible] = useState<boolean>(false);
  const { initialState } = useModel('@@initialState');
  useEffect(() => {
    getAllBieuMauModel('VAN_PHONG_SO');
    setLoaiDichVu('VAN_PHONG_SO');
  }, []);

  const onCell = (record: DichVuMotCuaV2.Don) => ({
    onClick: () => {
      setRecordDon(record);
      getCsvcByIdModel(record?.idCoSoVatChat ?? '').then(() => {
        setVisible(true);
      });
    },
    style: { cursor: 'pointer' },
  });

  const columns: IColumn<DichVuMotCuaV2.Don>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
      onCell,
    },
    {
      title: 'Tên đơn',
      dataIndex: ['thongTinDichVu', 'ten'],
      align: 'center',
      width: 150,
      onCell,
    },
    {
      title: 'Mã đơn',
      dataIndex: 'maDon',
      align: 'center',
      width: 150,
      onCell,
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'createdAt',
      align: 'center',
      width: 150,
      render: (val) => <p>{moment(val).format('HH:mm DD/MM/YYYY')}</p>,
      onCell,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      align: 'center',
      width: 150,
      render: (val) => (
        <Tag color={val === 'OK' ? 'green' : val === 'NOT_OK' ? 'red' : 'yellow'}>
          {TrangThaiDonDVMC?.[val] ?? 'Chưa cập nhật'}
        </Tag>
      ),
      onCell,
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 90,
      fixed: 'right',
      render: (record: DichVuMotCuaV2.Don) => {
        return (
          <Tooltip title="Xem đơn">
            <Button
              type="primary"
              danger
              shape="circle"
              icon={<EyeOutlined />}
              onClick={() => {
                setRecordDon(record as DichVuMotCuaV2.Don);
                getCsvcByIdModel(record?.idCoSoVatChat ?? '').then(() => {
                  setVisible(true);
                });
              }}
            />
          </Tooltip>
        );
      },
    },
  ];

  return (
    <div>
      <TableBase
        columns={columns}
        getData={() => getDonSinhVienModel(MaDichVuVps.MUON_PHONG_HOC)}
        loading={loading}
        dependencies={[page, limit, condition]}
        modelName="dichvumotcuav2"
        title="Đăng ký phòng họp"
        hascreate
        dataState="danhSachDon"
        formType="Drawer"
        widthDrawer="60%"
        Form={FormTao}
      />
      <Modal
        footer={
          <Button
            onClick={() => {
              setVisible(false);
            }}
          >
            Đóng
          </Button>
        }
        width="60%"
        bodyStyle={{ padding: 0 }}
        destroyOnClose
        onCancel={() => {
          setVisible(false);
        }}
        visible={visible}
      >
        <FormBieuMau type="view" infoNguoiTaoDon={initialState?.currentUser} record={recordDon} />
      </Modal>
    </div>
  );
};

export default DonMuonPhongHop;
