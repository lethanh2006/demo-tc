import TableBase from '@/components/Table';
import type { HoiDong } from '@/services/QuanLyKhoaHocV2/HoiDong/typings';
import {
  ELoaiHoiDongKHCN,
  EThaoTacDeTai,
  ETrangThaiHoiDongKHCN,
  MapKeyColorTrangThaiDotDangKyDeTaiQLKH,
  Setting,
} from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { calculateColorTagByTrangThaiDiemDanh } from '@/utils/utils';
import {
  DeleteOutlined,
  EditOutlined,
  ExportOutlined,
  FormOutlined,
  MailOutlined,
  RetweetOutlined,
} from '@ant-design/icons';
import { Button, Divider, Modal, Popconfirm, Popover, Tag, Tooltip } from 'antd';
import moment from 'moment';
import { useCallback, useEffect, useState } from 'react';
import { useModel } from 'umi';
import FilterDeTai from '../../TiepNhanDangKy/components/FilterDeTai';
import TableCongTacVien from '../../TiepNhanDangKy/components/TableCongTacVien';
import TableDeTai from './CapNhatKetQuaHop/TableDeTai';
import Form from './Form';
import FormImportQuyetDinhThanhLapHoiDong from './FormImportQuyetDinhThanhLapHoiDong';
import ViewDeTailHoiDong from './ViewDetail';
import ViewHopHoiDong from './ViewHopHoiDong';

