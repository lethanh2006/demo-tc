import TableBase from '@/components/Table';
import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import {
  arrSanPhamBatBuoc,
  ELoaiDeTai,
  EPhaseDeTaiKHCN,
  EThaoTacDeTai,
  ETrangThaiDangKy,
  ETrangThaiNghiemThu,
  ETrangThaiNopDeCuong,
  ETrangThaiSauNghiemThu,
  ETrangThaiThucHien,
  ETrangThaiXetDuyetDangKy,
  ETrangThaiXetDuyetDeCuong,
  MapKeyColorTrangThaiDeTaiQuanLyKhoaHoc,
  MapKeyFieldNamePhaseDeTai,
  MapKeyLockDeTai,
  MapKeyTitleLockButtonByPhase,
  MapKeyTrangThaiDeTai,
} from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { currencyFormat } from '@/utils/utils';
import {
  CheckOutlined,
  DeleteOutlined,
  EditOutlined,
  ExportOutlined,
  FileOutlined,
  FileProtectOutlined,
  FormOutlined,
  LockOutlined,
  MenuOutlined,
  PlusCircleOutlined,
  RollbackOutlined,
  UnlockOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import {
  Button,
  Divider,
  Dropdown,
  Menu,
  message,
  Modal,
  Popconfirm,
  Popover,
  Tooltip,
} from 'antd';
import _ from 'lodash';
import moment from 'moment';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useAccess, useModel } from 'umi';
import ViewThongTinDangKy from '../../DangKyDeTai/components/ViewThongTinDangKy';
import FormXetDuyetNghiemThuSauHoiDong from '../../NghiemThuDeTai/components/FormXetDuyetNghiemThuSauHoiDong';
import FormSauNghiemThu from '../../SauNghiemThu/components/Form';
import FormThucHienDeTai from '../../ThucHienDeTai/components/FormThucHienDeTai';
import FormTiepNhanThucHienDeTai from '../../ThucHienDeTai/components/FormTiepNhanThucHienDeTai';
import FormNopDeCuong2022 from '../../XetDuyetDeCuong/components/FormNopDeCuong2022';
import FormTiepNhanDeCuong from '../../XetDuyetDeCuong/components/FormTiepNhanDeCuong';
import FormXetDuyetDeCuongSauHoiDong from '../../XetDuyetDeCuong/components/FormXetDuyetDeCuongSauHoiDong';
import FilterDeTai from './FilterDeTai';
import FormDangKyDeTai from './FormDangKyDeTai';
import FormImportBienBan from './FormImportBienBan';
import FormTiepNhanDeTai from './FormTiepNhanDeTai';
import FormXetDuyetDeTaiSauHoiDong from './FormXetDuyetDeTaiSauHoiDong';

