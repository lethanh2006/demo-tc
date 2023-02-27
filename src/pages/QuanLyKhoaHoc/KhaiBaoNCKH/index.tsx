import FilterDotKhaiBao from '@/components/FilterDotKhaiBao';
import TableBase from '@/components/Table';
import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import type { LyLichKhoaHoc } from '@/services/LyLichKhoaHoc/typings';
import {
  ColorTrangThai,
  EKetQuaDuyet,
  ELoaiCongTrinhKhoaHoc,
  EMauExportQLKH,
  EModeKhaiBao,
  ETitleTypeList,
  ETypeRequestThanhVien,
  MapKeyModeKhaiBao,
  Setting,
} from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import {
  CloseOutlined,
  DeleteOutlined,
  EditOutlined,
  ExportOutlined,
  EyeOutlined,
  OrderedListOutlined,
  PlusOutlined,
  RollbackOutlined,
} from '@ant-design/icons';
import {
  Button,
  Divider,
  Drawer,
  Dropdown,
  Menu,
  Modal,
  Popconfirm,
  Popover,
  Select,
  Tag,
  Tooltip,
} from 'antd';
import { useCallback, useEffect, useState } from 'react';
import { useModel } from 'umi';
import FormBaiBaoKhoaHoc from '../BaiBaoKhoaHoc/components/Form';
import ViewBaiBaoKhoaHoc from '../BaiBaoKhoaHoc/ViewBaiBaoKhoaHoc';
import FormBaiVietHoiThaoKhoaHoc from '../BaiVietHoiThaoKhoaHoc/components/Form';
import ViewBaiVietHoiThaoKhoaHoc from '../BaiVietHoiThaoKhoaHoc/ViewBaiVietHoiThaoKhoaHoc';
import FormBangSangChe from '../BangSangChe/components/Form';
import ViewBangSangChe from '../BangSangChe/ViewBangSangChe';
import FormBienSoanSach from '../BienSoanSach/components/Form';
import ViewBienSoanSach from '../BienSoanSach/ViewBienSoanSach';
import FormExportThongKeCongTrinhTheoNam from '../components/FormExportThongKeCongTrinhTheoNam';
import FormImportData from '../components/FormImportData';
import FormXuLy from '../components/FormXuLy';
import FormYeuCauThamGia from '../components/FormYeuCauThamGia';
import TableLichSuChinhSua from '../components/TableLichSuChinhSua';
import TableMinhChung from '../components/TableMinhChung';
import TableQuyDoiGioNCKH from '../components/TableQuyDoiGioNCKH';
import TableThanhVien from '../components/TableThanhVien';
// import ViewFTUWPS from '../FTUWorkingPaperSeries/ViewFTUWPS';
import FormHuongDanNCS from '../HuongDanNCS/components/Form';
import ViewHuongDanNCS from '../HuongDanNCS/ViewHuongDanNCS';
import TableSinhVienNCKH from '../NCKHCuaSinhVienHocVien/components/TableSinhVienNCKH';
import FormDeTaiNhiemVuKHCN from '../NhiemVuKHCN/components/Form';
import ViewDeTai from '../NhiemVuKHCN/ViewDeTai';
import FormTacPhamThanhTich from '../TacPhamThanhTich/components/Form';
import ViewTacPhamThanhTich from '../TacPhamThanhTich/ViewTacPhamThanhTich';