const HoiDongKHCN = (props: { loaiHoiDong: ELoaiHoiDongKHCN | 'Me' }) => {
  const {
    getModel,
    loading,
    page,
    limit,
    condition: conditionHoiDong,
    setDanhSachThanhVienHoiDong,
    setDanhSachThanhVienThamDu,
    setDanhSachDeTai,
    setEdit,
    setRecord,
    setVisibleForm,
    setLoaiHoiDong,
    deleteModel,
    visibleFormCapNhatKetQuaHop,
    setVisibleFormCapNhatKetQuaHop,
    record: recordHoiDong,
    guiMailThanhVienHoiDongModel,
    getMyHoiDongModel,
    visibleViewDetail,
    setVisibleViewDetail,
    visibleFormImportQuyetDinhThanhLapHoiDong,
    setVisibleFormImportQuyetDinhThanhLapHoiDong,
    exportQuyetDinhThanhLapHoiDongModel,
  } = useModel('hoidongkhcn');

  const {
    setTypeXuLy,
    setPage,
    setCondition: setConditionDeTai,
    condition: conditionDeTai,
  } = useModel('detaikhcn');

  const { record } = useModel('dotdangkydetaikhoahoc');
  const [visibleDS, setVisibleDS] = useState<boolean>(false);
  const [fieldName, setFieldName] = useState<
    'CongTacVien' | 'ThanhVienHoiDong' | 'ThanhVienThamDu' | 'DeTai'
  >('CongTacVien');
  const [title, setTitle] = useState<string>();
  const { getUserModel, condition: conditionUser } = useModel('user');

  useEffect(() => {
    getUserModel({
      pageParam: 1,
      limitParam: 50,
      vaiTroParam: 'nhan_vien',
      containsThinhGiang: false,
    });
  }, [conditionUser]);

  useEffect(() => {
    setTypeXuLy(EThaoTacDeTai.CAP_NHAT_KET_QUA_HOP);
    if (props.loaiHoiDong !== 'Me') setLoaiHoiDong(props.loaiHoiDong);
    return () => {
      setLoaiHoiDong(ELoaiHoiDongKHCN.DANG_KY);
      setTypeXuLy(EThaoTacDeTai.GIANG_VIEN_THEM_MOI_DE_TAI);
    };
  }, []);

  const getData = () => {
    if (props.loaiHoiDong === 'Me') {
      getMyHoiDongModel();
    } else
      getModel(
        {
          dotDangKyId: record?._id,
          loaiHoiDongKhcn: props.loaiHoiDong,
        },
        'pageable',
      );
  };

  const onCancelDS = () => {
    setVisibleDS(false);
    setDanhSachDeTai([]);
    setDanhSachThanhVienHoiDong([]);
    setDanhSachThanhVienThamDu([]);
  };

  const onCancelViewDetail = useCallback(() => {
    setVisibleViewDetail(false);
    onCancelDS();
  }, []);

  const onCell = (recordHoiDongTemp: HoiDong.Record) => ({
    onClick: () => {
      setRecord(recordHoiDongTemp);
      setDanhSachDeTai(recordHoiDongTemp?.danhSachDeTai ?? []);
      setDanhSachThanhVienHoiDong(recordHoiDongTemp?.danhSachThanhVien ?? []);
      setDanhSachThanhVienThamDu(recordHoiDongTemp?.danhSachThanhVienThamGia ?? []);
      setVisibleViewDetail(true);
    },
    style: { cursor: 'pointer' },
  });

  const columns: IColumn<HoiDong.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
      onCell,
    },
    {
      title: 'Đợt đăng ký',
      dataIndex: ['dotDangKy', 'ten'],
      width: 150,
      align: 'center',
      onCell,
    },
    {
      title: 'Đơn vị',
      dataIndex: ['nguoiTao', 'tenDonVi'],
      width: 150,
      align: 'center',
      search: 'search',
      onCell,
    },
    {
      title: 'Tên hội đồng',
      dataIndex: 'ten',
      width: 200,
      align: 'center',
      search: 'search',
      onCell,
    },
    {
      title: 'Loại hội đồng',
      dataIndex: 'loaiHoiDongKhcn',
      width: 200,
      align: 'center',
      onCell,
    },
    {
      title: 'Ngày tổ chức',
      dataIndex: 'thoiGianBatDau',
      width: 150,
      align: 'center',
      render: (val) => <div>{val ? moment(val).format('HH:mm DD/MM/YYYY') : ''}</div>,
      onCell,
    },
    // {
    //   title: 'Ngày kết thúc',
    //   dataIndex: 'thoiGianKetThuc',
    //   width: 150,
    //   align: 'center',
    //   render: (val) => <div>{val ? moment(val).format('HH:mm DD/MM/YYYY') : ''}</div>,
    // },
    {
      title: 'DS thành viên hội đồng',
      dataIndex: 'danhSachThanhVien',
      width: 150,
      align: 'center',
      render: (val) => (
        <Button
          onClick={() => {
            setFieldName('ThanhVienHoiDong');
            setDanhSachThanhVienHoiDong(val || []);
            setVisibleDS(true);
            setTitle('Danh sách thành viên hội đồng');
          }}
          type="link"
        >
          {val?.length ?? 0} thành viên
        </Button>
      ),
    },
    {
      title: 'DS thành viên tham dự',
      dataIndex: 'danhSachThanhVienThamGia',
      width: 150,
      align: 'center',
      render: (val) => (
        <Button
          onClick={() => {
            setFieldName('ThanhVienThamDu');
            setDanhSachThanhVienThamDu(val || []);
            setVisibleDS(true);
            setTitle('Danh sách thành viên tham dự');
          }}
          type="link"
        >
          {val?.length ?? 0} thành viên
        </Button>
      ),
    },
    {
      title: 'DS đề tài duyệt',
      dataIndex: 'danhSachDeTai',
      width: 150,
      align: 'center',
      render: (val) => (
        <Button
          onClick={() => {
            setFieldName('DeTai');
            setDanhSachDeTai(val || []);
            setVisibleDS(true);
            setTitle('Danh sách đề tài duyệt');
          }}
          type="link"
        >
          {val?.length ?? 0} đề tài
        </Button>
      ),
    },
    // {
    //   title: 'Người tạo',
    //   width: 100,
    //   dataIndex: ['nguoiTao', 'ten'],
    //   align: 'center',
    // },
    // {
    //   title: 'Ngày tạo',
    //   width: 120,
    //   dataIndex: 'createdAt',
    //   align: 'center',
    //   render: (val) => <div>{moment(val).format('DD/MM/YYYY')}</div>,
    // },
    {
      title: 'Trạng thái diễn ra',
      width: 150,
      dataIndex: 'hetHan',
      align: 'center',
      render: (val) => <Tag color={MapKeyColorTrangThaiDotDangKyDeTaiQLKH[val]}>{val}</Tag>,
      onCell,
    },
    {
      title: 'Kết quả họp',
      fixed: 'right',
      width: 120,
      align: 'center',
      render: (recordHoiDongTemp: HoiDong.Record) => (
        <b
          style={{
            color: recordHoiDongTemp?.bienBanUrl?.length ? '#28a745' : Setting.primaryColor,
          }}
        >
          {recordHoiDongTemp?.bienBanUrl?.length
            ? 'Đã cập nhật kết quả họp'
            : 'Chưa cập nhật kết quả họp'}
        </b>
      ),
      onCell,
    },
    {
      fixed: 'right',
      title: 'Thao tác',
      width: 80,
      align: 'center',
      hide: props.loaiHoiDong === 'Me',
      render: (recordHoiDongTemp: HoiDong.Record) => {
        const isDaDienRa = moment(recordHoiDongTemp.thoiGianBatDau).isBefore();
        return (
          <Popover
            placement="left"
            content={
              <>
                <Tooltip
                  title={
                    isDaDienRa
                      ? 'Không thể chỉnh sửa, đã tới thời gian tổ chức hội đồng)'
                      : 'Chỉnh sửa'
                  }
                >
                  <Button
                    disabled={isDaDienRa}
                    onClick={() => {
                      setDanhSachDeTai(recordHoiDongTemp?.danhSachDeTai ?? []);
                      setDanhSachThanhVienHoiDong(recordHoiDongTemp?.danhSachThanhVien ?? []);
                      setDanhSachThanhVienThamDu(recordHoiDongTemp?.danhSachThanhVienThamGia ?? []);
                      setEdit(true);
                      setVisibleForm(true);
                      setRecord(recordHoiDongTemp);
                    }}
                    shape="circle"
                    icon={<FormOutlined />}
                  />
                </Tooltip>
                <Divider type="vertical" />
                <Tooltip
                  title={isDaDienRa ? 'Không thể xóa, đã tới thời gian tổ chức hội đồng)' : 'Xóa'}
                >
                  <Popconfirm
                    disabled={isDaDienRa}
                    title="Bạn có chắc chắn muốn xóa?"
                    onConfirm={() => {
                      deleteModel(recordHoiDongTemp?._id ?? '', getData);
                    }}
                  >
                    <Button
                      disabled={isDaDienRa}
                      shape="circle"
                      icon={<DeleteOutlined />}
                      type="primary"
                    />
                  </Popconfirm>
                </Tooltip>
                <Divider type="vertical" />
                <Tooltip title={'Gửi thông tin cho thành viên hội đồng'}>
                  <Popconfirm
                    title="Bạn có chắc chắn gửi thông tin cho thành viên hội đồng?"
                    onConfirm={() => {
                      guiMailThanhVienHoiDongModel(recordHoiDongTemp._id);
                    }}
                  >
                    <Button shape="circle" icon={<MailOutlined />} type="primary" />
                  </Popconfirm>
                </Tooltip>
                <Divider type="vertical" />
                <Tooltip title="Cập nhật kết quả họp">
                  <Button
                    disabled={recordHoiDongTemp?.hetHan === ETrangThaiHoiDongKHCN.CHUA_DIEN_RA}
                    onClick={() => {
                      setDanhSachDeTai(recordHoiDongTemp?.danhSachDeTai ?? []);
                      setDanhSachThanhVienHoiDong(
                        recordHoiDongTemp?.danhSachThanhVien.map((item) => ({
                          ...item,
                          color: calculateColorTagByTrangThaiDiemDanh(item.trangThaiDiemDanh),
                        })),
                      );
                      setVisibleFormCapNhatKetQuaHop(true);
                      setRecord(recordHoiDongTemp);
                    }}
                    shape="circle"
                    icon={<RetweetOutlined />}
                  />
                </Tooltip>
                {/* <Divider type="vertical" /> */}
                {/* <Tooltip title="Tải lên quyết định thành lập hội đồng">
                  <Button
                    type="primary"
                    loading={loading}
                    onClick={() => {
                      setVisibleFormImportQuyetDinhThanhLapHoiDong(true);
                      setRecord(recordHoiDongTemp);
                    }}
                    shape="circle"
                    icon={<ImportOutlined />}
                  />
                </Tooltip> */}
                <Divider type="vertical" />
                <Tooltip title="Xuất quyết định thành lập hội đồng">
                  <Button
                    loading={loading}
                    onClick={() => {
                      if (props.loaiHoiDong !== 'Me')
                        exportQuyetDinhThanhLapHoiDongModel(
                          recordHoiDongTemp._id,
                          props.loaiHoiDong,
                        );
                    }}
                    shape="circle"
                    icon={<ExportOutlined />}
                  />
                </Tooltip>
              </>
            }
          >
            <Button size="small" icon={<EditOutlined />} type="primary" />
          </Popover>
        );
      },
    },
  ];

  return (
    <>
      <TableBase
        widthDrawer={1000}
        hascreate={props.loaiHoiDong !== 'Me'}
        title="Hội đồng KHCN"
        columns={columns}
        modelName="hoidongkhcn"
        loading={loading}
        Form={Form}
        dependencies={[page, limit, conditionHoiDong, record?._id]}
        getData={getData}
      >
        <FilterDeTai
          setCondition={setConditionDeTai}
          setPage={setPage}
          condition={conditionDeTai}
          hideDonVi
          hideTrangThaiDeTai
          hidePhaseDeTai
          hideButtonThemDot
          hideLoaiDeTai
          hideTrangThaiKhoaGiangVien
          hideTrangThaiKhoaCanBo
        />
      </TableBase>
      <Modal
        width={1200}
        bodyStyle={{ padding: 12 }}
        title={title}
        visible={visibleDS}
        onCancel={onCancelDS}
        footer={
          <Button type="primary" onClick={onCancelDS}>
            OK
          </Button>
        }
      >
        {fieldName === 'DeTai' ? (
          <TableDeTai modelName="hoidongkhcn" mode="view" fieldName="DeTai" />
        ) : (
          <TableCongTacVien modelName="hoidongkhcn" mode="view" fieldName={fieldName} />
        )}
      </Modal>
      <Modal
        destroyOnClose
        closeIcon={<div />}
        maskClosable={false}
        width={1200}
        footer={false}
        visible={visibleFormCapNhatKetQuaHop}
        title="Họp hội đồng"
      >
        <ViewHopHoiDong getData={getData} />
      </Modal>
      <Modal
        destroyOnClose
        width={500}
        footer={false}
        visible={visibleFormImportQuyetDinhThanhLapHoiDong}
        onCancel={() => {
          setVisibleFormImportQuyetDinhThanhLapHoiDong(false);
        }}
        title="Tải lên quyết định thành lập hội đồng"
      >
        <FormImportQuyetDinhThanhLapHoiDong />
      </Modal>
      <Modal
        footer={
          <Button type="primary" onClick={onCancelViewDetail}>
            OK
          </Button>
        }
        destroyOnClose
        width={1000}
        title="Chi tiết hội đồng"
        onCancel={onCancelViewDetail}
        visible={visibleViewDetail}
      >
        {recordHoiDong && (
          <ViewDeTailHoiDong loaiHoiDong={props.loaiHoiDong} record={recordHoiDong} />
        )}
      </Modal>
    </>
  );
};

export default HoiDongKHCN;
