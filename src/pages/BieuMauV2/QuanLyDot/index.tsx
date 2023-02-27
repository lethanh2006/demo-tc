/* eslint-disable no-underscore-dangle */
import TableBase from '@/components/Table';
import type { Dot } from '@/services/Dot/typings';
import type { EChucNangSuDung } from '@/utils/constants';
import { EThoiGianDot, MapKeyThoiGianDot } from '@/utils/constants';
import { ELoaiBieuMau } from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { useCheckAccess } from '@/utils/utils';
import {
  DeleteOutlined,
  EditOutlined,
  ExportOutlined,
  EyeOutlined,
  PieChartOutlined,
} from '@ant-design/icons';
import { Button, Divider, Popconfirm, Popover, Select, Switch, Tooltip } from 'antd';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useAccess, useModel } from 'umi';
import Form from './components/Form';
import FormViewDetail from '@/pages/BieuMau/KhaoSat/components/FormViewDetail';
import ThongKe from '../QuanLyBieuMau/components/ThongKe';

const QuanLyDot = () => {
  const {
    loading,
    setEdit,
    setVisibleForm,
    setRecord,
    getModel,
    page,
    limit,
    condition,
    deleteModel,
    kichHoatDotModel,
    thoiGian,
    setThoiGian,
    edit,
  } = useModel('dot');
  const access = useAccess();
  const {
    getAllBieuMauModel,
    exportKetQuaKhaoSatModel,
    getBieuMauThongKeModel,
    loading: loadingBieuMau,
    getBieuMauByIdModel,
  } = useModel('bieumau');
  const { getLopHanhChinhAdminModel, condition: condLopHanhChinh } = useModel('lophanhchinh');
  const { getAllNganhModel } = useModel('nganh');
  const { danhSachHinhThucDaoTao, getAllHinhThucDaoTaoModel } = useModel('lophanhchinh');
  const { adminGetLopTinChi, condition: condLopTinChi } = useModel('loptinchi');
  const { getKhoaHocModel } = useModel('khoahoc');
  const { getUserMetaDataFilterModel, conditionNguoiDungCuThe, setConditionNguoiDungCuThe } =
    useModel('user');
  useEffect(() => {
    getAllBieuMauModel({ loai: { $in: [ELoaiBieuMau.KHAO_SAT, ELoaiBieuMau.TRAC_NGHIEM] } });
  }, []);

  useEffect(() => {
    getUserMetaDataFilterModel(1, 100);
  }, [conditionNguoiDungCuThe]);

  useEffect(() => {
    adminGetLopTinChi(100);
  }, [condLopTinChi]);

  useEffect(() => {
    getLopHanhChinhAdminModel({ page: 1, limit: 100 });
  }, [condLopHanhChinh]);

  useEffect(() => {
    getAllNganhModel();
    getKhoaHocModel({ pageParam: 1, limitParam: 1000 });
    getAllHinhThucDaoTaoModel();
    return () => {
      setConditionNguoiDungCuThe({});
    };
  }, []);

  const getData = () => {
    getModel(undefined, 'pageable', undefined, undefined, { createdAt: -1 }, { thoiGian });
  };

  const canViewStats = useCheckAccess('khao-sat:view-stats');
  const canExportStats = useCheckAccess('khao-sat:export-stats');
  const [form, setForm] = useState<string>('edit');

  const handleKichHoat = (record: Dot.Record) => {
    kichHoatDotModel(record?._id, getData);
  };

  const handleEdit = (record: Dot.Record) => {
    setForm('edit');
    setRecord(record);
    setVisibleForm(true);
    setEdit(true);
  };

  const handleView = async (record: Dot.Record) => {
    await getBieuMauByIdModel(record.idBieuMau);
    setForm('view');
    setVisibleForm(true);
    setEdit(true);
    setRecord(record);
  };

  const columns: IColumn<Dot.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
    },
    {
      title: 'Tên đợt',
      dataIndex: 'ten',
      align: 'left',
      width: 200,
      search: 'search',
    },
    {
      title: 'Mô tả',
      dataIndex: 'moTa',
      align: 'left',
      width: 200,
    },
    {
      title: 'Thời gian bắt đầu',
      dataIndex: 'thoiGianBatDau',
      align: 'center',
      width: 120,
      search: 'sort',
      render: (val) => (val ? moment(val).format('HH:mm DD/MM/YYYY') : ''),
    },
    {
      title: 'Thời gian kết thúc',
      dataIndex: 'thoiGianKetThuc',
      align: 'center',
      width: 120,
      search: 'sort',
      render: (val) => (val ? moment(val).format('HH:mm DD/MM/YYYY') : ''),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'kichHoat',
      align: 'center',
      width: 120,
      render: (val, record: Dot.Record) => (
        <Switch
          checkedChildren="Mở"
          unCheckedChildren="Đóng"
          checked={val}
          onChange={() => {
            handleKichHoat(record);
          }}
        />
      ),
    },
    {
      title: 'Bắt buộc',
      dataIndex: 'chucNangSuDung',

      width: 120,
      render: (val: EChucNangSuDung[]) => (val.length ? 'Có' : 'Không'),
    },
    {
      title: 'Hình thức đào tạo',
      dataIndex: 'hinhThucDaoTaoId',
      align: 'center',
      width: 170,
      hide: !access.admin,
      render: (val, record) => (
        <div>
          {record?.phamVi === 'Tất cả'
            ? 'Tất cả'
            : danhSachHinhThucDaoTao?.find((item) => item.id === val)?.display_name}
        </div>
      ),
    },

    {
      title: 'Thao tác',
      align: 'center',
      width: 120,
      fixed: 'right',
      render: (record: Dot.Record) => (
        <Popover
          placement="left"
          content={
            <>
              <Tooltip title="Xuất kết quả">
                <Button
                  loading={loadingBieuMau}
                  disabled={!canExportStats}
                  type="primary"
                  onClick={() => {
                    exportKetQuaKhaoSatModel({ idKhaoSat: record.idBieuMau });
                  }}
                  shape="circle"
                  icon={<ExportOutlined />}
                />
              </Tooltip>
              <Divider type="vertical" />
              <Tooltip title="Thống kê">
                <Button
                  loading={loadingBieuMau}
                  disabled={!canViewStats}
                  onClick={() => {
                    setForm('statistic');
                    setVisibleForm(true);
                    setEdit(true);
                    setRecord(record);
                    getBieuMauThongKeModel(record.idBieuMau);
                  }}
                  shape="circle"
                  icon={<PieChartOutlined />}
                />
              </Tooltip>
              <Divider type="vertical" />
              <Tooltip title="Xem trước">
                <Button onClick={() => handleView(record)} type="primary" shape="circle">
                  <EyeOutlined />
                </Button>
              </Tooltip>
              <Divider type="vertical" />
              <Tooltip title="Chỉnh sửa">
                <Button
                  onClick={() => handleEdit(record)}
                  type="default"
                  shape="circle"
                  disabled={record?.kichHoat}
                >
                  <EditOutlined />
                </Button>
              </Tooltip>
              <Divider type="vertical" />
              <Tooltip title="Xóa">
                <Popconfirm
                  disabled={record?.kichHoat}
                  onConfirm={() => deleteModel(record._id, getData)}
                  title="Bạn có chắc chắn muốn đợt này?"
                >
                  <Button type="primary" shape="circle" disabled={record?.kichHoat}>
                    <DeleteOutlined />
                  </Button>
                </Popconfirm>
              </Tooltip>
            </>
          }
        >
          <Button type="primary" icon={<EditOutlined />} />
        </Popover>
      ),
    },
  ];

  let formTable = Form;
  if (form === 'view' && edit) formTable = FormViewDetail;
  else if (form === 'statistic' && edit) formTable = ThongKe;

  return (
    <TableBase
      columns={columns}
      getData={getData}
      loading={loading}
      hascreate
      dependencies={[page, limit, condition, thoiGian]}
      modelName="dot"
      title="Quản lý đợt"
      Form={formTable}
      formType="Drawer"
      widthDrawer={form === 'statistic' ? 1200 : 800}
    >
      <Select
        placeholder="Lọc theo thời gian"
        allowClear
        onChange={(val) => setThoiGian(val)}
        style={{ width: 200 }}
        options={Object.values(EThoiGianDot).map((item) => ({
          value: item,
          label: MapKeyThoiGianDot[item],
        }))}
        value={thoiGian}
      />
    </TableBase>
  );
};

export default QuanLyDot;
