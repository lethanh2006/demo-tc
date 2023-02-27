import FilterDonVi from '@/components/FitlerDonVi';
import ViewThongTinDangKy from '@/pages/QuanLyKhoaHocV2/DangKyDeTai/components/ViewThongTinDangKy';
import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import {
  ELoaiHoiDongKHCN,
  EPhaseDeTaiKHCN,
  MapKeyTrangThaiAndColorByLoaiHoiDong,
  MapKeyTrangThaiDeTai,
} from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { currencyFormat } from '@/utils/utils';
import { CheckOutlined, DeleteOutlined, FormOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { Button, Modal, Popconfirm, Popover, Table, Tooltip, Typography } from 'antd';
import moment from 'moment';
import { useCallback, useState } from 'react';
import { useModel } from 'umi';
import FormDeTai from './FormDeTai';
import FormNhanXet from './FormNhanXet';
import FormXetDuyetDeCuongTrongHoiDong from './FormXetDuyetDeCuongTrongHoiDong';
import FormXetDuyetDeTaiTrongHoiDong from './FormXetDuyetDeTaiTrongHoiDong';
import FormXetDuyetNghiemThuTrongHoiDong from './FormXetDuyetNghiemThuTrongHoiDong';
import ViewNhanXet from './ViewNhanXet';

const TableDeTai = (props: {
  mode: 'view' | 'edit' | 'capnhatketquahop' | 'nhanxet' | 'quyetdinhgiao';
  fieldName: 'DeTai';
  modelName: any;
  hideOnCell?: boolean;
  hideFilter?: boolean;
  hideColumnTrangThai?: boolean;
  showMaDeTai?: boolean;
}) => {
  const { fieldName, modelName } = props;
  const model = useModel(modelName);
  const {
    loaiHoiDong,
    record: recordHoiDong,
    visibleFormNhanXet,
    setVisibleFormNhanXet,
    canBoGetNhanXetDeTaiModel,
    loading,
  } = useModel('hoidongkhcn');
  const {
    setDanhSachCongTacVien,
    setRecord: setRecordDeTai,
    setVisibleForm: setVisibleFormDeTai,
    visibleForm: visibleFormDeTai,
    setDanhSachDuToanKinhPhi,
    setDanhSachSanPhamDeCuong,
    setDanhSachTimelineDeCuong,
    record: recordDeTai,
    loading: loadingDeTai,
  } = useModel('detaikhcn');

  const { record: recordDonVi } = useModel('donvi');

  const [visibleViewDetail, setVisibleViewDetail] = useState<boolean>(false);

  const [hovered, setHovered] = useState<boolean>(false);

  const danhSach = model[`danhSach${fieldName}`];
  const setDanhSach = model[`setDanhSach${fieldName}`];
  const visibleForm = model[`visibleForm${fieldName}`];
  const setVisibleForm = model[`setVisibleForm${fieldName}`];
  const setRecord = model[`setRecord${fieldName}`];
  const setEdit = model[`setEdit${fieldName}`];

  const onCancelFormCtv = useCallback(() => {
    setVisibleForm(false);
  }, []);
  const onCancelViewDetail = useCallback(() => {
    setVisibleViewDetail(false);
  }, []);

  const onCancelForm = useCallback(() => {
    setVisibleFormDeTai(false);
  }, []);

  const onCancelFormNhanXet = useCallback(() => {
    setVisibleFormNhanXet(false);
  }, []);

  const onCell = (record: DeTaiKHCN.Record) => ({
    onClick: async () => {
      if (props.hideOnCell) return;
      if (recordDeTai?._id !== record._id)
        await canBoGetNhanXetDeTaiModel(recordHoiDong?._id ?? '', record._id);
      setVisibleViewDetail(true);
      setRecordDeTai(record);
      setDanhSachCongTacVien(record?.dangKyKhcn?.danhSachCTV ?? []);
      setDanhSachDuToanKinhPhi(record?.deCuongKhcn?.duToanKinhPhi ?? []);
      setDanhSachSanPhamDeCuong(record?.deCuongKhcn?.sanPhamDeCuong ?? []);
      setDanhSachTimelineDeCuong(record?.deCuongKhcn?.timeline ?? []);
    },
    style: { cursor: 'pointer' },
  });

  const onClickThemMoiDeTai = () => {
    setVisibleForm(true);
    setRecord(undefined);
    setEdit(false);
  };

  const handleHoverChange = async (open: boolean, record: DeTaiKHCN.Record) => {
    if (recordDeTai?._id !== record._id)
      await canBoGetNhanXetDeTaiModel(recordHoiDong?._id ?? '', record._id);
    setRecordDeTai(record);
    setHovered(open);
  };

  const columns: IColumn<DeTaiKHCN.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
      render: (val) => <div>{val + 1}</div>,
      onCell,
    },

    {
      title: 'Mã đề tài',
      width: 150,
      dataIndex: 'maDeTai',
      align: 'center',
      hide: props.showMaDeTai !== true,
      render: (val) => {
        return (
          <Tooltip color="white" title={<Typography.Text copyable>{val}</Typography.Text>}>
            <div style={{ textAlign: 'center' }}>{val}</div>
          </Tooltip>
        );
      },
      onCell,
    },
    {
      title: 'Tên đề tài KHCN',
      dataIndex: ['dangKyKhcn', 'ten'],
      width: 250,
      // align: 'center',
      onCell,
    },
    {
      title: 'Chủ trì đề tài',
      dataIndex: ['dangKyKhcn', 'chuTriDeTai', 'ten'],
      width: 200,
      align: 'center',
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
        <div>
          {moment(val?.thoiGianThucHienBatDau).format('MM/YYYY')} -{' '}
          {moment(val?.thoiGianThucHienKetThuc).format('MM/YYYY')}
        </div>
      ),
      onCell,
    },

    {
      title: 'Kinh phí dự kiến',
      dataIndex: ['dangKyKhcn', 'kinhPhi'],
      align: 'center',
      width: 150,
      render: (val: DeTaiKHCN.KinhPhiDeXuat) => (
        <div>
          {currencyFormat(val?.kinhPhi)} {val?.menhGia}
        </div>
      ),
      onCell,
    },
    {
      title: 'Kinh phí xét duyệt',

      align: 'center',
      width: 150,
      render: (record: DeTaiKHCN.Record) => (
        <div>
          {currencyFormat(
            record?.xetDuyetKhcnTemp?.ketQuaXetDuyet?.kinhPhi?.kinhPhi ||
              record?.xetDuyetKhcn?.kinhPhi?.kinhPhi,
          )}{' '}
          {record?.xetDuyetKhcnTemp?.ketQuaXetDuyet?.kinhPhi?.menhGia ||
            record?.xetDuyetKhcn?.kinhPhi?.menhGia}
        </div>
      ),
      onCell,
    },
    {
      title: 'Loại đề tài',
      dataIndex: 'loaiDeTai',
      align: 'center',
      width: 120,
      search: 'filterString',
      notRegex: true,
      render: (val, record) => <div>{record?.dangKyKhcn?.loaiDeTai}</div>,
      onCell,
    },
    {
      title: 'Ngày duyệt',
      align: 'center',
      dataIndex: ['xetDuyetKhcn', 'ngayDuyet'],
      width: 120,
      hide: props.mode !== 'capnhatketquahop',
      render: (val, record) => {
        const ngayDuyet = record?.xetDuyetKhcnTemp?.ngayDuyet || val;
        return <div>{ngayDuyet ? moment(ngayDuyet).format('DD/MM/YYYY') : ''}</div>;
      },
      onCell,
    },
    // {
    //   title: 'Trạng thái lưu',
    //   width: 120,
    //   fixed: 'right',
    //   align: 'center',
    //   hide: props.mode !== 'capnhatketquahop',
    //   render: (record) => (
    //     <Tag color={record?.xetDuyetKhcnTemp ? '#dc3545' : '#28a745'}>
    //       {record?.xetDuyetKhcnTemp ? 'Chưa lưu' : 'Đã lưu'}
    //     </Tag>
    //   ),
    // },
    {
      fixed: 'right',
      title: 'Trạng thái',
      dataIndex: MapKeyTrangThaiDeTai[recordDeTai?.phaseDeTaiKhcn ?? EPhaseDeTaiKHCN.DANG_KY],
      align: 'center',
      width: 160,
      search: 'filterString',
      key: MapKeyTrangThaiDeTai[recordDeTai?.phaseDeTaiKhcn ?? EPhaseDeTaiKHCN.DANG_KY],
      notRegex: true,
      columnKey: MapKeyTrangThaiDeTai[recordDeTai?.phaseDeTaiKhcn ?? EPhaseDeTaiKHCN.DANG_KY],
      hide: props.mode === 'quyetdinhgiao' ? true : false || props.hideColumnTrangThai,
      render: (val, record) => {
        const keyObjectByPhaseDeTai =
          MapKeyTrangThaiAndColorByLoaiHoiDong?.[recordHoiDong?.loaiHoiDongKhcn || loaiHoiDong];
        const trangThai =
          record?.xetDuyetKhcnTemp?.[keyObjectByPhaseDeTai?.trangThai] ||
          record?.[keyObjectByPhaseDeTai?.trangThai] ||
          val ||
          keyObjectByPhaseDeTai?.trangThaiDefault;
        return <b style={{ color: keyObjectByPhaseDeTai?.color?.[trangThai] }}>{trangThai}</b>;
      },
      onCell,
    },
    {
      title: 'Thao tác',
      width: 80,
      fixed: 'right',
      align: 'center',
      hide: props.mode !== 'capnhatketquahop',
      render: (record: DeTaiKHCN.Record) => {
        const phase = record.phaseDeTaiKhcn;

        const disabled =
          (loaiHoiDong === ELoaiHoiDongKHCN.XET_DUYET &&
            phase !== EPhaseDeTaiKHCN.XET_DUYET_DANG_KY) ||
          (loaiHoiDong === ELoaiHoiDongKHCN.DE_CUONG &&
            phase !== EPhaseDeTaiKHCN.XET_DUYET_DE_CUONG) ||
          (loaiHoiDong === ELoaiHoiDongKHCN.NGHIEM_THU && phase !== EPhaseDeTaiKHCN.NGHIEM_THU);

        return (
          <>
            <Tooltip title="Xét duyệt">
              <Button
                disabled={disabled}
                onClick={() => {
                  setVisibleFormDeTai(true);
                  setRecordDeTai(record);
                  setDanhSachCongTacVien(record?.dangKyKhcn?.danhSachCTV ?? []);
                  setDanhSachDuToanKinhPhi(record?.deCuongKhcn?.duToanKinhPhi ?? []);
                  setDanhSachSanPhamDeCuong(record?.deCuongKhcn?.sanPhamDeCuong ?? []);
                  setDanhSachTimelineDeCuong(record?.deCuongKhcn?.timeline ?? []);
                }}
                shape="circle"
                size="small"
                type="primary"
                icon={<CheckOutlined />}
              />
            </Tooltip>
          </>
        );
      },
    },

    {
      title: 'Thao tác',
      width: 80,
      fixed: 'right',
      align: 'center',
      hide: ['view', 'capnhatketquahop', 'nhanxet'].includes(props.mode),
      render: (record) => (
        <>
          <Tooltip title="Xóa">
            <Popconfirm
              title="Bạn có chắc chắn muốn xóa?"
              onConfirm={() => {
                const listTemp = [...danhSach];
                listTemp.splice(record.index, 1);
                setDanhSach(listTemp);
              }}
            >
              <Button size="small" shape="circle" type="primary" icon={<DeleteOutlined />} />
            </Popconfirm>
          </Tooltip>
        </>
      ),
    },

    {
      title: 'Thao tác',
      width: 80,
      fixed: 'right',
      align: 'center',
      hide: ['view', 'capnhatketquahop', 'edit', 'quyetdinhgiao'].includes(props.mode),
      render: (record: DeTaiKHCN.Record) => (
        <Popover
          open={hovered}
          onOpenChange={(open) => handleHoverChange(open, record)}
          title="Nhận xét"
          content={<ViewNhanXet />}
        >
          {/* <Tooltip placement="left" title="Nhận xét"> */}
          <Button
            loading={loading}
            onClick={() => {
              setVisibleFormNhanXet(true);
            }}
            size="small"
            shape="circle"
            type="primary"
            icon={<FormOutlined />}
          />
          {/* </Tooltip> */}
        </Popover>
      ),
    },
  ];

  return (
    <div>
      {!props?.hideFilter && (
        <FilterDonVi style={{ width: 220, marginBottom: 8, marginRight: 8 }} />
      )}
      {['edit', 'quyetdinhgiao'].includes(props.mode) && (
        <Button
          onClick={onClickThemMoiDeTai}
          size="small"
          loading={loadingDeTai}
          style={{ marginBottom: 8 }}
          type="primary"
          icon={<PlusCircleOutlined />}
        >
          Thêm mới
        </Button>
      )}

      <Table
        rowKey={(record) => record._id}
        scroll={{ x: 1000 }}
        size="small"
        pagination={false}
        columns={columns.filter((item) => item.hide !== true)}
        dataSource={danhSach
          .filter((item: DeTaiKHCN.Record) =>
            recordDonVi?.id ? item.dangKyKhcn.chuTriDeTai.maDonVi === recordDonVi?.ma_don_vi : true,
          )
          .map((item: DeTaiKHCN.Record, index: number) => ({
            ...item,
            index: index,
          }))}
      />
      <Modal
        destroyOnClose
        bodyStyle={{ padding: 0 }}
        width={1200}
        footer={false}
        onCancel={onCancelFormCtv}
        visible={visibleForm}
      >
        <FormDeTai onCell={onCell} hideFilter={props?.hideFilter} />
      </Modal>
      <Modal
        destroyOnClose
        width={900}
        visible={visibleFormDeTai}
        bodyStyle={{ padding: 0 }}
        footer={false}
        onCancel={onCancelForm}
      >
        {recordDeTai?.phaseDeTaiKhcn === EPhaseDeTaiKHCN.XET_DUYET_DANG_KY && (
          <FormXetDuyetDeTaiTrongHoiDong />
        )}
        {recordDeTai?.phaseDeTaiKhcn === EPhaseDeTaiKHCN.XET_DUYET_DE_CUONG && (
          <FormXetDuyetDeCuongTrongHoiDong />
        )}
        {recordDeTai?.phaseDeTaiKhcn === EPhaseDeTaiKHCN.NGHIEM_THU && (
          <FormXetDuyetNghiemThuTrongHoiDong />
        )}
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
        {recordDeTai && <ViewThongTinDangKy phase={recordDeTai.phaseDeTaiKhcn} />}
      </Modal>
      <Modal
        destroyOnClose
        bodyStyle={{ padding: 0 }}
        width={700}
        onCancel={onCancelFormNhanXet}
        visible={visibleFormNhanXet}
        footer={false}
      >
        <FormNhanXet />
      </Modal>
    </div>
  );
};

export default TableDeTai;
