import { useModel } from '@@/plugin-model/useModel';
import React, { useEffect, useState } from 'react';
import {
  Button,
  Checkbox,
  Col,
  DatePicker,
  Descriptions,
  Divider,
  Form,
  Input,
  InputNumber,
  message,
  Modal,
  Popconfirm,
  Popover,
  Progress,
  Row,
  Select,
  Spin,
  Statistic,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import {
  CheckOutlined,
  CloseOutlined,
  CloudUploadOutlined,
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  PrinterOutlined,
} from '@ant-design/icons';
import type { IColumn } from '@/utils/interfaces';
import TableBase from '@/components/Table';
import FormThemMoi from './components/formThemMoi';
import moment from 'moment';
import {
  changeTrangThaiLuanAn,
  deleteLuanAn,
  deleteLuanAnSinhVien,
  editSetting,
  exportLuanVan,
  getDotSinhVienAll,
  nopTaiLieu,
} from '../../../services/QuanLyThuVien/quanlythuvien';
import fileDownload from 'js-file-download';
import { useAccess } from '@@/plugin-access/access';
import rules from '@/utils/rules';
import Upload from '@/components/Upload/UploadMultiFile';
import { QUAN_LY_THU_VIEN } from '@/pages/QuanLyThuVien/Enum';
import _ from 'lodash';
import { renderFileListUrlWithName } from '@/utils/utils';
import {
  buildUpLoadFile,
  clearAllInterval,
  countProcess,
  handleRedirectFile,
  renderColor,
} from '@/pages/QuanLyThuVien/Until';

const QuanLyLuanVan = () => {
  const {
    getLuanVanModel,
    getLuanVanSinhVienModel,
    condition,
    setCondition,
    page,
    limit,
    loading,
    setRecord,
    setEdit,
    setPage,
    setVisibleForm,
    danhSach,
  } = useModel('quanlyluanvan');
  const {
    getAllDotModel,
    getAllChuyenNganhModel,
    dataAllChuyenNganh,
    getAllDotSinhVienModel,
    dataAllDot,
    getAllDotFillterModel,
    dataAllDotFillter,
    getSettingLuuChieu,
    dataSetting: dataSettingModel,
  } = useModel('quanlydot');
  const { getDanhSachDotModel } = useModel('danhsachdot');
  const [visible, setVisible] = useState<boolean>(false);
  const [dataView, setDataView] = useState<IThuVien.RecordLuanVan>();
  const [visibleSoLuuChieu, setVisibleSoLuuChieu] = useState<boolean>(false);
  const [visibleBoLoc, setVisibleBoLoc] = useState<boolean>(false);
  const [visibleUpBai, setVisibleUpBai] = useState<boolean>(false);
  const [loadingNopBai, setLoadingNopBai] = useState<boolean>(false);
  const [processPercent, setProcessPercent] = useState<number>(0);
  const [dataUpBai, setDataUpBai] = useState<any>();
  const [dataLuuChieu, setDataLuuChieu] = useState<any>();
  const access = useAccess();
  const { RangePicker } = DatePicker;
  const { Countdown } = Statistic;
  const { conditionNguoiDungCuThe, getUserMetaDataFilterModel, setConditionNguoiDungCuThe } =
    useModel('user');
  const [currentDot, setCurrentDot] = useState<any>();
  const handleGetCurrentDot = async () => {
    try {
      const res = await getDotSinhVienAll({ cond: { loai: 'Luận văn' } });
      if (res) {
      }
    } catch (e) {
      console.log(e);
    }
  };
  useEffect(() => {
    setDataSetting(dataSettingModel);
  }, [dataSettingModel]);
  useEffect(() => {
    if (!access.sinhVien) {
      getUserMetaDataFilterModel(1, 10);
    }
  }, [conditionNguoiDungCuThe]);
  const onCell = (recordLuanAn: IThuVien.RecordLuanVan) => ({
    onClick: () => {
      setDataView(recordLuanAn);
      setVisible(true);
    },
    style: { cursor: 'pointer' },
  });
  useEffect(() => {
    if (!access?.sinhVien) {
      getAllDotModel({
        loai: 'Luận văn',
        // trangThai: true,
        // thoiGianBatDau: { $lte: moment().toISOString() },
        // thoiGianKetThuc: { $gte: moment().toISOString() },
      });
      getAllDotFillterModel({
        loai: 'Luận văn',
      });
    } else {
      getAllDotSinhVienModel({
        loai: 'Luận văn',
        trangThai: true,
        // thoiGianBatDau: { $lte: moment().toISOString() },
        // thoiGianKetThuc: { $gte: moment().toISOString() },
      });
    }
    getAllChuyenNganhModel();
    return () => {
      setConditionNguoiDungCuThe({});
    };
  }, []);
  const handleDuyet = async (
    id: string,
    soLuuChieu: string,
    trangThai: string,
    recordVal?: any,
  ) => {
    // if ((soLuuChieu && soLuuChieu !== '') || trangThai === 'Từ chối') {
    try {
      const data =
        trangThai === 'Từ chối'
          ? {
              trangThai: trangThai,
            }
          : {
              soLuuChieu: soLuuChieu,
              trangThai: trangThai,
            };
      const res = await changeTrangThaiLuanAn(id, data);
      if (res) {
        if (trangThai === 'Đã duyệt') {
          message.success('Duyệt luận văn thành công');
        } else {
          message.success('Từ chối luận văn thành công');
        }
        getLuanVanModel('Luận văn');
        getSettingLuuChieu(QUAN_LY_THU_VIEN.SO_LUU_CHIEU_LUAN_VAN);
        setVisibleSoLuuChieu(false);
      }
    } catch (e) {
      console.log(e);
    }
    // } else {
    //   const obj = { id: id, trangThai: trangThai, maLuuChieu: recordVal?.idDot?.maLuuChieu };
    //   setDataLuuChieu(obj);
    //   setVisibleSoLuuChieu(true);
    // }
  };
  const handleExport = async (recordval: any) => {
    try {
      const res = await exportLuanVan(recordval?._id ?? '').then((response) => {
        if (response?.data) {
          fileDownload(
            response?.data,
            `Bien_ban_luan_van_khoa_luan_${recordval?.soLuuChieu}-${
              recordval?.hoTenTacGia ?? ''
            }.docx`,
          );
        }
      });
    } catch (e) {
      console.log(e);
    }
  };
  const handleEdit = async (recordVal: IThuVien.RecordLuanAn) => {
    console.log('recoprs', recordVal);
    const obj = { ...recordVal };
    if (recordVal?.urlTaiLieuMinhChung) {
      obj.urlTaiLieuMinhChungView = await handleRedirectFile(recordVal?.urlTaiLieuMinhChung, true);
    }
    if (recordVal?.urlTaiLieu) {
      obj.urlTaiLieuView = await handleRedirectFile(recordVal?.urlTaiLieu, true);
    }
    if (recordVal?.urlTomTat) {
      obj.urlTomTatView = await handleRedirectFile(recordVal?.urlTomTat, true);
    }
    setRecord(obj);
    setEdit(true);
    setVisibleForm(true);
  };
  const handleUpBai = async (recordVal: IThuVien.RecordLuanAn) => {
    console.log('recoprs', recordVal);
    const obj = { ...recordVal };
    if (recordVal?.urlTaiLieuMinhChung) {
      obj.urlTaiLieuMinhChungView = await handleRedirectFile(recordVal?.urlTaiLieuMinhChung, true);
    }
    if (recordVal?.urlTaiLieu) {
      obj.urlTaiLieuView = await handleRedirectFile(recordVal?.urlTaiLieu, true);
    }
    if (recordVal?.urlTomTat) {
      obj.urlTomTatView = await handleRedirectFile(recordVal?.urlTomTat, true);
    }
    setDataUpBai(obj);
    setVisibleUpBai(true);
  };
  const handleDel = async (id: string) => {
    if (!access?.sinhVien) {
      try {
        const res = await deleteLuanAn(id);
        if (res) {
          message.success('Xóa luận văn thành công');
          setPage(1);
          getLuanVanModel('Luận văn');
        }
      } catch (e) {
        console.log(e);
      }
    } else {
      try {
        const res = await deleteLuanAnSinhVien(id);
        if (res) {
          message.success('Xóa luận văn thành công');
          getLuanVanSinhVienModel('Luận văn');
        }
      } catch (e) {
        console.log(e);
      }
    }
  };
  const isDisableDot = (recordVal: any) => {
    let check = true;
    if (recordVal?.idDot?.trangThai) {
      if (
        moment(recordVal?.idDot?.thoiGianBatDau).isBefore(moment()) &&
        moment(recordVal?.idDot?.thoiGianKetThuc).isAfter(moment())
      ) {
        check = false;
      }
    }
    return check;
  };
  const renderLast = (recordVal: any) => {
    if (!access?.sinhVien) {
      return (
        <React.Fragment>
          <Popover
            placement="left"
            content={
              <>
                <Tooltip title="Xem chi tiết">
                  <Button
                    onClick={() => {
                      setDataView(recordVal);
                      setVisible(true);
                    }}
                    shape="circle"
                    type="primary"
                    icon={<EyeOutlined />}
                  />
                </Tooltip>
                <Divider type="vertical" />
                <Tooltip title="Chỉnh sửa">
                  <Button
                    disabled={
                      recordVal?.trangThai === 'Đã duyệt' || recordVal?.trangThai === 'Từ chối'
                    }
                    type="default"
                    shape="circle"
                    icon={<EditOutlined />}
                    onClick={() => handleEdit(recordVal)}
                    title="Chỉnh sửa"
                  />
                </Tooltip>

                <Divider type="vertical" />

                <Popconfirm
                  // disabled={!checkAllow('THAO_TAC_XOA_KHAO_SAT')}
                  disabled={recordVal?.trangThai !== 'Chờ xử lý'}
                  title="Bạn có chắc duyệt?"
                  onConfirm={() =>
                    handleDuyet(recordVal._id, recordVal?.soLuuChieu ?? '', 'Đã duyệt', recordVal)
                  }
                >
                  <Button
                    // disabled={!checkAllow('THAO_TAC_XOA_KHAO_SAT')}
                    disabled={recordVal?.trangThai !== 'Chờ xử lý'}
                    type="default"
                    shape="circle"
                    icon={<CheckOutlined />}
                    title="Duyệt"
                  />
                </Popconfirm>
                <Divider type="vertical" />

                <Popconfirm
                  // disabled={!checkAllow('THAO_TAC_XOA_KHAO_SAT')}
                  disabled={recordVal?.trangThai !== 'Chờ xử lý'}
                  title="Bạn có chắc từ chối?"
                  onConfirm={() =>
                    handleDuyet(recordVal._id, recordVal?.soLuuChieu ?? '', 'Từ chối', recordVal)
                  }
                >
                  <Button
                    // disabled={!checkAllow('THAO_TAC_XOA_KHAO_SAT')}
                    disabled={recordVal?.trangThai !== 'Chờ xử lý'}
                    type="default"
                    shape="circle"
                    icon={<CloseOutlined />}
                    title="Từ chối"
                  />
                </Popconfirm>
                <Divider type="vertical" />

                <Tooltip title="Xuất giấy biên nhận">
                  <Button
                    // disabled={!checkAllow('THAO_TAC_XOA_KHAO_SAT')}
                    disabled={recordVal?.trangThai !== 'Đã duyệt'}
                    type="default"
                    shape="circle"
                    icon={<PrinterOutlined />}
                    // title="Export giấy biên nhận"
                    onClick={() => handleExport(recordVal)}
                  />
                </Tooltip>
                <Divider type="vertical" />
                <Tooltip title="Xóa">
                  <Popconfirm
                    disabled={recordVal?.trangThai === 'Đã duyệt'}
                    title="Bạn có chắc muốn xóa?"
                    onConfirm={() => handleDel(recordVal._id)}
                  >
                    <Button
                      disabled={recordVal?.trangThai === 'Đã duyệt'}
                      type="primary"
                      danger
                      shape="circle"
                      icon={<DeleteOutlined />}
                      title="Xóa"
                    />
                  </Popconfirm>
                </Tooltip>
              </>
            }
          >
            <Button type="primary" icon={<EditOutlined />} />
          </Popover>
        </React.Fragment>
      );
    } else {
      return (
        <>
          <Tooltip title="Xem chi tiết">
            <Button
              onClick={() => {
                setDataView(recordVal);
                setVisible(true);
              }}
              shape="circle"
              type="primary"
              icon={<EyeOutlined />}
            />
          </Tooltip>
          <Divider type="vertical" />
          <Tooltip
            title={`${isDisableDot(recordVal) ? 'Ngoài thời gian nộp tài liệu' : 'Nộp tài liệu'}`}
          >
            <Button
              // disabled={!canEdit || !checkAllow('THAO_TAC_SUA_KHAO_SAT')}
              disabled={
                recordVal?.trangThai === 'Từ chối' ||
                recordVal?.trangThai === 'Đã duyệt' ||
                isDisableDot(recordVal)
              }
              type="default"
              shape="circle"
              icon={<CloudUploadOutlined />}
              onClick={() => handleUpBai(recordVal)}
              // title="Chỉnh sửa"
            />
          </Tooltip>
          {/*<Divider type="vertical" />*/}
          {/*<Tooltip title="Chỉnh sửa">*/}
          {/*  <Button*/}
          {/*    // disabled={!canEdit || !checkAllow('THAO_TAC_SUA_KHAO_SAT')}*/}
          {/*    disabled={recordVal?.trangThai !== 'Chờ xử lý'}*/}
          {/*    type="default"*/}
          {/*    shape="circle"*/}
          {/*    icon={<EditOutlined />}*/}
          {/*    onClick={() => handleEdit(recordVal)}*/}
          {/*    // title="Chỉnh sửa"*/}
          {/*  />*/}
          {/*</Tooltip>*/}
          {/*<Divider type="vertical" />*/}
          {/*<Tooltip title="Xóa">*/}
          {/*  <Popconfirm*/}
          {/*    // disabled={!checkAllow('THAO_TAC_XOA_KHAO_SAT')}*/}
          {/*    disabled={recordVal?.trangThai !== 'Chờ xử lý'}*/}
          {/*    title="Bạn có chắc muốn xóa?"*/}
          {/*    onConfirm={() => handleDel(recordVal._id)}*/}
          {/*  >*/}
          {/*    <Button*/}
          {/*      // disabled={!checkAllow('THAO_TAC_XOA_KHAO_SAT')}*/}
          {/*      disabled={recordVal?.trangThai !== 'Chờ xử lý'}*/}
          {/*      type="default"*/}
          {/*      shape="circle"*/}
          {/*      icon={<DeleteOutlined />}*/}
          {/*      title="Xóa"*/}
          {/*    />*/}
          {/*  </Popconfirm>*/}
          {/*</Tooltip>*/}
        </>
      );
    }
  };
  const columns: IColumn<IThuVien.RecordLuanVan>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
      onCell,
    },
    {
      title: 'Số lưu chiểu',
      dataIndex: 'soLuuChieu',
      align: 'center',
      width: 150,
      search: 'search',
      hide: access?.sinhVien,
      onCell,
    },
    {
      title: 'Mã học viên',
      dataIndex: 'maDinhDanh',
      align: 'center',
      width: 180,
      search: 'search',
      onCell,
    },
    {
      title: 'Họ và tên tác giả',
      dataIndex: 'hoTenTacGia',
      align: 'center',
      width: 180,
      search: 'search',
      onCell,
    },
    {
      title: 'Ngày sinh',
      dataIndex: 'ngaySinh',
      align: 'center',
      width: 150,
      onCell,
      render: (val) => {
        return <>{val ? moment(val).format('DD/MM/YYYY') : 'Không có'}</>;
      },
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'soDienThoai',
      align: 'center',
      search: 'search',
      width: 150,
      onCell,
    },
    {
      title: 'Tên đề tài',
      dataIndex: 'ten',
      align: 'center',
      search: 'search',
      width: 200,
      onCell,
      render: (val) => {
        return (
          <Typography.Paragraph
            ellipsis={{ rows: 2, expandable: true, symbol: <span>Xem tiếp</span> }}
          >
            {val}
          </Typography.Paragraph>
        );
      },
    },
    {
      title: 'Người hướng dẫn',
      dataIndex: 'nguoiHuongDan',
      align: 'center',
      search: 'search',
      width: 150,
      onCell,
    },
    {
      title: 'Tài liệu toàn bộ đề tài',
      dataIndex: 'urlTaiLieu',
      align: 'center',
      width: 150,
      render: (val) => {
        return (
          <>
            {val ? (
              <a
                className=""
                rel="noreferrer"
                onClick={() => {
                  handleRedirectFile(val);
                }}
              >
                Xem tài liệu
              </a>
            ) : (
              'Chưa nộp'
            )}
          </>
        );
      },
    },
    {
      title: 'Tài liệu tóm tắt đề tài',
      dataIndex: 'urlTomTat',
      align: 'center',
      width: 150,
      render: (val) => {
        return (
          <>
            {val ? (
              <a
                className=""
                rel="noreferrer"
                onClick={() => {
                  handleRedirectFile(val);
                }}
              >
                Xem tài liệu
              </a>
            ) : (
              'Chưa nộp'
            )}
          </>
        );
      },
    },
    {
      title: 'Tài liệu minh chứng đề tài',
      dataIndex: 'urlTaiLieuMinhChung',
      align: 'center',
      width: 150,
      render: (val) => {
        return (
          <>
            {val ? (
              <a
                className=""
                rel="noreferrer"
                onClick={() => {
                  handleRedirectFile(val);
                }}
              >
                Xem tài liệu
              </a>
            ) : (
              'Chưa nộp'
            )}
          </>
        );
      },
    },
    {
      title: 'Thời gian nộp',
      dataIndex: 'thoiGianNop',
      align: 'center',
      width: 150,
      onCell,
      render: (val) => {
        return <>{val ? moment(val).format('DD/MM/YYYY') : 'Không có'}</>;
      },
    },
    {
      title: 'Chức danh',
      dataIndex: 'chucDanh',
      align: 'center',
      search: 'search',
      width: 150,
      onCell,
    },
    {
      title: 'Nơi công tác',
      dataIndex: 'noiCongTac',
      align: 'center',
      search: 'search',
      width: 150,
      onCell,
    },
    {
      title: 'Học vị',
      dataIndex: 'hocVi',
      align: 'center',
      width: 150,
      onCell,
    },
    {
      title: 'Chuyên ngành',
      dataIndex: 'chuyenNganh',
      align: 'center',
      width: 180,
      onCell,
    },
    {
      title: 'Mã chuyên ngành',
      dataIndex: 'maChuyenNganh',
      align: 'center',
      search: 'search',
      width: 180,
      onCell,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      align: 'center',
      fixed: 'right',
      width: 150,
      onCell,
      render: (val) => {
        return <Tag color={renderColor(val)}>{val}</Tag>;
      },
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 220,
      fixed: 'right',
      render: renderLast,
    },
  ];
  const onChangeDate = (val: any) => {
    setPage(1);
    if (val) {
      setCondition({
        ...condition,
        thoiGianNop: {
          $lte: moment(val[1]).endOf('day').toDate(),
          $gte: moment(val[0]).startOf('day').toDate(),
        },
      });
    } else {
      delete condition.thoiGianNop;
      setCondition({ ...condition });
    }
  };
  const handleChangeChuyenNganh = (val: any) => {
    setPage(1);
    if (val) {
      setCondition({ ...condition, chuyenNganh: val });
    } else {
      delete condition.chuyenNganh;
      setCondition({ ...condition });
    }
  };
  const handleChangeTrangThai = (val: any) => {
    setPage(1);
    if (val) {
      setCondition({ ...condition, trangThai: val });
    } else {
      delete condition.trangThai;
      setCondition({ ...condition });
    }
  };
  const handleChangeDot = (val: any) => {
    setPage(1);
    if (val) {
      setCondition({ ...condition, idDot: val });
    } else {
      delete condition.idDot;
      setCondition({ ...condition });
    }
  };
  const renderStatus = (val: any) => {
    return <Tag color={renderColor(val)}>{val}</Tag>;
  };

  const titleDot = (
    <>
      {access?.sinhVien && danhSach && danhSach.length > 0 ? (
        <div style={{ textAlign: 'center', marginBottom: '8px' }}>
          <h1 style={{ color: '#007EB9' }}>Tên đợt: {danhSach?.[0]?.idDot?.tenDot}</h1>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <span>
              Thời gian : {moment(danhSach?.[0]?.idDot?.thoiGianBatDau).format('DD/MM/YYYY')}
            </span>{' '}
            - <span>{moment(danhSach?.[0]?.idDot?.thoiGianKetThuc).format('DD/MM/YYYY')}</span>
            <span>
              {moment(danhSach?.[0]?.idDot?.thoiGianKetThuc).isAfter(moment()) &&
                moment(danhSach?.[0]?.idDot?.thoiGianBatDau).isBefore(moment()) && (
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      marginLeft: 8,
                    }}
                  >
                    <span>(</span>
                    <p
                      style={{
                        color: '#007EB9',
                        marginBottom: 0,
                        marginRight: 8,
                        fontSize: '16px',
                      }}
                    >
                      Còn lại:
                    </p>
                    <Countdown
                      valueStyle={{ fontSize: 16 }}
                      value={moment(danhSach?.[0]?.idDot?.thoiGianKetThuc).unix() * 1000}
                      // onFinish={() => setUpdateTrangThai('finish')}
                      format="D Ngày H Giờ m Phút s giây )"
                    />
                  </div>
                )}
            </span>
          </div>
          {danhSach?.[0]?.idDot?.ghiChu && danhSach?.[0]?.idDot?.ghiChu !== '' && (
            <div>Ghi chú: {danhSach?.[0]?.idDot?.ghiChu}</div>
          )}
        </div>
      ) : (
        <>
          <h1 style={{ color: '#007EB9', textAlign: 'center' }}>Hiện đang chưa có đợt nào</h1>
        </>
      )}
      Danh sách luận văn
    </>
  );
  // const buildUpLoadFile = async (values: any, name: string, name2: string) => {
  //   if (values?.[name]?.fileList?.[0]?.originFileObj) {
  //     const response = await uploadFileAndExportPdf({
  //       file: values?.[name]?.fileList?.[0]?.originFileObj,
  //       filename: values?.[name]?.fileList?.[0]?.name?.split('.')?.[0] ?? 'fileName',
  //       public: true,
  //     });
  //     // return {
  //     //   ...response?.data?.data?.urlPdf,
  //     //   _id: response?.data?.data?.file?.id,
  //     // };
  //     return response?.data?.data?.urlPdf;
  //   } else return values?.[name]?.fileList?.[0]?.url ? {} : {};
  // };
  const [dataSetting, setDataSetting] = useState<number>(0);
  // const getSettingLuuChieu = async () => {
  //   try {
  //     const res = await getSetting(QUAN_LY_THU_VIEN.SO_LUU_CHIEU_LUAN_VAN);
  //     if (res) {
  //       setDataSetting(res?.data?.value ?? 0);
  //     }
  //   } catch (e) {
  //     console.log(e);
  //   }
  // };
  useEffect(() => {
    getSettingLuuChieu(QUAN_LY_THU_VIEN.SO_LUU_CHIEU_LUAN_VAN);
  }, []);
  const editSettingLuuChieu = async (data: any) => {
    const res = await editSetting(QUAN_LY_THU_VIEN.SO_LUU_CHIEU_LUAN_VAN, data);
    if (res) {
      message.success('Cập nhập số lưu chiểu thành công');
      getSettingLuuChieu(QUAN_LY_THU_VIEN.SO_LUU_CHIEU_LUAN_VAN);
    }
  };
  const debouncedChangeMa = _.debounce((value) => {
    console.log('vv', value);
    const obj = {
      value: +value,
    };
    editSettingLuuChieu(obj);
  }, 1500);
  const changeMa = (val: any) => {
    setDataSetting(val);
  };
  const handleSaveLuuChieu = () => {
    const obj = {
      value: +dataSetting,
    };
    editSettingLuuChieu(obj);
  };
  const titleAdmin = (
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <div>Quản lý luận văn</div>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ marginBottom: 0, flexShrink: 0, marginRight: '8px' }}>
          Số lưu chiểu hiện tại:
        </div>
        <InputNumber
          addonBefore="LV-"
          style={{ width: '110px', fontWeight: 600, fontSize: 14, marginLeft: 10, marginRight: 10 }}
          onChange={changeMa}
          value={dataSetting}
        />
        <Popconfirm
          title="Bạn có chắc chắn lưu?"
          onConfirm={() => {
            handleSaveLuuChieu();
          }}
          okText="Đồng ý"
          cancelText="Đóng"
        >
          <Button
            type="primary"
            // onClick={() => {
            //   handleSaveLuuChieu();
            // }}
          >
            Lưu
          </Button>
        </Popconfirm>
      </div>
    </div>
  );
  const loadingProcess = (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <Progress type="circle" percent={processPercent} strokeColor={'#007EB9'} />
    </div>
  );
  return (
    <>
      <TableBase
        otherProps={{ size: 'small' }}
        modelName={'quanlyluanvan'}
        columns={columns}
        getData={() => {
          if (access.sinhVien) {
            return getLuanVanSinhVienModel(QUAN_LY_THU_VIEN.LUAN_VAN);
          } else {
            return getLuanVanModel(QUAN_LY_THU_VIEN.LUAN_VAN);
          }
        }}
        loading={loading}
        dependencies={[page, limit, condition]}
        hascreate={false}
        Form={FormThemMoi}
        title={access?.sinhVien ? titleDot : titleAdmin}
        formType={'Drawer'}
        widthDrawer={'60%'}
      >
        {!access?.sinhVien ? (
          // <Button icon={<FunnelPlotOutlined />} onClick={() => setVisibleBoLoc(true)}>
          //   Bộ lọc
          // </Button>
          <>
            Thời gian nộp:{' '}
            <RangePicker
              size={'small'}
              onChange={onChangeDate}
              allowClear
              style={{ width: '180px', marginRight: '16px' }}
            />
            Đợt nhận:{' '}
            <Select
              size={'small'}
              placeholder={'Tất cả'}
              allowClear
              style={{ width: '130px', marginRight: '16px' }}
              onChange={handleChangeDot}
              options={dataAllDotFillter?.map((val: { _id: any; tenDot: any }) => {
                return {
                  value: val?._id,
                  label: val?.tenDot,
                };
              })}
            />
            Chuyên ngành:{' '}
            <Select
              size={'small'}
              placeholder={'Tất cả'}
              allowClear
              style={{ width: '130px', marginRight: '16px' }}
              onChange={handleChangeChuyenNganh}
              options={dataAllChuyenNganh?.map(
                (val: { ma_chuyen_nganh: any; ten_chuyen_nganh: any }) => {
                  return {
                    value: val.ma_chuyen_nganh,
                    label: val.ten_chuyen_nganh,
                  };
                },
              )}
            />
            Trạng thái:{' '}
            <Select
              size={'small'}
              placeholder={'Tất cả'}
              allowClear
              style={{ width: '130px', marginRight: '16px' }}
              onChange={handleChangeTrangThai}
              options={[
                {
                  value: 'Chờ xử lý',
                  label: 'Chờ xử lý',
                },
                {
                  value: 'Đã duyệt',
                  label: 'Đã duyệt',
                },
                {
                  value: 'Từ chối',
                  label: 'Từ chối',
                },
                {
                  value: 'Chưa nộp',
                  label: 'Chưa nộp',
                },
              ]}
            />
          </>
        ) : (
          <>
            {/*Thời gian nộp:{' '}*/}
            {/*<RangePicker onChange={onChangeDate} allowClear style={{ marginRight: '16px' }} />*/}
          </>
        )}
      </TableBase>
      <Modal
        title="Xem chi tiết"
        visible={visible}
        width={'70%'}
        onOk={() => {
          setVisible(false);
        }}
        onCancel={() => {
          setVisible(false);
        }}
      >
        <Descriptions
          bordered
          column={{ xxl: 2, xl: 2, lg: 2, md: 2, sm: 2, xs: 1 }}
          labelStyle={{ fontWeight: 600 }}
        >
          <Descriptions.Item label="Tên đề tài" span={24}>
            {dataView?.ten ?? ''}
          </Descriptions.Item>
          <Descriptions.Item label="Nơi công tác" span={24}>
            {dataView?.noiCongTac ?? ''}
          </Descriptions.Item>
          <Descriptions.Item label="Người hướng dẫn">
            {dataView?.nguoiHuongDan ?? ''}
          </Descriptions.Item>
          <Descriptions.Item label="Số lưu chiểu">{dataView?.soLuuChieu ?? ''}</Descriptions.Item>
          <Descriptions.Item label="Mã học viên">{dataView?.maDinhDanh ?? ''}</Descriptions.Item>
          <Descriptions.Item label="Họ tên tác giả">
            {dataView?.hoTenTacGia ?? ''}
          </Descriptions.Item>
          <Descriptions.Item label="Ngày sinh">
            {dataView?.ngaySinh ? moment(dataView?.ngaySinh).format('DD/MM/YYYY') : 'Không có'}
          </Descriptions.Item>
          <Descriptions.Item label="Số điện thoại">{dataView?.soDienThoai ?? ''}</Descriptions.Item>
          <Descriptions.Item label="Tên đợt">{dataView?.idDot?.tenDot ?? ''}</Descriptions.Item>
          <Descriptions.Item label="Trạng thái">
            {renderStatus(dataView?.trangThai)}
          </Descriptions.Item>
          <Descriptions.Item label="Thời gian nộp">
            {moment(dataView?.thoiGianNop).format('DD/MM/YYYY')}
          </Descriptions.Item>
          <Descriptions.Item label="Chức danh">{dataView?.chucDanh ?? ''}</Descriptions.Item>
          <Descriptions.Item label="Học vị">{dataView?.hocVi ?? ''}</Descriptions.Item>
          <Descriptions.Item label="Chuyên ngành">{dataView?.chuyenNganh ?? ''}</Descriptions.Item>
          <Descriptions.Item label="Mã chuyên ngành">
            {dataView?.maChuyenNganh ?? ''}
          </Descriptions.Item>
          <Descriptions.Item label="Tài liệu toàn bộ đề tài">
            {dataView?.urlTaiLieu ? (
              <a
                className=""
                rel="noreferrer"
                onClick={() => {
                  handleRedirectFile(dataView?.urlTaiLieu);
                }}
              >
                Xem tài liệu
              </a>
            ) : (
              'Chưa nộp'
            )}
          </Descriptions.Item>
          <Descriptions.Item label="Tài liệu tóm tắt đề tài">
            {dataView?.urlTomTat ? (
              <a
                className=""
                rel="noreferrer"
                onClick={() => {
                  handleRedirectFile(dataView?.urlTomTat);
                }}
              >
                Xem tài liệu
              </a>
            ) : (
              'Chưa nộp'
            )}
          </Descriptions.Item>
          <Descriptions.Item label="Tài liệu minh chứng đề tài">
            {dataView?.urlTaiLieuMinhChung ? (
              <a
                className=""
                rel="noreferrer"
                onClick={() => {
                  handleRedirectFile(dataView?.urlTaiLieuMinhChung);
                }}
              >
                Xem tài liệu
              </a>
            ) : (
              'Chưa nộp'
            )}
          </Descriptions.Item>
        </Descriptions>
      </Modal>
      <Modal
        title="Nhập số lưu chiểu"
        visible={visibleSoLuuChieu}
        destroyOnClose
        onOk={() => setVisibleSoLuuChieu(false)}
        onCancel={() => setVisibleSoLuuChieu(false)}
        footer={null}
      >
        <Form
          onFinish={(val: any) => {
            handleDuyet(dataLuuChieu.id, val.soLuuChieu, dataLuuChieu.trangThai).then(() => {});
          }}
        >
          <Form.Item
            label="Nhập mã lưu chiểu"
            name={'soLuuChieu'}
            rules={[...rules.required]}
            initialValue={dataLuuChieu?.maLuuChieu}
          >
            <Input />
          </Form.Item>
          <Form.Item>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <Button type="primary" htmlType={'submit'}>
                Xác nhận
              </Button>
            </div>
          </Form.Item>
        </Form>
      </Modal>
      <Modal
        title="Bộ lọc"
        visible={visibleBoLoc}
        onOk={() => setVisibleBoLoc(false)}
        onCancel={() => setVisibleBoLoc(false)}
        footer={null}
      >
        <Form
          layout={'vertical'}
          onFinish={(val: any) => {
            setPage(1);
            let cond = { ...condition };
            if (val.timeNop) {
              cond = {
                ...condition,
                thoiGianNop: {
                  $lte: moment(val.timeNop[1]).endOf('day').toDate(),
                  $gte: moment(val.timeNop[0]).startOf('day').toDate(),
                },
              };
            } else {
              delete cond.thoiGianNop;
            }
            if (val.dotNhan) {
              cond = {
                ...condition,
                idDot: val.dotNhan,
              };
            } else {
              delete cond.idDot;
            }

            if (val.chuyenNganh) {
              cond = {
                ...condition,
                chuyenNganh: val.chuyenNganh,
              };
            } else {
              delete cond.chuyenNganh;
            }
            if (val.trangThai) {
              cond = {
                ...condition,
                trangThai: val.trangThai,
              };
            } else {
              delete cond.trangThai;
            }
            setCondition(cond);
            setVisibleBoLoc(false);
          }}
        >
          <Row gutter={[8, 8]}>
            <Col span={12}>
              <Form.Item label={'Thời gian nộp'} name={'timeNop'}>
                <RangePicker
                  // onChange={onChangeDate}
                  allowClear
                  style={{ width: '100%', marginRight: '16px' }}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label={'Đợt nhận'} name={'dotNhan'}>
                <Select
                  placeholder={'Tất cả'}
                  allowClear
                  style={{ width: '100%', marginRight: '16px' }}
                  // onChange={handleChangeDot}
                  options={dataAllDotFillter?.map((val: { _id: any; tenDot: any }) => {
                    return {
                      value: val?._id,
                      label: val?.tenDot,
                    };
                  })}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label={'Chuyên ngành'} name={'chuyenNganh'}>
                <Select
                  placeholder={'Tất cả'}
                  allowClear
                  style={{ width: '100%', marginRight: '16px' }}
                  // onChange={handleChangeChuyenNganh}
                  options={dataAllChuyenNganh?.map(
                    (val: { ma_chuyen_nganh: any; ten_chuyen_nganh: any }) => {
                      return {
                        value: val.ma_chuyen_nganh,
                        label: val.ten_chuyen_nganh,
                      };
                    },
                  )}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label={'Trạng thái'} name={'trangThai'}>
                <Select
                  placeholder={'Tất cả'}
                  allowClear
                  style={{ width: '100%', marginRight: '16px' }}
                  // onChange={handleChangeTrangThai}
                  options={[
                    {
                      value: 'Chờ xử lý',
                      label: 'Chờ xử lý',
                    },
                    {
                      value: 'Đã duyệt',
                      label: 'Đã duyệt',
                    },
                    {
                      value: 'Từ chối',
                      label: 'Từ chối',
                    },
                    {
                      value: 'Chưa nộp',
                      label: 'Chưa nộp',
                    },
                  ]}
                />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <Button type="primary" htmlType={'submit'}>
                    Hoàn tất
                  </Button>
                </div>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
      <Modal
        title="Nộp tài liệu"
        visible={visibleUpBai}
        onOk={() => setVisibleUpBai(false)}
        onCancel={() => setVisibleUpBai(false)}
        footer={null}
        destroyOnClose
      >
        <Spin spinning={loadingNopBai} indicator={loadingProcess}>
          <Form
            layout={'vertical'}
            onFinish={async (val: any) => {
              if (val?.commit) {
                countProcess(processPercent, false, (num) => {
                  setProcessPercent(num);
                });
                setLoadingNopBai(true);
                const value = { ...val };
                // value.loai = 'Khóa luận';
                value.urlTaiLieu = await buildUpLoadFile(
                  dataUpBai,
                  val,
                  'urlTaiLieu1',
                  'urlTaiLieu',
                  '1',
                  QUAN_LY_THU_VIEN.LUAN_VAN,
                  dataUpBai?.maDinhDanh ?? 'file',
                );
                value.urlTomTat = await buildUpLoadFile(
                  dataUpBai,
                  val,
                  'urlTomTat1',
                  'urlTomTat',
                  '1',
                  QUAN_LY_THU_VIEN.LUAN_VAN,
                  dataUpBai?.maDinhDanh ?? 'file',
                );
                value.urlTaiLieuMinhChung = await buildUpLoadFile(
                  dataUpBai,
                  val,
                  'urlTaiLieuMinhChung1',
                  'urlTaiLieuMinhChung',
                  '0',
                  QUAN_LY_THU_VIEN.LUAN_VAN,
                  dataUpBai?.maDinhDanh ?? 'file',
                );
                delete value.urlTaiLieu1;
                delete value.urlTomTat1;
                delete value.urlTaiLieuMinhChung1;
                try {
                  const res = await nopTaiLieu(dataUpBai?._id ?? '', value);
                  if (res) {
                    clearAllInterval();
                    setProcessPercent(0);
                    message.success('Nộp bài thành công');
                    setVisibleUpBai(false);
                    getLuanVanSinhVienModel(QUAN_LY_THU_VIEN.LUAN_VAN);
                  }
                  setLoadingNopBai(false);
                } catch (e) {
                  console.log(e);
                  setLoadingNopBai(false);
                  clearAllInterval();
                  setProcessPercent(0);
                }
                setLoadingNopBai(false);
              } else {
                message.warn('Vui lòng xác nhận quy định');
              }
            }}
          >
            <Row gutter={[8, 8]}>
              {/*<Col span={12}>*/}
              {/*  <Form.Item*/}
              {/*    label={'Chức danh'}*/}
              {/*    name={'chucDanh'}*/}
              {/*    rules={[...rules.text, ...rules.length(100)]}*/}
              {/*    initialValue={dataUpBai?.chucDanh}*/}
              {/*  >*/}
              {/*    <Input />*/}
              {/*  </Form.Item>*/}
              {/*</Col>*/}
              {/*<Col span={12}>*/}
              {/*  <Form.Item*/}
              {/*    label={'Nơi công tác'}*/}
              {/*    name={'noiCongTac'}*/}
              {/*    rules={[...rules.text, ...rules.length(100)]}*/}
              {/*    initialValue={dataUpBai?.noiCongTac}*/}
              {/*  >*/}
              {/*    <Input />*/}
              {/*  </Form.Item>*/}
              {/*</Col>*/}
              {/*<Col span={12}>*/}
              {/*  <Form.Item*/}
              {/*    label={'Học vị'}*/}
              {/*    name={'hocVi'}*/}
              {/*    rules={[...rules.required]}*/}
              {/*    initialValue={dataUpBai?.hocVi ? dataUpBai?.hocVi : 'Cử nhân'}*/}
              {/*  >*/}
              {/*    <Select*/}
              {/*      style={{ width: '100%' }}*/}
              {/*      // onChange={handleChange}*/}
              {/*      options={[*/}
              {/*        {*/}
              {/*          value: 'Cử nhân',*/}
              {/*          label: 'Cử nhân',*/}
              {/*        },*/}
              {/*        {*/}
              {/*          value: 'Kỹ sư',*/}
              {/*          label: 'Kỹ sư',*/}
              {/*        },*/}
              {/*        {*/}
              {/*          value: 'Khác',*/}
              {/*          label: 'Khác',*/}
              {/*        },*/}
              {/*      ]}*/}
              {/*    />*/}
              {/*  </Form.Item>*/}
              {/*</Col>*/}
              <Col span={12}>
                <Form.Item
                  // extra={<div>Tối đa 5 file, dung lượng mỗi file không quá 8Mb.</div>}
                  initialValue={
                    dataUpBai?.urlTaiLieu
                      ? renderFileListUrlWithName(dataUpBai?.urlTaiLieuView, 'tai_lieu_day_du')
                      : { fileList: [] }
                  }
                  rules={[...rules.required, ...rules.fileRequired]}
                  name="urlTaiLieu1"
                  label={'Tài liệu toàn bộ đề tài (docx)'}
                >
                  <Upload
                    otherProps={{
                      maxCount: 1,
                      accept: '.docx',
                      multiple: false,
                      showUploadList: { showDownloadIcon: false },
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  // extra={<div>Tối đa 5 file, dung lượng mỗi file không quá 8Mb.</div>}
                  initialValue={
                    dataUpBai?.urlTomTat
                      ? renderFileListUrlWithName(dataUpBai?.urlTomTatView, 'tai_lieu_tom_tat')
                      : { fileList: [] }
                  }
                  rules={[...rules.required, ...rules.fileRequired]}
                  name="urlTomTat1"
                  label={'Tài liệu tóm tắt đề tài (docx)'}
                >
                  <Upload
                    otherProps={{
                      maxCount: 1,
                      accept: '.docx',
                      multiple: false,
                      showUploadList: { showDownloadIcon: false },
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item
                  // extra={<div>Tối đa 5 file, dung lượng mỗi file không quá 8Mb.</div>}
                  initialValue={
                    dataUpBai?.urlTaiLieuMinhChung
                      ? renderFileListUrlWithName(
                          dataUpBai?.urlTaiLieuMinhChungView,
                          'tai_minh_chung',
                        )
                      : { fileList: [] }
                  }
                  rules={[...rules.required, ...rules.fileRequired]}
                  name="urlTaiLieuMinhChung1"
                  label={'Tài liệu minh chứng đề tài (pdf)'}
                >
                  <Upload
                    otherProps={{
                      maxCount: 1,
                      accept: '.pdf',
                      multiple: false,
                      showUploadList: { showDownloadIcon: false },
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item
                  name="commit"
                  valuePropName="checked"
                  rules={[...rules.required]}
                  initialValue={undefined}
                >
                  <Checkbox style={{ fontStyle: 'italic' }}>
                    Tôi xin cam kết thông tin mà tôi đã khai là đúng sự thật nếu sai tôi xin chịu
                    hoàn toàn trách nhiệm trước nhà trường.
                  </Checkbox>
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item>
                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <Button type="primary" htmlType={'submit'}>
                      Hoàn tất
                    </Button>
                  </div>
                </Form.Item>
              </Col>
            </Row>
          </Form>
        </Spin>
      </Modal>
    </>
  );
};
export default QuanLyLuanVan;