const KhaiBaoNCKHComponent = (props: {
  type: ELoaiCongTrinhKhoaHoc;
  titleTable?: string;
  titleMinhChung: string;
  columns: IColumn<any>[];
  pathImport?: string;
  titleImport?: string;
  linkImport?: string;
  onCell: any;
  mode?: boolean;
}) => {
  const isCaNhan = window.location.pathname.includes('canhan');
  const {
    loading,
    page,
    limit,
    getKhaiBaoNCKHModel,
    condition,
    getUserPageableModel,
    setDanhSach,
    setPage,
    setLimit,
    mode,
    setMode,
    hideCard,
    setVisibleFormImport,
    visibleFormImport,
    selectionRow,
    setDanhSachKhaiBao,
    danhSachKhaiBao,
    visibleFormXuLyMany,
    setVisibleFormXuLyMany,
    setSelectionRowKey,
    selectionRowKey,
    conditionUser,
    typeList,
    visibleList,
    setVisibleList,
    setRecord,
    setVisibleForm,
    setEdit,
    setTypeList,
    setDanhSachMinhChung,
    setVisibleViewKhaiBao,
    deleteKhaiBaoNCKHModel,
    setDanhSachThanhVien,
    setDanhSachTrangThaiNghiemThu,
    setDanhSachChuongSach,
    setDanhSachDonViPhoiHop,
    setDanhSachGiaiThuong,
    setDanhSachSanPham,
    setDanhSachSinhVienNCKH,
    visibleViewKhaiBao,
    resetTrangThaiKhaiBaoModel,
    visibleForm,
    visibleFormExport,
    setVisibleFormExport,
  } = useModel('khaibaonckh');

  const { visibleForm: visibleLichSuChinhSua, setVisibleForm: setVisibleLichSuChinhSua } =
    useModel('lichsuchinhsua');
  const { initialState } = useModel('@@initialState');

  const { getAllDonViModel, danhSach: danhSachKhoa } = useModel('donvi');

  const [visibleTinhGio, setVisibleTinhGio] = useState<boolean>(false);

  const { record: recordDotKhaiBao } = useModel('dotkhaibaokhcn');
  const { visibleForm: visibleFormRequest, setVisibleForm: setVisibleFormRequest } =
    useModel('requestthanhvien');

  const { recordLyLich } = useModel('lylichkhoahoc');
  const {
    getThongKeCongTrinhMeModel,
    getThongKeCongTrinhByIdDotModel,
    getThongKeCongTrinhByIdGiangVienModel,
  } = useModel('quanlykhoahoc');

  const [typeExport, setTypeExport] = useState<EMauExportQLKH>(EMauExportQLKH.GIO_THEO_DON_VI);

  const [typeXuLy, setTypeXuLy] = useState<any>();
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
    if (props.type === ELoaiCongTrinhKhoaHoc.DE_TAI_NHIEM_VU_KHCN && isCaNhan) {
      getUserPageableModel(
        'sinhVien',
        {
          vai_tro: 'sinh_vien',
        },
        30,
      );
    }
  }, [conditionUser]);

  useEffect(() => {
    if (danhSachKhoa.length === 0) getAllDonViModel();
  }, []);

  useEffect(() => {
    return () => {
      setDanhSach([]);
      setPage(1);
      setLimit(10);
      setDanhSachKhaiBao([]);
      setSelectionRowKey([]);
    };
  }, []);

  const onClickMenu = (item: { key: string }) => {
    setVisibleFormXuLyMany(true);
    setTypeXuLy(item.key);
  };

  const onClickExport = (item: { key: any }) => {
    setVisibleFormExport(true);
    setTypeExport(item.key);
  };

  const onCancelList = () => {
    setVisibleList(false);
  };

  const onCancelTinhGio = () => {
    setVisibleTinhGio(false);
  };

  const onCancelFormRequest = useCallback(() => {
    setVisibleFormRequest(false);
  }, []);

  const onCancelLichSuChinhSua = useCallback(() => {
    setVisibleLichSuChinhSua(false);
  }, []);

  const getData = () => {
    if (isCaNhan) {
      getThongKeCongTrinhMeModel(recordDotKhaiBao?._id ?? '', props.type);
    } else if (recordLyLich?._id) {
      getThongKeCongTrinhByIdGiangVienModel(
        recordDotKhaiBao?._id ?? '',
        recordLyLich.userId,
        props.type,
      );
    } else {
      getThongKeCongTrinhByIdDotModel(recordDotKhaiBao?._id ?? '', props.type);
    }

    getKhaiBaoNCKHModel(
      props.type,
      isCaNhan,
      {
        'vaiTroNguoiKhaiBao.nguoiKhaiBao': recordLyLich?._id,
      },
      recordDotKhaiBao?._id,
      props.mode,
    );
  };

  const Form = () => {
    switch (props.type) {
      case ELoaiCongTrinhKhoaHoc.BAI_BAO_KHOA_HOC: {
        return <FormBaiBaoKhoaHoc getData={getData} />;
      }
      // case ELoaiCongTrinhKhoaHoc.CHUONG_TRINH_NGHIEN_CUU: {
      //   return <div />;
      // }
      case ELoaiCongTrinhKhoaHoc.DE_TAI_NHIEM_VU_KHCN: {
        return <FormDeTaiNhiemVuKHCN getData={getData} />;
      }
      case ELoaiCongTrinhKhoaHoc.GIAO_TRINH_SACH_CHUONG_SACH: {
        return <FormBienSoanSach getData={getData} />;
      }
      case ELoaiCongTrinhKhoaHoc.HUONG_DAN_NCS: {
        return <FormHuongDanNCS getData={getData} />;
      }
      case ELoaiCongTrinhKhoaHoc.BANG_SANG_CHE: {
        return <FormBangSangChe getData={getData} />;
      }
      case ELoaiCongTrinhKhoaHoc.TAC_PHAM_THANH_TICH: {
        return <FormTacPhamThanhTich getData={getData} />;
      }
      case ELoaiCongTrinhKhoaHoc.HOI_THAO_KHOA_HOC: {
        return <FormBaiVietHoiThaoKhoaHoc getData={getData} />;
      }
      // case ELoaiCongTrinhKhoaHoc.TOA_DAM_KHOA_HOC: {
      //   return <FormBaiVietToaDamKhoaHoc getData={getData} />;
      // }
      // case ELoaiCongTrinhKhoaHoc.KHAC: {
      //   return <FormHoatDongKhac getData={getData} />;
      // }
    }
  };

  const setAllDanhSach = (record: KhaiBaoNCKH.Record) => {
    setDanhSachThanhVien(record?.khaiBaoNCKH?.danhSachThanhVien);
    setDanhSachTrangThaiNghiemThu(record?.khaiBaoNCKH?.trangThaiNghiemThu?.danhSachNghiemThu ?? []);
    setDanhSachDonViPhoiHop(record?.khaiBaoNCKH?.danhSachDonViPhoiHop ?? []);
    setDanhSachMinhChung(record?.minhChung);
    setDanhSachSanPham(record?.khaiBaoNCKH?.sanPhamDatDuoc ?? []);
    setDanhSachGiaiThuong(record?.khaiBaoNCKH?.giaiThuong ?? []);
    setDanhSachChuongSach(record?.khaiBaoNCKH?.chuongSach ?? []);
    setDanhSachSinhVienNCKH(record?.khaiBaoNCKH?.danhSachNguoiHoc ?? []);
  };

  const clearAllDanhSach = () => {
    setDanhSachThanhVien([]);
    setDanhSachTrangThaiNghiemThu([]);
    setDanhSachDonViPhoiHop([]);
    setDanhSachMinhChung([]);
    setDanhSachSanPham([]);
    setDanhSachGiaiThuong([]);
    setDanhSachChuongSach([]);
    setDanhSachSinhVienNCKH([]);
  };

  const onClickThemMoi = () => {
    clearAllDanhSach();
    setEdit(false);
    setRecord(undefined);
    setVisibleForm(true);
  };

  const columnsFinal: IColumn<KhaiBaoNCKH.Record>[] = [
    {
      title: 'TT',
      dataIndex: 'index',
      align: 'center',
      width: 60,
      onCell: props.onCell,
    },
    {
      title: 'Người khai báo',
      dataIndex: ['vaiTroNguoiKhaiBao', 'hoVaTen'],
      width: 120,
      search: 'search',
      // hide: self === 'true',
      render: (val: LyLichKhoaHoc.Record, record) => {
        const text = `${record.vaiTroNguoiKhaiBao.nguoiKhaiBao?.hoVaTen} (${record.vaiTroNguoiKhaiBao.nguoiKhaiBao?.maDinhDanh})`;
        const isNguoiKhaiBao =
          record?.vaiTroNguoiKhaiBao?.nguoiKhaiBao?.maDinhDanh ===
          initialState?.currentUser?.ma_dinh_danh;
        return (
          <div style={{ color: isNguoiKhaiBao ? Setting.primaryColor : undefined }}>
            {isNguoiKhaiBao ? 'Tự khai báo' : text}
          </div>
        );
      },
      onCell: props.onCell,
    },
    ...props.columns,
    {
      title: 'Minh chứng',
      dataIndex: ['minhChung'],
      align: 'center',
      width: 150,
      // hide: props.type === ELoaiCongTrinhKhoaHoc.FTU_WORKING_PAPER_SERIES,
      render: (val: KhaiBaoNCKH.MinhChung[]) =>
        val?.length ? (
          <Button
            onClick={() => {
              setTypeList('MinhChung');
              setVisibleList(true);
              setDanhSachMinhChung(val);
            }}
            type="link"
          >
            {val?.length} minh chứng
          </Button>
        ) : (
          'Chưa có minh chứng'
        ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'ketQuaDuyet',
      width: 120,
      align: 'center',
      // search: 'filterString',
      notRegex: true,
      fixed: 'right',
      hide: true,
      render: (val, record) => (
        <div>
          <Tag color={ColorTrangThai[val]}>{val}</Tag>
          {/* {record?.ketQuaDuyet === EKetQuaDuyet.DUYET && (
            <>
              <Divider style={{ marginBottom: 12, marginTop: 12 }} />
              <Button
                onClick={() => {
                  setRecord(record);
                  setVisibleTinhGio(true);
                }}
                type="link"
              >
                Quy đổi giờ
              </Button>
            </>
          )} */}
        </div>
      ),
      // onCell,
    },
    {
      title: 'Tác vụ',
      align: 'center',
      width: 80,
      fixed: 'right',
      hide: !isCaNhan ? false : true,
      render: (record: KhaiBaoNCKH.Record) => (
        <Popover
          placement="left"
          content={
            <>
              <Tooltip title="Chỉnh sửa">
                <Button
                  disabled={[EKetQuaDuyet.DUYET, EKetQuaDuyet.KHONG_DUYET]?.includes(
                    record?.ketQuaDuyet,
                  )}
                  onClick={() => {
                    setVisibleForm(true);
                    setEdit(true);
                    setRecord(record);
                    setAllDanhSach(record);
                  }}
                  size="small"
                  shape="circle"
                  type={!isCaNhan ? 'primary' : 'default'}
                >
                  <EditOutlined />
                </Button>
              </Tooltip>
              <Divider type="vertical" />
              <Tooltip title="Chi tiết">
                <Button
                  shape="circle"
                  onClick={() => {
                    setRecord(record);
                    setVisibleViewKhaiBao(true);
                    setAllDanhSach(record);
                  }}
                  size="small"
                >
                  <EyeOutlined />
                </Button>
              </Tooltip>
              <Divider type="vertical" />
              <Tooltip title="Xóa">
                <Popconfirm
                  disabled={[EKetQuaDuyet.DUYET, EKetQuaDuyet.KHONG_DUYET].includes(
                    record.ketQuaDuyet,
                  )}
                  title="Bạn có chắc chắn muốn xóa ?"
                  onConfirm={() => deleteKhaiBaoNCKHModel(record?._id, isCaNhan, getData)}
                >
                  <Button
                    disabled={[EKetQuaDuyet.DUYET, EKetQuaDuyet.KHONG_DUYET].includes(
                      record.ketQuaDuyet,
                    )}
                    shape="circle"
                    type="primary"
                    size="small"
                  >
                    <DeleteOutlined />
                  </Button>
                </Popconfirm>
              </Tooltip>
              <Divider type="vertical" />
              <Tooltip title="Chuyển về chưa duyệt">
                <Popconfirm
                  title="Bạn có chắc chắn muốn chuyển về chưa duyệt?"
                  onConfirm={() => resetTrangThaiKhaiBaoModel(record._id, getData)}
                >
                  <Button icon={<RollbackOutlined />} shape="circle" size="small" />
                </Popconfirm>
              </Tooltip>
              <Divider type="vertical" />
              <Tooltip title="Lịch sử chỉnh sửa">
                <Button
                  onClick={() => {
                    setRecord(record);
                    setVisibleLichSuChinhSua(true);
                  }}
                  size="small"
                  shape="circle"
                  icon={<OrderedListOutlined />}
                  type="primary"
                />
              </Tooltip>
            </>
          }
        >
          <Button icon={<EditOutlined />} type="primary" />
        </Popover>
      ),
    },
    {
      title: 'Tác vụ',
      align: 'center',
      width: 80,
      fixed: 'right',
      hide: isCaNhan ? false : true,
      render: (record: KhaiBaoNCKH.Record) => {
        const isThanhVien = record.khaiBaoNCKH.danhSachThanhVien.find(
          (item) => item?.nguoiKhaiBao?.maDinhDanh === initialState?.currentUser?.ma_dinh_danh,
        )?.nguoiKhaiBao?.maDinhDanh
          ? true
          : false;
        const isNguoiKhaiBao =
          record?.vaiTroNguoiKhaiBao?.nguoiKhaiBao?.maDinhDanh ===
          initialState?.currentUser?.ma_dinh_danh;
        return (
          <Popover
            placement="left"
            content={
              <>
                <Tooltip title="Chỉnh sửa">
                  <Button
                    disabled={
                      !isNguoiKhaiBao ||
                      [EKetQuaDuyet.DUYET, EKetQuaDuyet.KHONG_DUYET]?.includes(record?.ketQuaDuyet)
                    }
                    onClick={() => {
                      setVisibleForm(true);
                      setEdit(true);
                      setRecord(record);
                      setAllDanhSach(record);
                    }}
                    size="small"
                    shape="circle"
                  >
                    <EditOutlined />
                  </Button>
                </Tooltip>

                <Divider type="vertical" />

                <Tooltip title="Xóa">
                  <Popconfirm
                    disabled={
                      !isNguoiKhaiBao ||
                      [EKetQuaDuyet.DUYET, EKetQuaDuyet.KHONG_DUYET].includes(record.ketQuaDuyet)
                    }
                    title="Bạn có chắc chắn muốn xóa ?"
                    onConfirm={() => deleteKhaiBaoNCKHModel(record?._id, isCaNhan, getData)}
                  >
                    <Button
                      disabled={
                        !isNguoiKhaiBao ||
                        [EKetQuaDuyet.DUYET, EKetQuaDuyet.KHONG_DUYET].includes(record.ketQuaDuyet)
                      }
                      shape="circle"
                      type="primary"
                      size="small"
                    >
                      <DeleteOutlined />
                    </Button>
                  </Popconfirm>
                </Tooltip>
                <Divider type="vertical" />
                <Tooltip title="Lịch sử chỉnh sửa">
                  <Button
                    onClick={() => {
                      setRecord(record);
                      setVisibleLichSuChinhSua(true);
                    }}
                    size="small"
                    shape="circle"
                    icon={<OrderedListOutlined />}
                  />
                </Tooltip>
                {/* <Divider type="vertical" />
                <Tooltip
                  title={
                    !isThanhVien || isNguoiKhaiBao
                      ? 'Không thể yêu cầu rời khỏi công trình khi bạn không là thành viên trong công trình hoặc bạn là người khai báo của công trình'
                      : 'Yêu cầu rời khỏi công trình'
                  }
                >
                  <Button
                    disabled={!isThanhVien || isNguoiKhaiBao}
                    onClick={() => {
                      setRecord(record);
                      setVisibleFormRequest(true);
                    }}
                    type="primary"
                    shape="circle"
                    size="small"
                  >
                    <CloseOutlined />
                  </Button>
                </Tooltip> */}
              </>
            }
          >
            <Button type="primary" size="small" icon={<EditOutlined />} />
          </Popover>
        );
      },
    },
  ];

  return (
    <>
      <TableBase
        rowSelection={selectionRow || !isCaNhan}
        detailRow={
          selectionRow || !isCaNhan
            ? {
                selectedRowKeys: selectionRowKey,
                onChange: (selectedRowKeys: React.Key[], selectedRows: KhaiBaoNCKH.Record[]) => {
                  setDanhSachKhaiBao(selectedRows);
                  setSelectionRowKey(selectedRowKeys);
                },
                getCheckboxProps: (record: KhaiBaoNCKH.Record) => ({
                  disabled: record.ketQuaDuyet !== EKetQuaDuyet.CHUA_DUYET,
                  name: record.ketQuaDuyet,
                }),
              }
            : undefined
        }
        hideCard={hideCard}
        otherProps={{
          size: 'small',
          scroll: { x: 1000 },
        }}
        columns={columnsFinal}
        getData={getData}
        loading={loading}
        dependencies={[page, limit, condition, recordDotKhaiBao?._id, mode]}
        modelName="khaibaonckh"
        title={props.titleTable ? <div>{props.titleTable}</div> : false}
      >
        {/* <TabTrangThai /> */}
        <FilterDotKhaiBao />
        {(isCaNhan || props.mode === true) && (
          <>
            Loại:{' '}
            <Select
              size="small"
              value={mode}
              onChange={(val) => {
                setMode(val);
              }}
              style={{ width: 150, marginRight: 8 }}
              options={Object.values(EModeKhaiBao).map((item) => ({
                value: item,
                label: MapKeyModeKhaiBao[item],
              }))}
            />
          </>
        )}
        {isCaNhan && (
          <>
            <Button
              onClick={onClickThemMoi}
              size="small"
              icon={<PlusOutlined />}
              style={{ marginRight: 8 }}
              type="primary"
            >
              Thêm mới
            </Button>
            <Dropdown
              overlay={
                <Menu onClick={onClickExport}>
                  {/* <Menu.Item key={EKetQuaDuyet.DUYET}>Duyệt</Menu.Item> */}
                  <Menu.Item key={EMauExportQLKH.CONG_TRINH_THEO_NAM}>
                    {EMauExportQLKH.CONG_TRINH_THEO_NAM}
                  </Menu.Item>
                </Menu>
              }
            >
              <Button size="small" icon={<ExportOutlined />}>
                Xuất mẫu
              </Button>
            </Dropdown>
          </>
        )}
        {/* {!isCaNhan && props?.pathImport && (
          <Dropdown
            overlay={
              <Menu
                onClick={(item: { key: string }) => {
                  if (item.key === 'Import') setVisibleFormImport(true);
                  else if (item.key === 'Download' && props.linkImport) {
                    window.open(props.linkImport);
                  } else return;
                  // window.open(
                  //   'https://apiftu.aisenote.com/documents/fileUpload-1650093510085-huong dan dien mau import.docx',
                  // );
                }}
              >
                <Menu.Item key="Import">Thực hiện Import</Menu.Item>
                <Menu.Item key="Download">Tải xuống mẫu import</Menu.Item>
                <Menu.Item key="HDSD">Tải xuống hướng dẫn điền mẫu import</Menu.Item>
              </Menu>
            }
          >
            <Button size="small" type="primary" icon={<ImportOutlined />}>
              Import dữ liệu
            </Button>
          </Dropdown>
        )} */}
        {selectionRow ||
          (!isCaNhan && danhSachKhaiBao.length ? (
            <Dropdown
              overlay={
                <Menu onClick={onClickMenu}>
                  {/* <Menu.Item key={EKetQuaDuyet.DUYET}>Duyệt</Menu.Item> */}
                  <Menu.Item key={EKetQuaDuyet.KHONG_DUYET}>Không duyệt</Menu.Item>
                  <Menu.Item key={EKetQuaDuyet.CHINH_SUA_LAI}>Yêu cầu chỉnh sửa</Menu.Item>
                </Menu>
              }
            >
              <Button
                size="small"
                style={{ marginLeft: 8 }}
                loading={loading}
                icon={<ExportOutlined />}
                type="primary"
              >
                Xử lý
              </Button>
            </Dropdown>
          ) : (
            <span />
          ))}
      </TableBase>

      {props?.pathImport && (
        <Modal
          destroyOnClose
          visible={visibleFormImport}
          footer={null}
          onCancel={() => setVisibleFormImport(false)}
          bodyStyle={{ padding: 0 }}
        >
          <FormImportData
            type={props.type}
            path={props?.pathImport ?? ''}
            title={props?.titleImport ?? ''}
          />
        </Modal>
      )}
      <Modal
        bodyStyle={{ padding: 0 }}
        width={800}
        destroyOnClose
        footer={false}
        visible={visibleFormXuLyMany}
        onCancel={() => {
          setVisibleFormXuLyMany(false);
        }}
      >
        <FormXuLy getData={getData} type={typeXuLy} isMany />
      </Modal>
      <Drawer
        bodyStyle={{ padding: 0 }}
        width={800}
        destroyOnClose
        footer={false}
        visible={visibleForm}
        onClose={() => {
          setVisibleForm(false);
        }}
      >
        {Form()}
        <CloseOutlined
          onClick={() => {
            setVisibleForm(false);
          }}
          style={{ position: 'absolute', top: 24, right: 24, cursor: 'pointer' }}
        />
      </Drawer>
      <Modal
        bodyStyle={{ padding: 12 }}
        width={1000}
        title={typeList ? ETitleTypeList[typeList] : ''}
        destroyOnClose
        footer={
          <Button type="primary" onClick={onCancelList}>
            OK
          </Button>
        }
        visible={visibleList}
        onCancel={onCancelList}
      >
        {typeList === 'ThanhVien' && <TableThanhVien mode="view" type={props.type} />}
        {typeList === 'MinhChung' && <TableMinhChung mode="view" />}
        {typeList === 'SinhVien' && <TableSinhVienNCKH mode="view" />}
      </Modal>
      <Modal
        bodyStyle={{ paddingTop: 8 }}
        destroyOnClose
        title="Chi tiết"
        width="1000px"
        footer={false}
        open={visibleViewKhaiBao}
        onCancel={() => setVisibleViewKhaiBao(false)}
      >
        {props.type === ELoaiCongTrinhKhoaHoc.HUONG_DAN_NCS && (
          <ViewHuongDanNCS getData={getData} />
        )}
        {props.type === ELoaiCongTrinhKhoaHoc.BAI_BAO_KHOA_HOC && (
          <ViewBaiBaoKhoaHoc getData={getData} />
        )}
        {props.type === ELoaiCongTrinhKhoaHoc.HOI_THAO_KHOA_HOC && (
          <ViewBaiVietHoiThaoKhoaHoc getData={getData} />
        )}
        {props.type === ELoaiCongTrinhKhoaHoc.DE_TAI_NHIEM_VU_KHCN && (
          <ViewDeTai getData={getData} />
        )}
        {props.type === ELoaiCongTrinhKhoaHoc.BANG_SANG_CHE && (
          <ViewBangSangChe getData={getData} />
        )}
        {props.type === ELoaiCongTrinhKhoaHoc.GIAO_TRINH_SACH_CHUONG_SACH && (
          <ViewBienSoanSach getData={getData} />
        )}
        {props.type === ELoaiCongTrinhKhoaHoc.TAC_PHAM_THANH_TICH && (
          <ViewTacPhamThanhTich getData={getData} />
        )}
      </Modal>
      <Modal
        destroyOnClose
        footer={
          <Button type="primary" onClick={onCancelTinhGio}>
            OK
          </Button>
        }
        title="Quy đổi giờ"
        width={1100}
        visible={visibleTinhGio}
        onCancel={onCancelTinhGio}
      >
        <TableQuyDoiGioNCKH />
      </Modal>
      <Modal
        open={visibleFormRequest}
        onCancel={onCancelFormRequest}
        footer={false}
        bodyStyle={{ padding: 0 }}
      >
        <FormYeuCauThamGia getData={getData} type={ETypeRequestThanhVien.ROI_KHOI} />
      </Modal>
      <Modal
        width={350}
        open={visibleFormExport}
        onCancel={() => {
          setVisibleFormExport(false);
        }}
        footer={false}
        title="Xuất mẫu thống kê công trình NCKH theo năm"
      >
        <FormExportThongKeCongTrinhTheoNam typeExport={typeExport} />
      </Modal>
      <Modal
        destroyOnClose
        width={1000}
        open={visibleLichSuChinhSua}
        onCancel={onCancelLichSuChinhSua}
        footer={
          <Button type="primary" onClick={onCancelLichSuChinhSua}>
            OK
          </Button>
        }
        title="Lịch sử chỉnh sửa"
      >
        <TableLichSuChinhSua />
      </Modal>
    </>
  );
};

export default KhaiBaoNCKHComponent;
