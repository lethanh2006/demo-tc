import TableBase from '@/components/Table';
import type { LyLichKhoaHoc } from '@/services/LyLichKhoaHoc/typings';
import { ELoaiCongTrinhKhoaHoc, EMauExportQLKH, fieldThongKeGeneral } from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { includes } from '@/utils/utils';
import { ExportOutlined, EyeOutlined } from '@ant-design/icons';
import { Button, Divider, Dropdown, Menu, Modal, Select, Tabs, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import BaiBaoKhoaHoc from '../BaiBaoKhoaHoc';
import BaiVietHoiThaoKhoaHoc from '../BaiVietHoiThaoKhoaHoc';
import BangSangChe from '../BangSangChe';
import BienSoanSach from '../BienSoanSach';
import FormExportThongKeCongTrinhTheoNam from '../components/FormExportThongKeCongTrinhTheoNam';
import TableGioNCKH from '../components/TableThongKeGioNCKH';
import HuongDanNCS from '../HuongDanNCS';
import ViewLyLich from '../LyLichKhoaHoc/ViewLyLich';
import DeTaiNhiemVu from '../NhiemVuKHCN';
import TacPhamThanhTich from '../TacPhamThanhTich';

const DanhSachGVKhaiBao = () => {
  const {
    page,
    limit,
    condition,
    loading,
    setVisibleForm,
    visibleForm,
    getDanhSachDaKhaiBaoModel,
    setCondition,
  } = useModel('thongkenckh');

  const { getAllDonViModel, danhSach } = useModel('donvi');
  const { setRecordLyLich } = useModel('lylichkhoahoc');

  const {
    record: recordDotKhaiBao,
    setRecord,
    danhSach: danhSachDot,
    getAllModel,
  } = useModel('dotkhaibaokhcn');

  const {
    setTabChuyenVien,
    tabChuyenVien,
    setHideCard,
    setSelectionRow,
    setDanhSachKhaiBao,
    setSelectionRowKey,
    visibleFormExport,
    setVisibleFormExport,
  } = useModel('khaibaonckh');

  const { getUserPageableModel, conditionUser } = useModel('khaibaonckh');

  const [typeExport, setTypeExport] = useState<EMauExportQLKH>(EMauExportQLKH.GIO_THEO_DON_VI);

  useEffect(() => {
    getUserPageableModel(
      'giangVien',
      {
        vai_tro: 'nhan_vien',
      },
      20,
    );
  }, [conditionUser]);

  useEffect(() => {
    if (danhSach.length === 0) getAllDonViModel();
    getAllModel(true);
    setHideCard(true);
    setSelectionRow(true);
    return () => {
      setRecordLyLich(undefined);
      setHideCard(false);
      setSelectionRow(false);
      setDanhSachKhaiBao([]);
      setSelectionRowKey([]);
    };
  }, []);

  const viewDeTail = (record: LyLichKhoaHoc.Record) => {
    setVisibleForm(true);
    setRecordLyLich(record);
  };

  const onCell = (record: LyLichKhoaHoc.Record) => ({
    onClick: () => viewDeTail(record),
    style: { cursor: 'pointer' },
  });

  const onClickExport = (item: { key: any }) => {
    setTypeExport(item.key);
    setVisibleFormExport(true);
  };

  const columnsCongTrinh: IColumn<LyLichKhoaHoc.Record>[] = Object.values(
    ELoaiCongTrinhKhoaHoc,
  ).map((item) => ({
    title: item,
    width: 100,
    align: 'center',
    onCell,
    render: (record: LyLichKhoaHoc.Record) => {
      const sum = Object.keys(fieldThongKeGeneral).reduce((prev, current) => {
        return prev + record?.thongKeKhaiBao?.find((ele) => ele._id === item)?.[current] ?? 0;
      }, 0);
      return isNaN(sum) ? 0 : sum;
    },
  }));

  const columns: IColumn<LyLichKhoaHoc.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
      onCell,
    },
    {
      title: 'Mã định danh',
      dataIndex: 'maDinhDanh',
      width: 120,
      align: 'center',
      search: 'search',
      onCell,
    },
    {
      title: 'Họ tên',
      dataIndex: 'hoVaTen',
      width: 200,
      align: 'center',
      search: 'search',
      onCell,
    },
    {
      title: 'Đơn vị',
      dataIndex: 'tenDonVi',
      width: 200,
      align: 'center',
      onCell,
    },
    ...columnsCongTrinh,
    {
      title: 'Thao tác',
      width: 120,
      align: 'center',
      fixed: 'right',
      render: (record: LyLichKhoaHoc.Record) => (
        <>
          <Tooltip title="Chi tiết">
            <Button
              onClick={() => viewDeTail(record)}
              type="primary"
              icon={<EyeOutlined />}
              shape="circle"
            />
          </Tooltip>
          <Divider type="vertical" />
          <Tooltip title={`Xuất mẫu ${EMauExportQLKH.CONG_TRINH_THEO_NAM}`}>
            <Button
              onClick={() => {
                setTypeExport(EMauExportQLKH.CONG_TRINH_THEO_NAM);
                setVisibleFormExport(true);
                setRecordLyLich(record);
              }}
              icon={<ExportOutlined />}
              shape="circle"
            />
          </Tooltip>
        </>
      ),
    },
  ];

  return (
    <>
      <TableBase
        title="Danh sách cán bộ/giảng viên đã khai báo"
        modelName="thongkenckh"
        columns={columns}
        loading={loading}
        dependencies={[page, limit, condition, recordDotKhaiBao?._id]}
        getData={() => getDanhSachDaKhaiBaoModel(recordDotKhaiBao?._id ?? '')}
      >
        <Select
          value={recordDotKhaiBao?._id}
          onChange={(val) => {
            setRecord(danhSachDot.find((item) => item._id === val));
          }}
          style={{ width: 220, marginRight: 8 }}
          options={danhSachDot.map((item) => ({
            label: item.tenDotKhaiBao,
            value: item._id,
          }))}
        />

        <Select
          onChange={(val) => {
            setCondition({ ...condition, maDonVi: val });
          }}
          value={condition?.maDonVi}
          showSearch
          allowClear
          filterOption={(value, option) => includes(option?.props.children, value)}
          placeholder="Lọc theo đơn vị"
          style={{ width: 250, marginRight: 8 }}
        >
          {danhSach?.map((item) => (
            <Select.Option value={item.ma_don_vi} key={item.ma_don_vi}>
              {item.ten_don_vi}
            </Select.Option>
          ))}
        </Select>
        <Dropdown
          overlay={
            <Menu onClick={onClickExport}>
              <Menu.Item key={EMauExportQLKH.GIO_THEO_DON_VI}>
                {EMauExportQLKH.GIO_THEO_DON_VI}
              </Menu.Item>
              <Menu.Item key={EMauExportQLKH.THAM_DINH}>{EMauExportQLKH.THAM_DINH}</Menu.Item>
              <Menu.Item key={EMauExportQLKH.DANH_SACH_BAI_BAO_THEO_NAM}>
                {EMauExportQLKH.DANH_SACH_BAI_BAO_THEO_NAM}
              </Menu.Item>
              <Menu.Item key={EMauExportQLKH.CONG_TRINH_TUONG_UNG_DE_TAI}>
                {EMauExportQLKH.CONG_TRINH_TUONG_UNG_DE_TAI}
              </Menu.Item>
              <Menu.Item key={EMauExportQLKH.SO_LUONG_BAI_BAO_THEO_NAM}>
                {EMauExportQLKH.SO_LUONG_BAI_BAO_THEO_NAM}
              </Menu.Item>
              <Menu.Item key={EMauExportQLKH.SO_LUONG_DE_TAI_THEO_NAM}>
                {EMauExportQLKH.SO_LUONG_DE_TAI_THEO_NAM}
              </Menu.Item>
              <Menu.Item key={EMauExportQLKH.ISI_SCOPUS_THEO_NAM}>
                {EMauExportQLKH.ISI_SCOPUS_THEO_NAM}
              </Menu.Item>
            </Menu>
          }
        >
          <Button type="primary" icon={<ExportOutlined />}>
            Xuất mẫu
          </Button>
        </Dropdown>
      </TableBase>
      <Modal
        width={400}
        visible={visibleFormExport}
        onCancel={() => {
          setVisibleFormExport(false);
        }}
        footer={false}
        title={`Xuất mẫu ${typeExport}`}
      >
        <FormExportThongKeCongTrinhTheoNam typeExport={typeExport} />
      </Modal>
      <Modal
        maskClosable={false}
        title="Chi tiết"
        bodyStyle={{ paddingTop: 0 }}
        footer={
          <Button
            type="primary"
            onClick={() => {
              setVisibleForm(false);
            }}
          >
            OK
          </Button>
        }
        destroyOnClose
        width="1200px"
        visible={visibleForm}
        onCancel={() => {
          setVisibleForm(false);
        }}
      >
        <Tabs
          destroyInactiveTabPane
          onChange={(key: any) => {
            setTabChuyenVien(key);
          }}
        >
          <Tabs.TabPane tab="Lý lịch KH" key="1">
            <ViewLyLich />
          </Tabs.TabPane>
          <Tabs.TabPane tab="Giờ NCKH" key="2">
            <TableGioNCKH />
          </Tabs.TabPane>
          {Object.values(ELoaiCongTrinhKhoaHoc).map((item) => (
            <Tabs.TabPane tab={item} key={item} />
          ))}
        </Tabs>
        {tabChuyenVien === ELoaiCongTrinhKhoaHoc.DE_TAI_NHIEM_VU_KHCN && <DeTaiNhiemVu />}
        {tabChuyenVien === ELoaiCongTrinhKhoaHoc.GIAO_TRINH_SACH_CHUONG_SACH && <BienSoanSach />}
        {tabChuyenVien === ELoaiCongTrinhKhoaHoc.BAI_BAO_KHOA_HOC && <BaiBaoKhoaHoc />}
        {tabChuyenVien === ELoaiCongTrinhKhoaHoc.HOI_THAO_KHOA_HOC && <BaiVietHoiThaoKhoaHoc />}
        {tabChuyenVien === ELoaiCongTrinhKhoaHoc.HUONG_DAN_NCS && <HuongDanNCS />}
        {tabChuyenVien === ELoaiCongTrinhKhoaHoc.BANG_SANG_CHE && <BangSangChe />}
        {tabChuyenVien === ELoaiCongTrinhKhoaHoc.TAC_PHAM_THANH_TICH && <TacPhamThanhTich />}
      </Modal>
    </>
  );
};

export default DanhSachGVKhaiBao;
