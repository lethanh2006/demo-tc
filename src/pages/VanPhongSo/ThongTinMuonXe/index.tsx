import { IColumn } from '@/utils/interfaces';
import TableBase from '@/components/Table';
import { useModel } from 'umi';
import { Tag, Tooltip, Button, Divider, Popconfirm } from 'antd';
import moment from 'moment';
import { ETrangThaiDonVps } from '@/utils/constants';
import { DichVuMotCuaV2 } from '@/services/DichVuMotCuaV2/typing';
import { CheckOutlined, CloseOutlined } from '@ant-design/icons';
import { VanphongsoCsvc } from '@/services/VanPhongSo/typings';
import { useCheckAccess } from '@/utils/utils';

const ThongTinMuonXe = () => {
  const {
    thongTinMuonXeModel,
    loading,
    page,
    limit,
    condition,
    putTrangThaiDonMuonXeModel,
    getMeThongTinMuonXeModel,
    putMeHuyMuonXeModel,
  } = useModel('quantrixecong');

  const isNhanXe = useCheckAccess('quan-ly-muon-xe');
  const columns: IColumn<DichVuMotCuaV2.Don>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
    },
    {
      title: 'Họ tên',
      dataIndex: 'hoTen',
      align: 'center',
      width: 150,
    },
    {
      title: 'Mã định danh',
      dataIndex: 'maDinhDanh',
      align: 'center',
      width: 150,
    },
    {
      title: 'Thời gian mượn',
      dataIndex: 'thoiGianBd',
      align: 'center',
      width: 150,
      render: (val) => <p>{moment(val).format('DD/MM/YYYY')}</p>,
    },
    {
      title: 'Thời gian trả',
      dataIndex: 'thoiGianKt',
      align: 'center',
      width: 150,
      render: (val) => <p>{moment(val).format('DD/MM/YYYY')}</p>,
    },
    {
      title: 'Biển số xe',
      dataIndex: 'bienSoXe',
      align: 'center',
      width: 150,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      align: 'center',
      width: 150,
      render: (val) => (
        <Tag
          color={
            val === ETrangThaiDonVps.DA_DUYET
              ? 'green'
              : val === ETrangThaiDonVps.DA_HUY
              ? 'red'
              : '#72c9f1'
          }
        >
          {val}
        </Tag>
      ),
    },
    {
      title: 'Thời gian thao tác',
      dataIndex: 'updatedAt',
      align: 'center',
      width: 150,
      render: (val) => <p>{moment(val).format('HH:m DD/MM/YYYY')}</p>,
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: isNhanXe ? 150 : 120,
      fixed: 'right',
      render: (record: VanphongsoCsvc.DonPhongHopRecord) => {
        return (
          <>
            <Tooltip title="Hủy đơn">
              <Popconfirm
                key="1"
                title="Bạn có chắc muốn hủy đơn này không?"
                disabled={record?.trangThai !== ETrangThaiDonVps.DA_DUYET ? true : false}
                onConfirm={() => {
                  isNhanXe
                    ? putTrangThaiDonMuonXeModel({
                        trangThai: ETrangThaiDonVps.DA_HUY,
                        id: record?.idDon,
                      })
                    : putMeHuyMuonXeModel({
                        trangThai: ETrangThaiDonVps.DA_HUY,
                        id: record?.idDon,
                      });
                }}
              >
                <Button
                  key="1"
                  type={isNhanXe ? 'default' : 'primary'}
                  danger
                  shape="circle"
                  icon={<CloseOutlined />}
                  disabled={record?.trangThai !== ETrangThaiDonVps.DA_DUYET ? true : false}
                />
              </Popconfirm>
            </Tooltip>
            {isNhanXe && (
              <>
                <Divider type="vertical" />
                <Tooltip title="Nhận lại xe">
                  <Popconfirm
                    key="2"
                    title="Bạn có chắc muốn nhận xe này không?"
                    disabled={record?.trangThai !== ETrangThaiDonVps.DA_DUYET ? true : false}
                    onConfirm={() => {
                      putTrangThaiDonMuonXeModel({
                        trangThai: ETrangThaiDonVps.DA_TRA_XE,
                        id: record?.idDon,
                      });
                    }}
                  >
                    <Button
                      key="2"
                      type="primary"
                      shape="circle"
                      icon={<CheckOutlined />}
                      disabled={record?.trangThai !== ETrangThaiDonVps.DA_DUYET ? true : false}
                    />
                  </Popconfirm>
                </Tooltip>
              </>
            )}
          </>
        );
      },
    },
  ];

  return (
    <div>
      <TableBase
        columns={columns}
        getData={isNhanXe ? thongTinMuonXeModel : getMeThongTinMuonXeModel}
        loading={loading}
        dependencies={[page, limit, condition]}
        modelName="quantrixecong"
        title="Thông tin mượn xe"
        hascreate={false}
        dataState="danhSachDon"
        formType="Drawer"
        widthDrawer="60%"
      />
    </div>
  );
};

export default ThongTinMuonXe;