const TableDeTai = (props: { getData: any; phase: EPhaseDeTaiKHCN; initCondition?: any }) => {
  const {
    loading,
    page,
    limit,
    condition,
    visibleForm,
    setVisibleForm,
    setRecord,
    setDanhSachCongTacVien,
    loadingGiangVien,
    giangVienDeleteMyDeTaiModel,
    chuyenVienKhoaOrMoKhoaDeTaiModel,
    giangVienKhoaOrMoKhoaDeTaiModel,
    visibleViewDetail,
    setVisibleViewDetail,
    chuyenVienResetTrangThaiChuaTiepNhanModel,
    totalGiangVien,
    exportDeTaiByIdModel,
    exportAllDeTaiByTrangThaiModel,
    exportBangTongHopDangKyDeTaiNhomABModel,
    visibleFormDeCuong,
    setVisibleFormDeCuong,
    setVisibleFormSauNghiemThu,
    visibleFormSauNghiemThu,
    visibleFormThucHienDeTai,
    setVisibleFormThucHienDeTai,
    setDanhSachDuToanKinhPhi,
    setDanhSachSanPhamDeCuong,
    setDanhSachTimelineDeCuong,
    setDanhSachNoiDungNghienCuu,
    danhSach,
    trangThaiDeTaiQLKH,
    setTrangThaiDeTaiQLKH,
    setEdit,
    typeXuLy,
    setTypeXuLy,
    setPage,
    setCondition,
    setDanhSachKetQuaSauNghiemThu,
    canBoDuyetHoanThanhDeTaiModel,
    lockDeCuong2022Model,
  } = useModel('detaikhcn');

  const access = useAccess();

  const { getAllDonViModel, danhSach: danhSachDonVi } = useModel('donvi');

  const { record: recordDotDangKy } = useModel('dotdangkydetaikhoahoc');

  // const [visibleFormQuyetDinhGiao, setVisibleFormQuyetDinhGiao] = useState<boolean>(false);
  // const [visibleFormExportQuyetDinhGiao, setVisibleExportFormQuyetDinhGiao] =
  //   useState<boolean>(false);

  const [visibleFormImportBienBan, setVisibleFormImportBienBan] = useState<boolean>(false);

  useEffect(() => {
    if (danhSachDonVi.length === 0) getAllDonViModel();

    return () => {
      setTrangThaiDeTaiQLKH('all');
    };
  }, []);

  const onClickCreate = () => {
    setEdit(false);
    setTypeXuLy(EThaoTacDeTai.GIANG_VIEN_THEM_MOI_DE_TAI);
    setRecord(undefined);
    setDanhSachCongTacVien([]);
    setDanhSachNoiDungNghienCuu([]);
    setVisibleForm(true);
  };

  const onCell = (record: DeTaiKHCN.Record) => ({
    onClick: () => {
      setVisibleViewDetail(true);
      setRecord(record);
      setDanhSachCongTacVien(record?.dangKyKhcn?.danhSachCTV ?? []);
      setDanhSachDuToanKinhPhi(record?.deCuongKhcn?.duToanKinhPhi ?? []);
      setDanhSachSanPhamDeCuong(record?.deCuongKhcn?.sanPhamDeCuong ?? []);
      setDanhSachTimelineDeCuong(record?.deCuongKhcn?.timeline ?? []);
      setDanhSachNoiDungNghienCuu(record?.dangKyKhcn?.noiDungNghienCuu ?? []);
      setDanhSachKetQuaSauNghiemThu(record?.taiLieuSauNghiemThu ?? []);
    },
    style: { cursor: 'pointer' },
  });

  // const onCancelFormQuyetDinhGiao = useCallback(() => {
  //   setVisibleFormQuyetDinhGiao(false);
  // }, []);

  // const onCancelFormExportQuyetDinhGiao = useCallback(() => {
  //   setVisibleExportFormQuyetDinhGiao(false);
  // }, []);

  const onCancelFormDeCuong = useCallback(() => {
    setVisibleFormDeCuong(false);
  }, []);

  const onCancelFormThucHienDeTai = useCallback(() => {
    setVisibleFormThucHienDeTai(false);
  }, []);

  const onCancelFormImportBienBan = useCallback(() => {
    setVisibleFormImportBienBan(false);
  }, []);

  const onCancelFormSauNghiemThu = useCallback(() => {
    setVisibleFormSauNghiemThu(false);
  }, []);

  const handleChuyenVienLockOrUnlockDeTai = (record: DeTaiKHCN.Record, type: 'lock' | 'unlock') => {
    chuyenVienKhoaOrMoKhoaDeTaiModel(type, record._id, record?.phaseDeTaiKhcn, props.getData);
  };

  const tongKinhPhi = useMemo(() => {
    let tongKinhPhiDuKien = 0;
    let tongKinhPhiDuocDuyet = 0;
    danhSach.map((item) => {
      tongKinhPhiDuKien += item?.dangKyKhcn?.kinhPhi?.kinhPhi ?? 0;
      tongKinhPhiDuocDuyet += item?.xetDuyetKhcn?.kinhPhi?.kinhPhi ?? 0;
    });
    return {
      tongKinhPhiDuKien,
      tongKinhPhiDuocDuyet,
    };
  }, [danhSach.length]);

  const elementNoAccess = (
    <b style={{ maxWidth: 200 }}>
      Không có quyền thao tác với các đề tài loại {access.canBoPhongQLKH ? 'A, B' : 'C, D'}
    </b>
  );

  const columns: IColumn<DeTaiKHCN.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
      onCell,
    },
    {
      title: 'Đợt đăng ký',
      dataIndex: ['dotDangKy', 'ten'],
      width: 150,
      onCell,
      align: 'center',
    },
    {
      title: 'Giai đoạn',
      dataIndex: 'phaseDeTaiKhcn',
      align: 'center',
      width: 120,
      onCell,
      hide: props.phase !== EPhaseDeTaiKHCN.DANG_KY,
      // render: (val) => (
      //   <Popover
      //     content={
      //       <Steps size="small" labelPlacement="vertical">
      //         <Steps.Step status="finish" title="Đăng ký" icon={<FormOutlined />} />
      //         <Steps.Step status="finish" title="Xét duyệt đăng ký" icon={<CheckOutlined />} />
      //         <Steps.Step status="finish" title="Nộp đề cương" icon={<SnippetsOutlined />} />
      //         <Steps.Step status="wait" title="Xét duyệt đề cương" icon={<CheckSquareOutlined />} />
      //         <Steps.Step status="wait" title="Thực hiện" icon={<CalendarOutlined />} />
      //         <Steps.Step status="wait" title="Nghiệm thu" icon={<AuditOutlined />} />
      //       </Steps>
      //     }
      //   >
      //     {val}
      //   </Popover>
      // ),
    },
    {
      title: 'Trạng thái',
      align: 'center',
      width: 200,
      hide: props.phase !== EPhaseDeTaiKHCN.DANG_KY,
      onCell,
      render: (val, record) => {
        const lock = _.get(record, MapKeyLockDeTai?.[record?.phaseDeTaiKhcn], false);
        let trangThai = 'Chưa có hội đồng xét duyệt';
        if (record.phaseDeTaiKhcn === EPhaseDeTaiKHCN.SAU_NGHIEM_THU)
          trangThai = record.hoanThanh
            ? ETrangThaiSauNghiemThu.DA_HOAN_THANH
            : ETrangThaiSauNghiemThu.CHUA_HOAN_THANH;
        else
          trangThai = _.get(
            record,
            MapKeyTrangThaiDeTai?.[record?.phaseDeTaiKhcn],
            'Chưa có hội đồng xét duyệt',
          );
        return (
          <>
            <b style={{ color: lock ? '#28a745' : '#dc3545' }}>{lock ? 'Đã nộp' : 'Chưa nộp'}</b>
            <Divider style={{ margin: '8px 0px' }} />
            <b
              style={{
                color: MapKeyColorTrangThaiDeTaiQuanLyKhoaHoc[trangThai],
              }}
            >
              {trangThai}
            </b>
          </>
        );
      },
    },

    {
      title: 'Trạng thái',
      align: 'center',
      width: 200,
      hide: props.phase === EPhaseDeTaiKHCN.DANG_KY,
      dataIndex: MapKeyLockDeTai?.[props.phase],
      onCell,
      render: (val, record) => {
        const lock = val;
        let trangThai = 'Chưa có hội đồng xét duyệt';
        if (props.phase === EPhaseDeTaiKHCN.SAU_NGHIEM_THU)
          trangThai = record.hoanThanh
            ? ETrangThaiSauNghiemThu.DA_HOAN_THANH
            : ETrangThaiSauNghiemThu.CHUA_HOAN_THANH;
        else trangThai = record?.[MapKeyTrangThaiDeTai[props.phase]];
        return (
          <>
            <b style={{ color: lock ? '#28a745' : '#dc3545' }}>{lock ? 'Đã nộp' : 'Chưa nộp'}</b>
            <Divider style={{ margin: '8px 0px' }} />
            <b
              style={{
                color: MapKeyColorTrangThaiDeTaiQuanLyKhoaHoc[trangThai],
              }}
            >
              {trangThai}
            </b>
          </>
        );
      },
    },
    // {
    //   title: 'Mã đăng ký',
    //   dataIndex: 'maDeTai',
    //   width: 100,
    //   onCell,
    //   align: 'center',
    // },

    {
      title: 'Tên đề tài KHCN',
      dataIndex: ['ten'],
      // align: 'center',
      width: 200,
      search: 'search',
      render: (val, record) => <div>{record.dangKyKhcn.ten}</div>,
      onCell,
    },
    {
      title: 'Loại đề tài',
      dataIndex: 'loaiDeTai',
      align: 'center',
      width: 120,
      search: 'filterString',
      notRegex: true,
      render: (val, record) => <div>{record.dangKyKhcn.loaiDeTai}</div>,
      onCell,
    },
    {
      title: 'Chủ trì đề tài',
      dataIndex: 'tenChuTri',
      align: 'center',
      width: 150,
      search: 'search',
      render: (val, record) => <div>{record.dangKyKhcn.chuTriDeTai.ten}</div>,
      onCell,
    },
    {
      title: 'Đơn vị',
      dataIndex: ['dangKyKhcn', 'chuTriDeTai', 'tenDonVi'],
      align: 'center',
      width: 150,
      onCell,
    },
    {
      title: 'Thời gian thực hiện',
      dataIndex: 'dangKyKhcn',
      align: 'center',
      width: 120,
      render: (val: DeTaiKHCN.DangKyKHCN) => (
        <>
          {val?.thoiGianThucHienBatDau ? (
            <div>
              {moment(val.thoiGianThucHienBatDau).format('MM/YYYY')} -{' '}
              {moment(val.thoiGianThucHienKetThuc).format('MM/YYYY')}
            </div>
          ) : (
            <div />
          )}
        </>
      ),
      onCell,
    },
    {
      title: `Kinh phí dự kiến (${currencyFormat(tongKinhPhi?.tongKinhPhiDuKien ?? 0)} ${
        danhSach[0]?.dangKyKhcn?.kinhPhi?.menhGia ?? ''
      })`,
      dataIndex: ['dangKyKhcn', 'kinhPhi'],
      align: 'center',
      width: 200,
      render: (val: DeTaiKHCN.KinhPhiDeXuat) => (
        <div>
          {currencyFormat(val.kinhPhi)} {val.menhGia}
        </div>
      ),
      onCell,
    },
    {
      title: `Kinh phí được duyệt (${currencyFormat(tongKinhPhi?.tongKinhPhiDuocDuyet ?? 0)} ${
        danhSach[0]?.dangKyKhcn?.kinhPhi?.menhGia ?? ''
      })`,
      dataIndex: ['xetDuyetKhcn', 'kinhPhi'],
      align: 'center',
      width: 200,
      render: (val: DeTaiKHCN.KinhPhiDeXuat) => (
        <div>
          {currencyFormat(val?.kinhPhi)} {val?.menhGia}
        </div>
      ),
      onCell,
    },

    {
      title: 'Hội đồng',
      width: 200,
      align: 'center',
      hide: [EPhaseDeTaiKHCN.THUC_HIEN, EPhaseDeTaiKHCN.SAU_NGHIEM_THU].includes(props.phase),
      onCell,
      render: (record: DeTaiKHCN.Record) => {
        return record?.[MapKeyFieldNamePhaseDeTai[record?.phaseDeTaiKhcn]]?.hoiDong?.ten;
      },
    },

    {
      // cot thao tac man dang ky de tai
      title: 'Thao tác',
      align: 'center',
      width: 100,
      fixed: 'right',
      hide: props.phase !== EPhaseDeTaiKHCN.DANG_KY,
      render: (record: DeTaiKHCN.Record) => {
        const lock = _.get(record, MapKeyLockDeTai?.[record?.phaseDeTaiKhcn], false);
        const lockThucHien = record.lockThucHien;
        const isPhaseDeCuong = [
          EPhaseDeTaiKHCN.NOP_DE_CUONG,
          EPhaseDeTaiKHCN.XET_DUYET_DE_CUONG,
        ].includes(record.phaseDeTaiKhcn);
        const isPhaseThucHien = record.phaseDeTaiKhcn === EPhaseDeTaiKHCN.THUC_HIEN;
        const titleByPhase = MapKeyTitleLockButtonByPhase[record.phaseDeTaiKhcn];
        return (
          <Popover
            placement="left"
            content={
              <>
                <Tooltip title={`${lock ? 'Đã nộp ' : 'Nộp '}${titleByPhase}`}>
                  <Popconfirm
                    disabled={lock}
                    onConfirm={() => {
                      if (record.phaseDeTaiKhcn === EPhaseDeTaiKHCN.NOP_DE_CUONG)
                        lockDeCuong2022Model(record._id, props.getData);
                      else
                        giangVienKhoaOrMoKhoaDeTaiModel(
                          'lock',
                          record._id,
                          record?.phaseDeTaiKhcn,
                          recordDotDangKy?._id,
                        );
                    }}
                    title={`Bạn có chắc chắn nộp ${titleByPhase}? Sau khi nộp bạn sẽ không thể chỉnh sửa lại ${titleByPhase}`}
                  >
                    <Button disabled={lock} type="primary" shape="circle" icon={<LockOutlined />} />
                  </Popconfirm>
                </Tooltip>
                {/* {record?.lock && (
                  <>
                    <Divider type="vertical" />
                    <Tooltip title="Xuất mẫu đăng ký đề tài">
                      <Button
                        loading={loading}
                        onClick={() => exportDeTaiByIdModel(record._id, record.trangThaiDangKy)}
                        shape="circle"
                        icon={<ExportOutlined />}
                      />
                    </Tooltip>
                  </>
                )} */}

                {isPhaseDeCuong && (
                  <>
                    {/* <Divider type="vertical" />
                    <Tooltip
                      title={
                        lock ? 'Không thể chỉnh sửa khi đã nộp đề cương' : 'Chỉnh sửa đề cương'
                      }
                    >
                      <Button
                        disabled={lock}
                        style={
                          lock
                            ? undefined
                            : {
                                backgroundColor: '#007bff',
                                color: '#fff',
                                border: '1px solid #007bff',
                              }
                        }
                        onClick={() => {
                          setVisibleFormDeCuong(true);
                          setDanhSachDuToanKinhPhi(record?.deCuongKhcn?.duToanKinhPhi ?? []);
                          setDanhSachSanPhamDeCuong(record?.deCuongKhcn?.sanPhamDeCuong ?? []);
                          setDanhSachTimelineDeCuong(record?.deCuongKhcn?.timeline ?? []);
                          setRecord(record);
                        }}
                        shape="circle"
                        icon={<FileOutlined />}
                      />
                    </Tooltip> */}
                    <Divider type="vertical" />
                    <Tooltip
                      title={
                        lock ? 'Không thể chỉnh sửa khi đã nộp đề cương' : 'Chỉnh sửa đề cương'
                      }
                    >
                      <Button
                        disabled={lock}
                        onClick={() => {
                          setVisibleFormDeCuong(true);
                          // setDanhSachDuToanKinhPhi(record?.deCuongKhcn?.duToanKinhPhi ?? []);
                          // setDanhSachSanPhamDeCuong(record?.deCuongKhcn?.sanPhamDeCuong ?? []);
                          // setDanhSachTimelineDeCuong(record?.deCuongKhcn?.timeline ?? []);
                          setRecord(record);
                        }}
                        shape="circle"
                        type="primary"
                        icon={<UploadOutlined />}
                      />
                    </Tooltip>
                  </>
                )}
                {isPhaseThucHien && (
                  <>
                    <Divider type="vertical" />
                    <Tooltip
                      title={
                        lockThucHien
                          ? 'Không thể cập nhật quá trình thực hiện đề tài khi đã đề xuất nghiệm thu'
                          : 'Cập nhật quá trình thực hiện đề tài'
                      }
                    >
                      <Button
                        disabled={lockThucHien}
                        onClick={() => {
                          setVisibleFormThucHienDeTai(true);
                          setDanhSachSanPhamDeCuong(record?.deCuongKhcn?.sanPhamDeCuong ?? []);
                          setDanhSachTimelineDeCuong(record?.deCuongKhcn?.timeline ?? []);
                          setRecord(record);
                        }}
                        shape="circle"
                        icon={<EditOutlined />}
                      />
                    </Tooltip>
                  </>
                )}
                {[EPhaseDeTaiKHCN.DANG_KY, EPhaseDeTaiKHCN.XET_DUYET_DANG_KY].includes(
                  record.phaseDeTaiKhcn,
                ) && (
                  <>
                    <Divider type="vertical" />
                    <Tooltip
                      title={lock ? 'Không thể chỉnh sửa khi đã nộp đề tài' : 'Chỉnh sửa đề tài'}
                    >
                      <Button
                        disabled={lock}
                        onClick={() => {
                          setVisibleForm(true);
                          setTypeXuLy(EThaoTacDeTai.GIANG_VIEN_CHINH_SUA_DE_TAI);
                          setEdit(true);
                          setRecord(record);
                          setDanhSachCongTacVien(record?.dangKyKhcn?.danhSachCTV ?? []);
                          setDanhSachNoiDungNghienCuu(record?.dangKyKhcn?.noiDungNghienCuu ?? []);
                        }}
                        shape="circle"
                        icon={<EditOutlined />}
                      />
                    </Tooltip>
                    <Divider type="vertical" />
                    <Tooltip
                      title={
                        record.trangThaiDangKy !== ETrangThaiDangKy.CHUA_TIEP_NHAN
                          ? 'Chỉ có thể xóa đề tài chưa được tiếp nhận'
                          : 'Xóa đề tài'
                      }
                    >
                      <Popconfirm
                        disabled={record.trangThaiDangKy !== ETrangThaiDangKy.CHUA_TIEP_NHAN}
                        title="Bạn có chắc chắn muốn xóa?"
                        onConfirm={() => {
                          giangVienDeleteMyDeTaiModel(record._id, props.getData);
                        }}
                      >
                        <Button
                          danger
                          disabled={record.trangThaiDangKy !== ETrangThaiDangKy.CHUA_TIEP_NHAN}
                          shape="circle"
                          type="primary"
                          icon={<DeleteOutlined />}
                        />
                      </Popconfirm>
                    </Tooltip>
                  </>
                )}
                {record.phaseDeTaiKhcn === EPhaseDeTaiKHCN.NGHIEM_THU && (
                  <>
                    <Divider type="vertical" />
                    <Tooltip
                      title={
                        lock
                          ? 'Không thể chỉnh sửa khi đã đề xuất nghiệm thu'
                          : 'Cập nhật quá trình thực hiện đề tài'
                      }
                    >
                      <Button
                        disabled={lock}
                        onClick={() => {
                          setTypeXuLy(EThaoTacDeTai.GIANG_VIEN_CHINH_SUA_THUC_HIEN);
                          setVisibleFormThucHienDeTai(true);
                          setDanhSachSanPhamDeCuong(record?.deCuongKhcn?.sanPhamDeCuong ?? []);
                          setDanhSachTimelineDeCuong(record?.deCuongKhcn?.timeline ?? []);
                          setRecord(record);
                        }}
                        shape="circle"
                        icon={<FileProtectOutlined />}
                      />
                    </Tooltip>
                  </>
                )}
                {record.phaseDeTaiKhcn === EPhaseDeTaiKHCN.SAU_NGHIEM_THU && (
                  <>
                    <Divider type="vertical" />
                    <Tooltip
                      title={
                        lock
                          ? 'Không thể chỉnh sửa khi đã nộp kết quả sau nghiệm thu'
                          : 'Cập nhật kết quả sau nghiệm thu'
                      }
                    >
                      <Button
                        disabled={lock}
                        onClick={() => {
                          setTypeXuLy(EThaoTacDeTai.GIANG_VIEN_CHINH_SUA_SAU_NGHIEM_THU);
                          setVisibleFormSauNghiemThu(true);
                          setDanhSachKetQuaSauNghiemThu(
                            !record?.taiLieuSauNghiemThu?.length
                              ? arrSanPhamBatBuoc.map((item) => ({
                                  ten: item,
                                  url: [],
                                  ghiChu: '',
                                }))
                              : record.taiLieuSauNghiemThu,
                          );
                          setRecord(record);
                        }}
                        shape="circle"
                        icon={<FileProtectOutlined />}
                      />
                    </Tooltip>
                  </>
                )}
              </>
            }
          >
            <Button type="primary" icon={<MenuOutlined />} />
          </Popover>
        );
      },
    },
    {
      // cot thao tac man tiep nhan de tai
      title: 'Thao tác',
      align: 'center',
      width: 100,
      fixed: 'right',
      hide: props.phase !== EPhaseDeTaiKHCN.TIEP_NHAN_DANG_KY || access.canBoPhongQLKH,
      render: (record: DeTaiKHCN.Record) => {
        const isDeTaiDaTiepNhanOrKhongTiepNhan = [
          ETrangThaiDangKy.DUOC_TIEP_NHAN,
          ETrangThaiDangKy.KHONG_DUOC_TIEP_NHAN,
        ].includes(record.trangThaiDangKy);
        const isReset =
          (isDeTaiDaTiepNhanOrKhongTiepNhan && record.phaseDeTaiKhcn === EPhaseDeTaiKHCN.DANG_KY) ||
          (record.phaseDeTaiKhcn === EPhaseDeTaiKHCN.XET_DUYET_DANG_KY &&
            record.trangThaiXetDuyetDangKy === ETrangThaiXetDuyetDangKy.CHUA_DUYET);
        return (
          <Popover
            placement="left"
            content={
              <>
                <Tooltip
                  title={
                    !isReset
                      ? 'Chỉ có thể chuyển về chưa tiếp nhận đối với các đề tài đã được tiếp nhận hoặc không tiếp nhận'
                      : 'Chuyển về chưa tiếp nhận'
                  }
                >
                  <Button
                    disabled={!isReset}
                    onClick={() => {
                      chuyenVienResetTrangThaiChuaTiepNhanModel(
                        record._id,
                        recordDotDangKy?._id ?? '',
                        EPhaseDeTaiKHCN.DANG_KY,
                        props.getData,
                      );
                    }}
                    shape="circle"
                    icon={<RollbackOutlined />}
                  />
                </Tooltip>
                <Divider type="vertical" />

                {!isDeTaiDaTiepNhanOrKhongTiepNhan && (
                  <>
                    {record.lock ? (
                      <>
                        <Tooltip title="Tiếp nhận đề tài">
                          <Button
                            onClick={() => {
                              setTypeXuLy(EThaoTacDeTai.TIEP_NHAN_DE_TAI);
                              setVisibleForm(true);
                              setRecord(record);
                              setDanhSachCongTacVien(record?.dangKyKhcn?.danhSachCTV ?? []);
                              setDanhSachNoiDungNghienCuu(
                                record?.dangKyKhcn?.noiDungNghienCuu ?? [],
                              );
                            }}
                            type="primary"
                            shape="circle"
                            icon={<CheckOutlined />}
                          />
                        </Tooltip>
                        <Divider type="vertical" />
                        <Popconfirm
                          onConfirm={() => {
                            handleChuyenVienLockOrUnlockDeTai(record, 'unlock');
                          }}
                          title="Bạn có chắc chắn hủy nộp đề tài này?"
                        >
                          <Tooltip title="Hủy nộp đề tài">
                            <Button shape="circle" icon={<UnlockOutlined />} />
                          </Tooltip>
                        </Popconfirm>
                      </>
                    ) : (
                      <Popconfirm
                        onConfirm={() => {
                          handleChuyenVienLockOrUnlockDeTai(record, 'lock');
                        }}
                        title="Bạn có chắc chắn nộp đề tài này?"
                      >
                        <Tooltip title="Nộp đề tài">
                          <Button shape="circle" icon={<LockOutlined />} />
                        </Tooltip>
                      </Popconfirm>
                    )}
                    <Divider type="vertical" />
                  </>
                )}
                <Tooltip title="Chỉnh sửa">
                  <Button
                    onClick={() => {
                      setTypeXuLy(EThaoTacDeTai.CHUYEN_VIEN_CHINH_SUA_DE_TAI);
                      setVisibleForm(true);
                      setEdit(true);
                      setRecord(record);
                      setDanhSachCongTacVien(record?.dangKyKhcn?.danhSachCTV ?? []);
                      setDanhSachNoiDungNghienCuu(record?.dangKyKhcn?.noiDungNghienCuu ?? []);
                    }}
                    type="primary"
                    shape="circle"
                    icon={<FormOutlined />}
                  />
                </Tooltip>
                {/* {record?.lock && (
                  <>
                    <Divider type="vertical" />
                    <Tooltip title="Xuất mẫu đăng ký đề tài">
                      <Button
                        onClick={() => exportDeTaiByIdModel(record._id, record.trangThaiDangKy)}
                        shape="circle"
                        icon={<ExportOutlined />}
                      />
                    </Tooltip>
                  </>
                )} */}
              </>
            }
          >
            <Button type="primary" icon={<MenuOutlined />} />
          </Popover>
        );
      },
    },
    {
      // cot thao tac man xet duyet de tai
      title: 'Thao tác',
      align: 'center',
      width: 100,
      fixed: 'right',
      hide: props.phase !== EPhaseDeTaiKHCN.XET_DUYET_DANG_KY,
      render: (record: DeTaiKHCN.Record) => {
        const isDeTaiDaDuyetOrKhongDuyet = [
          ETrangThaiXetDuyetDangKy.DUYET,
          ETrangThaiXetDuyetDangKy.KHONG_DUYET,
        ].includes(record.trangThaiXetDuyetDangKy);
        const isDeTaiDaDuyet = record?.trangThaiXetDuyetDangKy === ETrangThaiXetDuyetDangKy.DUYET;
        const isPhaseXetDuyet = record.phaseDeTaiKhcn === EPhaseDeTaiKHCN.XET_DUYET_DANG_KY;
        const isPhaseDeCuong = record.phaseDeTaiKhcn === EPhaseDeTaiKHCN.NOP_DE_CUONG;
        const canReset =
          (isDeTaiDaDuyetOrKhongDuyet && isPhaseXetDuyet) ||
          (isPhaseDeCuong && record.trangThaiNopDeCuong === ETrangThaiNopDeCuong.CHUA_TIEP_NHAN);
        return (
          <Popover
            placement="left"
            content={
              <>
                <Tooltip
                  title={
                    !canReset
                      ? 'Chỉ có thể chuyển về chưa duyệt đối với các đề tài đã được xét duyệt hoặc không được xét duyệt'
                      : 'Chuyển về chưa duyệt'
                  }
                >
                  <Button
                    disabled={!canReset}
                    onClick={() => {
                      chuyenVienResetTrangThaiChuaTiepNhanModel(
                        record._id,
                        recordDotDangKy?._id ?? '',
                        EPhaseDeTaiKHCN.XET_DUYET_DANG_KY,
                        props.getData,
                      );
                    }}
                    shape="circle"
                    icon={<RollbackOutlined />}
                  />
                </Tooltip>
                <Divider type="vertical" />

                <>
                  {record.lockXetDuyet ? (
                    <>
                      <Tooltip
                        title={
                          isDeTaiDaDuyetOrKhongDuyet
                            ? 'Đề tài đã được xét duyệt'
                            : 'Xét duyệt đề tài'
                        }
                      >
                        <Button
                          disabled={isDeTaiDaDuyetOrKhongDuyet}
                          onClick={() => {
                            setTypeXuLy(EThaoTacDeTai.XET_DUYET_DE_TAI);
                            setVisibleForm(true);
                            setRecord(record);
                            setDanhSachCongTacVien(record?.dangKyKhcn?.danhSachCTV ?? []);
                            setDanhSachNoiDungNghienCuu(record?.dangKyKhcn?.noiDungNghienCuu ?? []);
                          }}
                          type="primary"
                          shape="circle"
                          icon={<CheckOutlined />}
                        />
                      </Tooltip>
                      <Divider type="vertical" />
                      <Popconfirm
                        disabled={isDeTaiDaDuyetOrKhongDuyet}
                        onConfirm={() => {
                          handleChuyenVienLockOrUnlockDeTai(record, 'unlock');
                        }}
                        title="Bạn có chắc chắn hủy nộp đề tài này?"
                      >
                        <Tooltip
                          title={
                            isDeTaiDaDuyetOrKhongDuyet
                              ? 'Không thể hủy nộp với các đề tài đã được xét duyệt'
                              : 'Hủy nộp đề tài'
                          }
                        >
                          <Button
                            disabled={isDeTaiDaDuyetOrKhongDuyet}
                            shape="circle"
                            icon={<UnlockOutlined />}
                          />
                        </Tooltip>
                      </Popconfirm>
                    </>
                  ) : (
                    <Popconfirm
                      onConfirm={() => {
                        handleChuyenVienLockOrUnlockDeTai(record, 'lock');
                      }}
                      title="Bạn có chắc chắn nộp đề tài này?"
                    >
                      <Tooltip title="Nộp đề tài">
                        <Button shape="circle" icon={<LockOutlined />} />
                      </Tooltip>
                    </Popconfirm>
                  )}
                </>

                <Divider type="vertical" />
                <Tooltip
                  title={
                    isPhaseXetDuyet
                      ? 'Chỉnh sửa đề tài'
                      : 'Không thể chỉnh sửa đối với các đề tài đã được xét duyệt'
                  }
                >
                  <Button
                    disabled={!isPhaseXetDuyet}
                    onClick={() => {
                      setTypeXuLy(EThaoTacDeTai.CHUYEN_VIEN_CHINH_SUA_DE_TAI);
                      setEdit(true);
                      setVisibleForm(true);
                      setRecord(record);
                      setDanhSachCongTacVien(record?.dangKyKhcn?.danhSachCTV ?? []);
                      setDanhSachNoiDungNghienCuu(record?.dangKyKhcn?.noiDungNghienCuu ?? []);
                    }}
                    type="primary"
                    shape="circle"
                    icon={<FormOutlined />}
                  />
                </Tooltip>

                <Divider type="vertical" />
                <Tooltip
                  title={
                    isDeTaiDaDuyet
                      ? 'Export quyết định giao'
                      : 'Chỉ được phép export quyết định giao đối với các đề tài được xét duyệt'
                  }
                >
                  <Button
                    disabled={!isDeTaiDaDuyet}
                    onClick={() => {
                      if (record.urlQuyetDinhGiao) window.open(record.urlQuyetDinhGiao);
                      else message.error('Đề tài chưa có quyết định giao');
                    }}
                    shape="circle"
                    icon={<ExportOutlined />}
                  />
                </Tooltip>

                {/* <Divider type="vertical" />
                <Tooltip
                  title={
                    isDeTaiDaDuyet
                      ? 'Import quyết định giao'
                      : 'Chỉ được phép import quyết định giao đối với các đề tài được xét duyệt'
                  }
                >
                  <Button
                    disabled={!isDeTaiDaDuyet}
                    onClick={() => {
                      setVisibleFormQuyetDinhGiao(true);
                      setRecord(record);
                    }}
                    type="primary"
                    shape="circle"
                    icon={<ImportOutlined />}
                  />
                </Tooltip> */}
              </>
            }
          >
            <Button type="primary" icon={<MenuOutlined />} />
          </Popover>
        );
      },
    },
    {
      // cot thao tac man tiep nhan de cuong
      title: 'Thao tác',
      align: 'center',
      width: 100,
      fixed: 'right',
      hide: props.phase !== EPhaseDeTaiKHCN.NOP_DE_CUONG,
      render: (record: DeTaiKHCN.Record) => {
        const isDeCuongDaTiepNhan = [
          ETrangThaiNopDeCuong.DUOC_TIEP_NHAN,
          ETrangThaiNopDeCuong.KHONG_TIEP_NHAN,
        ].includes(record.trangThaiNopDeCuong);
        const isPhaseNopDeCuong = record.phaseDeTaiKhcn === EPhaseDeTaiKHCN.NOP_DE_CUONG;
        const isPhaseXetDuyetDeCuong = record.phaseDeTaiKhcn === EPhaseDeTaiKHCN.XET_DUYET_DE_CUONG;
        const canReset =
          (isDeCuongDaTiepNhan && isPhaseNopDeCuong) ||
          (isPhaseXetDuyetDeCuong &&
            record.trangThaiXetDuyetDeCuong === ETrangThaiXetDuyetDeCuong.CHUA_DUYET);
        const canEdit =
          (access.canBoPhongQLKH &&
            [ELoaiDeTai.C, ELoaiDeTai.D].includes(record.dangKyKhcn.loaiDeTai)) ||
          (access.canBoQLKHDonVi &&
            [ELoaiDeTai.A, ELoaiDeTai.B].includes(record.dangKyKhcn.loaiDeTai));
        return (
          <Popover
            placement="left"
            content={
              canEdit ? (
                <>
                  <Tooltip
                    title={
                      canReset
                        ? 'Chuyển về chưa tiếp nhận'
                        : 'Chỉ có thể chuyển về chưa tiếp nhận đối với các đề cương đã được tiếp nhận hoặc không được tiếp nhận'
                    }
                  >
                    <Button
                      disabled={!canReset}
                      onClick={() => {
                        chuyenVienResetTrangThaiChuaTiepNhanModel(
                          record._id,
                          recordDotDangKy?._id ?? '',
                          EPhaseDeTaiKHCN.NOP_DE_CUONG,
                          props.getData,
                        );
                      }}
                      shape="circle"
                      icon={<RollbackOutlined />}
                    />
                  </Tooltip>
                  <Divider type="vertical" />

                  <>
                    {record?.lockNopDeCuong ? (
                      <>
                        <Tooltip
                          title={
                            isDeCuongDaTiepNhan ? 'Đề cương được tiếp nhận' : 'Tiếp nhận đề cương'
                          }
                        >
                          <Button
                            disabled={isDeCuongDaTiepNhan}
                            onClick={() => {
                              setVisibleForm(true);
                              setRecord(record);
                              setTypeXuLy(EThaoTacDeTai.TIEP_NHAN_DE_CUONG);
                              setDanhSachDuToanKinhPhi(record?.deCuongKhcn?.duToanKinhPhi ?? []);
                              setDanhSachSanPhamDeCuong(record?.deCuongKhcn?.sanPhamDeCuong ?? []);
                              setDanhSachTimelineDeCuong(record?.deCuongKhcn?.timeline ?? []);
                            }}
                            type="primary"
                            shape="circle"
                            icon={<CheckOutlined />}
                          />
                        </Tooltip>
                        <Divider type="vertical" />
                        <Popconfirm
                          disabled={isDeCuongDaTiepNhan}
                          onConfirm={() => {
                            handleChuyenVienLockOrUnlockDeTai(record, 'unlock');
                          }}
                          title="Bạn có chắc chắn hủy nộp đề cương cho đề tài này?"
                        >
                          <Tooltip
                            title={
                              isDeCuongDaTiepNhan
                                ? 'Không thể hủy nộp với các đề cương đã được tiếp nhận'
                                : 'Hủy nộp đề cương'
                            }
                          >
                            <Button
                              disabled={isDeCuongDaTiepNhan}
                              shape="circle"
                              icon={<UnlockOutlined />}
                            />
                          </Tooltip>
                        </Popconfirm>
                      </>
                    ) : (
                      <Popconfirm
                        onConfirm={() => {
                          handleChuyenVienLockOrUnlockDeTai(record, 'lock');
                        }}
                        title="Bạn có chắc chắn nộp đề cương cho đề tài này?"
                      >
                        <Tooltip title="Nộp đề cương">
                          <Button shape="circle" icon={<LockOutlined />} />
                        </Tooltip>
                      </Popconfirm>
                    )}
                    <Divider type="vertical" />
                  </>

                  <Tooltip
                    title={
                      isPhaseNopDeCuong
                        ? 'Chỉnh sửa đề cương'
                        : 'Không thể chỉnh sửa đối với các đề cương đã được tiếp nhận'
                    }
                  >
                    <Button
                      disabled={!isPhaseNopDeCuong}
                      style={
                        isPhaseNopDeCuong && canEdit
                          ? {
                              backgroundColor: '#007bff',
                              color: '#fff',
                              border: '1px solid #007bff',
                            }
                          : undefined
                      }
                      onClick={() => {
                        setVisibleFormDeCuong(true);
                        setDanhSachDuToanKinhPhi(record?.deCuongKhcn?.duToanKinhPhi ?? []);
                        setDanhSachSanPhamDeCuong(record?.deCuongKhcn?.sanPhamDeCuong ?? []);
                        setDanhSachTimelineDeCuong(record?.deCuongKhcn?.timeline ?? []);
                        setRecord(record);
                      }}
                      shape="circle"
                      icon={<FileOutlined />}
                    />
                  </Tooltip>
                </>
              ) : (
                elementNoAccess
              )
            }
          >
            <Button type="primary" icon={<MenuOutlined />} />
          </Popover>
        );
      },
    },
    {
      // cot thao tac man xet duyet de cuong
      title: 'Thao tác',
      align: 'center',
      width: 100,
      fixed: 'right',
      hide: props.phase !== EPhaseDeTaiKHCN.XET_DUYET_DE_CUONG,
      render: (record: DeTaiKHCN.Record) => {
        const isDeCuongDaXetDuyet = [
          ETrangThaiXetDuyetDeCuong.DUYET,
          ETrangThaiXetDuyetDeCuong.KHONG_DUYET,
        ].includes(record.trangThaiXetDuyetDeCuong);

        const isPhaseXetDuyetDeCuong = record.phaseDeTaiKhcn === EPhaseDeTaiKHCN.XET_DUYET_DE_CUONG;
        const isPhaseThucHienDeTai = record.phaseDeTaiKhcn === EPhaseDeTaiKHCN.THUC_HIEN;
        const canReset =
          (isDeCuongDaXetDuyet && isPhaseXetDuyetDeCuong) ||
          (isPhaseThucHienDeTai && record.trangThaiThucHien === ETrangThaiThucHien.CHUA_TIEP_NHAN);
        const canEdit =
          (access.canBoPhongQLKH &&
            [ELoaiDeTai.C, ELoaiDeTai.D].includes(record.dangKyKhcn.loaiDeTai)) ||
          (access.canBoQLKHDonVi &&
            [ELoaiDeTai.A, ELoaiDeTai.B].includes(record.dangKyKhcn.loaiDeTai));
        return (
          <Popover
            placement="left"
            content={
              canEdit ? (
                <>
                  <Tooltip
                    title={
                      canReset
                        ? 'Chuyển về chưa duyệt'
                        : 'Chỉ có thể chuyển về chưa duyệt đối với các đề cương đã được duyệt và chưa được tiếp nhận thực hiện hoặc không được duyệt'
                    }
                  >
                    <Button
                      disabled={!canReset}
                      onClick={() => {
                        chuyenVienResetTrangThaiChuaTiepNhanModel(
                          record._id,
                          recordDotDangKy?._id ?? '',
                          EPhaseDeTaiKHCN.XET_DUYET_DE_CUONG,
                          props.getData,
                        );
                      }}
                      shape="circle"
                      icon={<RollbackOutlined />}
                    />
                  </Tooltip>
                  <Divider type="vertical" />

                  <>
                    {record?.lockDeCuong ? (
                      <>
                        <Tooltip
                          title={
                            isDeCuongDaXetDuyet ? 'Đề cương được xét duyệt' : 'Xét duyệt đề cương'
                          }
                        >
                          <Button
                            disabled={isDeCuongDaXetDuyet}
                            onClick={() => {
                              setVisibleForm(true);
                              setRecord(record);
                              setTypeXuLy(EThaoTacDeTai.XET_DUYET_DE_CUONG);
                              setDanhSachDuToanKinhPhi(record?.deCuongKhcn?.duToanKinhPhi ?? []);
                              setDanhSachSanPhamDeCuong(record?.deCuongKhcn?.sanPhamDeCuong ?? []);
                              setDanhSachTimelineDeCuong(record?.deCuongKhcn?.timeline ?? []);
                            }}
                            type="primary"
                            shape="circle"
                            icon={<CheckOutlined />}
                          />
                        </Tooltip>
                        <Divider type="vertical" />
                        <Popconfirm
                          disabled={isDeCuongDaXetDuyet}
                          onConfirm={() => {
                            handleChuyenVienLockOrUnlockDeTai(record, 'unlock');
                          }}
                          title="Bạn có chắc chắn hủy nộp đề cương cho đề tài này?"
                        >
                          <Tooltip
                            title={
                              isDeCuongDaXetDuyet
                                ? 'Không thể hủy nộp với các đề cương đã được xét duyệt'
                                : 'Hủy nộp đề cương'
                            }
                          >
                            <Button
                              disabled={isDeCuongDaXetDuyet}
                              shape="circle"
                              icon={<UnlockOutlined />}
                            />
                          </Tooltip>
                        </Popconfirm>
                      </>
                    ) : (
                      <Popconfirm
                        disabled={!canEdit}
                        onConfirm={() => {
                          handleChuyenVienLockOrUnlockDeTai(record, 'lock');
                        }}
                        title="Bạn có chắc chắn nộp đề cương cho đề tài này?"
                      >
                        <Tooltip title="Nộp đề cương">
                          <Button disabled={!canEdit} shape="circle" icon={<LockOutlined />} />
                        </Tooltip>
                      </Popconfirm>
                    )}
                    <Divider type="vertical" />
                  </>

                  <Tooltip
                    title={
                      isPhaseXetDuyetDeCuong
                        ? 'Chỉnh sửa đề cương'
                        : 'Không thể chỉnh sửa đối với các đề cương đã được xét duyệt'
                    }
                  >
                    <Button
                      disabled={!isPhaseXetDuyetDeCuong}
                      style={
                        isPhaseXetDuyetDeCuong
                          ? {
                              backgroundColor: '#007bff',
                              color: '#fff',
                              border: '1px solid #007bff',
                            }
                          : undefined
                      }
                      onClick={() => {
                        setVisibleFormDeCuong(true);
                        setDanhSachDuToanKinhPhi(record?.deCuongKhcn?.duToanKinhPhi ?? []);
                        setDanhSachSanPhamDeCuong(record?.deCuongKhcn?.sanPhamDeCuong ?? []);
                        setDanhSachTimelineDeCuong(record?.deCuongKhcn?.timeline ?? []);
                        setRecord(record);
                      }}
                      shape="circle"
                      icon={<FileOutlined />}
                    />
                  </Tooltip>
                </>
              ) : (
                elementNoAccess
              )
            }
          >
            <Button type="primary" icon={<MenuOutlined />} />
          </Popover>
        );
      },
    },
    {
      // cot thao tac man tiep nhan thuc hien
      title: 'Thao tác',
      align: 'center',
      width: 100,
      fixed: 'right',
      hide: props.phase !== EPhaseDeTaiKHCN.THUC_HIEN,
      render: (record: DeTaiKHCN.Record) => {
        const isThucHienDaTiepNhan = [
          ETrangThaiThucHien.DUOC_TIEP_NHAN,
          ETrangThaiThucHien.KHONG_TIEP_NHAN,
        ].includes(record.trangThaiThucHien);
        const isPhaseThucHien = record.phaseDeTaiKhcn === EPhaseDeTaiKHCN.THUC_HIEN;
        const isPhaseNghiemThu = record.phaseDeTaiKhcn === EPhaseDeTaiKHCN.NGHIEM_THU;
        const canReset =
          (isThucHienDaTiepNhan && isPhaseThucHien) ||
          (isPhaseNghiemThu && record.trangThaiNghiemThu === ETrangThaiNghiemThu.CHUA_DUYET);
        // const canEdit =
        //   (access.canBoPhongQLKH &&
        //     [ELoaiDeTai.C, ELoaiDeTai.D].includes(record.dangKyKhcn.loaiDeTai)) ||
        //   (access.canBoQLKHDonVi &&
        //     [ELoaiDeTai.A, ELoaiDeTai.B].includes(record.dangKyKhcn.loaiDeTai));
        const canEdit = access.canBoPhongQLKH || access.canBoQLKHDonVi;
        return (
          <Popover
            placement="left"
            content={
              canEdit ? (
                <>
                  <Tooltip
                    title={
                      canReset
                        ? 'Chuyển về chưa tiếp nhận'
                        : 'Chỉ có thể chuyển về chưa tiếp nhận đối với các đề cương đã được tiếp nhận hoặc không được tiếp nhận'
                    }
                  >
                    <Button
                      disabled={!canReset}
                      onClick={() => {
                        chuyenVienResetTrangThaiChuaTiepNhanModel(
                          record._id,
                          recordDotDangKy?._id ?? '',
                          EPhaseDeTaiKHCN.THUC_HIEN,
                          props.getData,
                        );
                      }}
                      shape="circle"
                      icon={<RollbackOutlined />}
                    />
                  </Tooltip>
                  <Divider type="vertical" />

                  <>
                    {record?.lockThucHien ? (
                      <>
                        <Tooltip
                          title={
                            isThucHienDaTiepNhan
                              ? 'Đề xuất nghiệm thu đã được tiếp nhận'
                              : 'Tiếp nhận đề xuất nghiệm thu'
                          }
                        >
                          <Button
                            disabled={isThucHienDaTiepNhan}
                            onClick={() => {
                              setVisibleForm(true);
                              setRecord(record);
                              setTypeXuLy(EThaoTacDeTai.TIEP_NHAN_THUC_HIEN);
                              setDanhSachDuToanKinhPhi(record?.deCuongKhcn?.duToanKinhPhi ?? []);
                              setDanhSachSanPhamDeCuong(record?.deCuongKhcn?.sanPhamDeCuong ?? []);
                              setDanhSachTimelineDeCuong(record?.deCuongKhcn?.timeline ?? []);
                            }}
                            type="primary"
                            shape="circle"
                            icon={<CheckOutlined />}
                          />
                        </Tooltip>
                        <Divider type="vertical" />
                        <Popconfirm
                          disabled={isThucHienDaTiepNhan}
                          onConfirm={() => {
                            handleChuyenVienLockOrUnlockDeTai(record, 'unlock');
                          }}
                          title="Bạn có chắc chắn hủy nộp đề xuất nghiệm thu cho đề tài này?"
                        >
                          <Tooltip
                            title={
                              isThucHienDaTiepNhan
                                ? 'Không thể hủy nộp với các đề xuất nghiệm thu đã được tiếp nhận'
                                : 'Hủy nộp đề xuất nghiệm thu'
                            }
                          >
                            <Button
                              disabled={isThucHienDaTiepNhan}
                              shape="circle"
                              icon={<UnlockOutlined />}
                            />
                          </Tooltip>
                        </Popconfirm>
                      </>
                    ) : (
                      <Popconfirm
                        disabled={!canEdit}
                        onConfirm={() => {
                          handleChuyenVienLockOrUnlockDeTai(record, 'lock');
                        }}
                        title="Bạn có chắc chắn nộp đề xuất nghiệm thu cho đề tài này?"
                      >
                        <Tooltip title="Nộp đề xuất nghiệm thu">
                          <Button disabled={!canEdit} shape="circle" icon={<LockOutlined />} />
                        </Tooltip>
                      </Popconfirm>
                    )}
                    <Divider type="vertical" />
                  </>

                  <Tooltip
                    title={
                      isPhaseThucHien
                        ? 'Chỉnh sửa minh chứng quá trình thực hiện đề tài'
                        : 'Không thể chỉnh sửa đối với các đề xuất nghiệm thu đã được tiếp nhận'
                    }
                  >
                    <Button
                      disabled={!isPhaseThucHien}
                      style={
                        isPhaseThucHien && canEdit
                          ? {
                              backgroundColor: '#007bff',
                              color: '#fff',
                              border: '1px solid #007bff',
                            }
                          : undefined
                      }
                      onClick={() => {
                        setTypeXuLy(EThaoTacDeTai.CHUYEN_VIEN_CHINH_SUA_THUC_HIEN);
                        setVisibleFormThucHienDeTai(true);
                        setDanhSachSanPhamDeCuong(record?.deCuongKhcn?.sanPhamDeCuong ?? []);
                        setDanhSachTimelineDeCuong(record?.deCuongKhcn?.timeline ?? []);
                        setRecord(record);
                      }}
                      shape="circle"
                      icon={<UploadOutlined />}
                    />
                  </Tooltip>
                </>
              ) : (
                elementNoAccess
              )
            }
          >
            <Button type="primary" icon={<MenuOutlined />} />
          </Popover>
        );
      },
    },
    {
      // cot thao tac man xet duyet nghiem thu sau hoi dong
      title: 'Thao tác',
      align: 'center',
      width: 100,
      fixed: 'right',
      hide: props.phase !== EPhaseDeTaiKHCN.NGHIEM_THU,
      render: (record: DeTaiKHCN.Record) => {
        const isNghiemThuDaDuyet =
          record.trangThaiNghiemThu === ETrangThaiNghiemThu.DUYET ||
          record.trangThaiNghiemThu === ETrangThaiNghiemThu.KHONG_DUYET;
        const canReset =
          isNghiemThuDaDuyet && record.hoanThanh === false && record.lockSauNghiemThu === false;
        const canEdit =
          (access.canBoPhongQLKH &&
            [ELoaiDeTai.C, ELoaiDeTai.D].includes(record.dangKyKhcn.loaiDeTai)) ||
          (access.canBoQLKHDonVi &&
            [ELoaiDeTai.A, ELoaiDeTai.B].includes(record.dangKyKhcn.loaiDeTai));
        return (
          <Popover
            placement="left"
            content={
              canEdit ? (
                <>
                  <Tooltip
                    title={
                      canReset
                        ? 'Chuyển về chưa duyệt'
                        : 'Chỉ có thể chuyển về chưa duyệt đối với các sản phẩm nghiệm thu đã được duyệt hoặc không duyệt'
                    }
                  >
                    <Button
                      disabled={!canReset}
                      onClick={() => {
                        chuyenVienResetTrangThaiChuaTiepNhanModel(
                          record._id,
                          recordDotDangKy?._id ?? '',
                          EPhaseDeTaiKHCN.NGHIEM_THU,
                          props.getData,
                        );
                      }}
                      shape="circle"
                      icon={<RollbackOutlined />}
                    />
                  </Tooltip>
                  <Divider type="vertical" />

                  {!isNghiemThuDaDuyet && (
                    <>
                      {record?.lockNghiemThu ? (
                        <>
                          <Tooltip title="Xét duyệt sản phẩm nghiệm thu">
                            <Button
                              disabled={!canEdit}
                              onClick={() => {
                                setVisibleForm(true);
                                setRecord(record);
                                setTypeXuLy(EThaoTacDeTai.XET_DUYET_NGHIEM_THU);
                                setDanhSachSanPhamDeCuong(
                                  record?.deCuongKhcn?.sanPhamDeCuong ?? [],
                                );
                                setDanhSachTimelineDeCuong(record?.deCuongKhcn?.timeline ?? []);
                              }}
                              type="primary"
                              shape="circle"
                              icon={<CheckOutlined />}
                            />
                          </Tooltip>
                          <Divider type="vertical" />
                          <Popconfirm
                            disabled={!canEdit}
                            onConfirm={() => {
                              handleChuyenVienLockOrUnlockDeTai(record, 'unlock');
                            }}
                            title="Bạn có chắc chắn hủy nộp sản phẩm nghiệm thu cho đề tài này?"
                          >
                            <Tooltip title="Hủy nộp sản phẩm nghiệm thu">
                              <Button
                                disabled={!canEdit}
                                shape="circle"
                                icon={<UnlockOutlined />}
                              />
                            </Tooltip>
                          </Popconfirm>
                        </>
                      ) : (
                        <Popconfirm
                          disabled={!canEdit}
                          onConfirm={() => {
                            handleChuyenVienLockOrUnlockDeTai(record, 'lock');
                          }}
                          title="Bạn có chắc chắn nộp sản phẩm nghiệm thu cho đề tài này?"
                        >
                          <Tooltip title="Nộp sản phẩm nghiệm thu">
                            <Button disabled={!canEdit} shape="circle" icon={<LockOutlined />} />
                          </Tooltip>
                        </Popconfirm>
                      )}
                      <Divider type="vertical" />
                    </>
                  )}
                  <Tooltip
                    title={
                      !isNghiemThuDaDuyet
                        ? 'Chỉnh sửa sản phẩm nghiệm thu'
                        : 'Không thể chỉnh sửa đối với các sản phẩm nghiệm thu đã được xét duyệt - không yêu cầu chỉnh sửa'
                    }
                  >
                    <Button
                      disabled={isNghiemThuDaDuyet}
                      onClick={() => {
                        // setVisibleFormNghiemThu(true);
                        setVisibleFormThucHienDeTai(true);
                        setDanhSachSanPhamDeCuong(record?.deCuongKhcn?.sanPhamDeCuong ?? []);
                        setDanhSachTimelineDeCuong(record?.deCuongKhcn?.timeline ?? []);
                        setRecord(record);
                      }}
                      shape="circle"
                      icon={<FileProtectOutlined />}
                    />
                  </Tooltip>
                </>
              ) : (
                elementNoAccess
              )
            }
          >
            <Button type="primary" icon={<MenuOutlined />} />
          </Popover>
        );
      },
    },
    {
      // cot thao tac man xet duyet nghiem thu sau hoi dong
      title: 'Thao tác',
      align: 'center',
      width: 100,
      fixed: 'right',
      hide: props.phase !== EPhaseDeTaiKHCN.SAU_NGHIEM_THU,
      render: (record: DeTaiKHCN.Record) => {
        const canEdit =
          (access.canBoPhongQLKH &&
            [ELoaiDeTai.C, ELoaiDeTai.D].includes(record.dangKyKhcn.loaiDeTai)) ||
          (access.canBoQLKHDonVi &&
            [ELoaiDeTai.A, ELoaiDeTai.B].includes(record.dangKyKhcn.loaiDeTai));
        return (
          <Popover
            placement="left"
            content={
              canEdit ? (
                <>
                  {!record.hoanThanh && (
                    <>
                      {record?.lockSauNghiemThu ? (
                        <>
                          <Tooltip title="Xác nhận hoàn thành">
                            <Button
                              disabled={!canEdit}
                              onClick={() => {
                                canBoDuyetHoanThanhDeTaiModel(record._id, props.getData);
                              }}
                              type="primary"
                              shape="circle"
                              icon={<CheckOutlined />}
                            />
                          </Tooltip>
                          <Divider type="vertical" />
                          <Popconfirm
                            disabled={!canEdit}
                            onConfirm={() => {
                              handleChuyenVienLockOrUnlockDeTai(record, 'unlock');
                            }}
                            title="Bạn có chắc chắn hủy nộp kết quả sau nghiệm thu cho đề tài này?"
                          >
                            <Tooltip title="Hủy nộp kết quả sau nghiệm thu">
                              <Button
                                disabled={!canEdit}
                                shape="circle"
                                icon={<UnlockOutlined />}
                              />
                            </Tooltip>
                          </Popconfirm>
                        </>
                      ) : (
                        <Popconfirm
                          disabled={!canEdit}
                          onConfirm={() => {
                            handleChuyenVienLockOrUnlockDeTai(record, 'lock');
                          }}
                          title="Bạn có chắc chắn nộp kết quả sau nghiệm thu cho đề tài này?"
                        >
                          <Tooltip title="Nộp kết quả sau nghiệm thu">
                            <Button disabled={!canEdit} shape="circle" icon={<LockOutlined />} />
                          </Tooltip>
                        </Popconfirm>
                      )}
                      <Divider type="vertical" />
                    </>
                  )}
                  <Tooltip
                    title={
                      !record.hoanThanh
                        ? 'Chỉnh sửa kết quả sau nghiệm thu'
                        : 'Không thể chỉnh sửa kết quả sau nghiệm thu, đề tài đã được xác nhận hoàn thành'
                    }
                  >
                    <Button
                      disabled={record.hoanThanh}
                      onClick={() => {
                        setTypeXuLy(EThaoTacDeTai.GIANG_VIEN_CHINH_SUA_SAU_NGHIEM_THU);
                        setVisibleFormSauNghiemThu(true);
                        setDanhSachKetQuaSauNghiemThu(record?.taiLieuSauNghiemThu ?? []);
                        setRecord(record);
                      }}
                      shape="circle"
                      icon={<FileProtectOutlined />}
                    />
                  </Tooltip>
                </>
              ) : (
                elementNoAccess
              )
            }
          >
            <Button type="primary" icon={<MenuOutlined />} />
          </Popover>
        );
      },
    },
  ];

  const onCancelForm = () => {
    setVisibleForm(false);
  };

  const onCancelViewDetail = () => {
    setVisibleViewDetail(false);
  };

  const isTrongThoiGianDangKy =
    moment(recordDotDangKy?.ngayBatDauDangKy).isBefore() &&
    moment(recordDotDangKy?.ngayKetThucDangKy).isAfter();

  const isView =
    access.canBoPhongQLKH &&
    [EPhaseDeTaiKHCN.TIEP_NHAN_DANG_KY, EPhaseDeTaiKHCN.NOP_DE_CUONG].includes(props.phase);
  return (
    <>
      <TableBase
        otherProps={{ scroll: { x: isView ? 2000 : 1600 } }}
        loading={loading || loadingGiangVien}
        dependencies={[page, limit, condition, recordDotDangKy?._id, trangThaiDeTaiQLKH]}
        hideCard
        total={props.phase === EPhaseDeTaiKHCN.DANG_KY ? totalGiangVien : undefined}
        columns={columns}
        modelName="detaikhcn"
        getData={props.getData}
        emptyText="Bạn chưa có thông tin đề tài NCKH năm nay!"
      >
        {props.phase === EPhaseDeTaiKHCN.DANG_KY && (
          <Button
            title={
              props.phase === EPhaseDeTaiKHCN.DANG_KY && isTrongThoiGianDangKy
                ? ''
                : 'Ngoài thời gian đăng ký'
            }
            disabled={
              props.phase !== EPhaseDeTaiKHCN.DANG_KY || (recordDotDangKy && !isTrongThoiGianDangKy)
            }
            onClick={onClickCreate}
            style={{ marginRight: 8 }}
            type="primary"
            icon={<PlusCircleOutlined />}
          >
            Thêm mới
          </Button>
        )}
        <FilterDeTai
          condition={condition}
          setCondition={setCondition}
          setPage={setPage}
          type={props.phase}
          hidePhaseDeTai={props.phase !== EPhaseDeTaiKHCN.DANG_KY}
          hideLoaiDeTai
          hideTrangThaiDeTai
          hideTrangThaiKhoaGiangVien={props.phase !== EPhaseDeTaiKHCN.DANG_KY}
          hideTrangThaiKhoaCanBo={props.phase === EPhaseDeTaiKHCN.DANG_KY}
          hideButtonThemDot={props.phase === EPhaseDeTaiKHCN.DANG_KY}
          hideDonVi={props.phase === EPhaseDeTaiKHCN.DANG_KY}
        />

        <>
          <Dropdown
            overlay={
              recordDotDangKy?._id ? (
                <Menu
                  onClick={async (val: { key: any }) => {
                    if (val.key === 'Bảng tổng hợp') {
                      exportBangTongHopDangKyDeTaiNhomABModel(recordDotDangKy?._id ?? '');
                    } else exportAllDeTaiByTrangThaiModel(props.initCondition);
                  }}
                >
                  {access.canBoQLKHDonVi && props.phase === EPhaseDeTaiKHCN.TIEP_NHAN_DANG_KY && (
                    <Menu.Item key={'Bảng tổng hợp'}>Bảng tổng hợp đề tài A,B</Menu.Item>
                  )}
                  <Menu.Item key={ETrangThaiDangKy.CHUA_TIEP_NHAN}>Danh sách đề tài</Menu.Item>
                </Menu>
              ) : (
                <div />
              )
            }
            key="ellipsis"
          >
            <Tooltip title={!recordDotDangKy?._id ? 'Hãy chọn 1 đợt đăng ký' : ''}>
              <Button
                style={{ marginRight: 8 }}
                disabled={!recordDotDangKy?._id}
                loading={loading}
                type="primary"
                icon={<ExportOutlined />}
              >
                Xuất DS
              </Button>
            </Tooltip>
          </Dropdown>
          {/* <Tooltip title={!recordDotDangKy?._id ? 'Hãy chọn 1 đợt đăng ký' : ''}>
              <Button
                onClick={() => {
                  setVisibleFormImportBienBan(true);
                }}
                disabled={!recordDotDangKy?._id}
                loading={loading}
                type="primary"
                icon={<ExportOutlined />}
              >
                Import biên bản
              </Button>
            </Tooltip> */}
        </>

        {/* {props.phase === EPhaseDeTaiKHCN.XET_DUYET_DANG_KY &&
          trangThaiDeTaiQLKH === ETrangThaiDeTaiQuanLyKhoaHoc.DUYET && (
            <Button
              title={recordDotDangKy?._id ? '' : 'Hãy chọn 1 đợt'}
              disabled={!recordDotDangKy?._id}
              loading={loading}
              type="primary"
              icon={<ExportOutlined />}
              onClick={() => {
                setVisibleExportFormQuyetDinhGiao(true);
              }}
            >
              Xuất DS quyết định giao
            </Button>
          )} */}
      </TableBase>
      <Modal
        destroyOnClose
        width={900}
        visible={visibleForm}
        bodyStyle={{ padding: 0 }}
        footer={false}
        onCancel={onCancelForm}
      >
        {[
          EThaoTacDeTai.GIANG_VIEN_THEM_MOI_DE_TAI,
          EThaoTacDeTai.GIANG_VIEN_CHINH_SUA_DE_TAI,
          EThaoTacDeTai.CHUYEN_VIEN_CHINH_SUA_DE_TAI,
        ].includes(typeXuLy) && <FormDangKyDeTai type={typeXuLy} getData={props.getData} />}

        {typeXuLy === EThaoTacDeTai.TIEP_NHAN_DE_TAI && (
          <FormTiepNhanDeTai getData={props.getData} />
        )}
        {typeXuLy === EThaoTacDeTai.XET_DUYET_DE_TAI && (
          <FormXetDuyetDeTaiSauHoiDong getData={props.getData} />
        )}

        {typeXuLy === EThaoTacDeTai.TIEP_NHAN_DE_CUONG && (
          <FormTiepNhanDeCuong getData={props.getData} />
        )}
        {typeXuLy === EThaoTacDeTai.XET_DUYET_DE_CUONG && (
          <FormXetDuyetDeCuongSauHoiDong getData={props.getData} />
        )}
        {typeXuLy === EThaoTacDeTai.TIEP_NHAN_THUC_HIEN && (
          <FormTiepNhanThucHienDeTai getData={props.getData} />
        )}
        {typeXuLy === EThaoTacDeTai.XET_DUYET_NGHIEM_THU && (
          <FormXetDuyetNghiemThuSauHoiDong getData={props.getData} />
        )}
      </Modal>

      <Modal
        destroyOnClose
        visible={visibleFormDeCuong}
        bodyStyle={{ padding: 0 }}
        footer={false}
        onCancel={onCancelFormDeCuong}
      >
        {/* <FormNopDeCuong phase={props.phase} getData={props.getData} /> */}
        <FormNopDeCuong2022 getData={props.getData} />
      </Modal>

      <Modal
        destroyOnClose
        width={1200}
        visible={visibleFormThucHienDeTai}
        bodyStyle={{ padding: 0 }}
        footer={false}
        onCancel={onCancelFormThucHienDeTai}
      >
        <FormThucHienDeTai phase={props.phase} getData={props.getData} />
      </Modal>
      <Modal
        destroyOnClose
        width={1200}
        visible={visibleFormSauNghiemThu}
        bodyStyle={{ padding: 0 }}
        footer={false}
        onCancel={onCancelFormSauNghiemThu}
      >
        <FormSauNghiemThu phase={props.phase} getData={props.getData} />
      </Modal>

      <Modal
        destroyOnClose
        title="Chi tiết đề tài"
        bodyStyle={{ padding: 0 }}
        width={1000}
        onCancel={onCancelViewDetail}
        visible={visibleViewDetail}
        footer={
          <Button onClick={onCancelViewDetail} type="primary">
            OK
          </Button>
        }
      >
        <ViewThongTinDangKy phase={props.phase} />
      </Modal>
      {/* <Modal
        destroyOnClose
        width={700}
        visible={visibleFormQuyetDinhGiao}
        onCancel={onCancelFormQuyetDinhGiao}
        title="Quyết định giao"
        footer={false}
      >
        <FormQuyetDinhGiao getData={props.getData} onCancel={onCancelFormQuyetDinhGiao} />
      </Modal>
      <Modal
        destroyOnClose
        width={600}
        visible={visibleFormExportQuyetDinhGiao}
        onCancel={onCancelFormExportQuyetDinhGiao}
        title="Quyết định giao"
        footer={false}
      >
        <FormExportQuyetDinhGiao onCancel={onCancelFormExportQuyetDinhGiao} />
      </Modal> */}

      <Modal
        bodyStyle={{ padding: 0 }}
        destroyOnClose
        width={600}
        visible={visibleFormImportBienBan}
        onCancel={onCancelFormImportBienBan}
        footer={false}
      >
        <FormImportBienBan onCancel={onCancelFormImportBienBan} />
      </Modal>
    </>
  );
};

export default TableDeTai;
