import { PlusOutlined } from '@ant-design/icons';
import { Button, Modal, Tag, Typography, Card, Popconfirm, DatePicker } from 'antd';
import { useModel } from 'umi';
import FormSuKien from './components/Form';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { Calendar, momentLocalizer, Views } from 'react-big-calendar';
import withDragAndDrop from 'react-big-calendar/lib/addons/dragAndDrop';
import 'react-big-calendar/lib/addons/dragAndDrop/styles.css';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { SuKien } from '@/services/sukien/typings';
import { ECanBoNhanVien } from '@/utils/constants';

const messages = {
  allDay: 'Cả ngày',
  previous: 'Trước',
  next: 'Sau',
  today: 'Hôm nay',
  month: 'Tháng',
  week: 'Tuần',
  day: 'Ngày',
  agenda: 'Chung',
  date: 'Ngày',
  time: 'Thời gian',
  event: 'Sự kiện',
  showMore: (total: number) => `+ Xem thêm (${total})`,
};

const kieuXoa = {
  xoaSingle: 'xoaSingle',
  xoaAll: 'xoaAll',
  xoaFuture: 'xoaFuture',
};

const tmp: any = Calendar;
const DnDCalendar = withDragAndDrop(tmp);

const index = () => {
  const {
    getSuKienPageableModel,
    deleteSuKienModel,
    setEdit,
    record,
    setRecord,
    setVisibleForm,
    danhSach,
    visibleForm,
    putSuKienAdminModel,
    visible,
    setVisible,
  } = useModel('sukien');
  const {
    getLopHanhChinhAdminModel,
    condition: condLopHanhChinh,
    getAllHinhThucDaoTaoModel,
  } = useModel('lophanhchinh');
  const { getAllNganhModel } = useModel('nganh');
  const { adminGetLopTinChi, condition: condLopTinChi } = useModel('loptinchi');
  const { getKhoaHocModel } = useModel('khoahoc');
  const { getAllDonViModel } = useModel('donvi');
  const { conditionNguoiDungCuThe, getUserMetaDataFilterModel, setConditionNguoiDungCuThe } =
    useModel('user');
  const localizer = momentLocalizer(moment);
  // const [view, setView] = useState<string>('week');

  useEffect(() => {
    getSuKienPageableModel();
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
    getAllHinhThucDaoTaoModel();
    getAllDonViModel();
    getAllNganhModel();
    getKhoaHocModel({ pageParam: 1, limitParam: 1000 });
    return () => {
      setConditionNguoiDungCuThe({});
    };
  }, []);

  const themMoiSuKien = (event?: any) => {
    // const weekStartNumber = moment(event?.start, 'DD-MM-YYYY').week();
    // const weekCurrentNumber = moment().week();

    setRecord({
      thoiGianBatDau: event?.start?.toISOString(),
      thoiGianKetThuc: event?.end?.toISOString(),
    } as SuKien.Record);
    setVisibleForm(true);
    setEdit(false);
  };

  const handleSelect = (event: any) => {
    themMoiSuKien(event);
  };

  const dataSuKien = danhSach?.map((event: any) => {
    return {
      ...event,
      start: moment(event?.thoiGianBatDau).toDate(),
      end: moment(event?.thoiGianKetThuc).toDate(),
      title: event?.tenSuKien,
      desc: event?.diaDiem,
    };
  });

  const eventPropGetter = () => {
    return {
      style: {
        backgroundColor: 'rgb(3, 155, 229)',
        border: '1px solid rgb(3, 155, 229)',
        fontSize: '15px',
      },
    };
  };

  const moveEvent = (event: any) => {
    const ngayBatDau = event.start.toISOString();
    const ngayKetThuc = event.end.toISOString();
    const kieuUpdate = 'updateSingle';
    delete event?.event?.end;
    delete event?.event?.start;
    putSuKienAdminModel(
      event?.event?._id,
      {
        ...event?.event,
        thoiGianBatDau: ngayBatDau,
        thoiGianKetThuc: ngayKetThuc,
      },
      kieuUpdate,
    );
  };

  return (
    <Card
      bodyStyle={{ padding: 0 }}
      style={{ height: '100%' }}
      bordered={false}
      title="Quản lý sự kiện"
    >
      <Card
        title={
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setVisibleForm(true)}>
            Thêm mới
          </Button>
        }
      >
        <DnDCalendar
          // onView={(viewType) => {
          //   setView(viewType);
          // }}
          // onNavigate={(newDate) => {
          // const weekCurrent: number = moment(newDate).week();
          // const yearCurrent: number = moment(newDate).year();
          // setWeek(weekCurrent);
          // setYear(yearCurrent);
          // }}
          localizer={localizer}
          selectable
          events={dataSuKien}
          defaultView={Views.WEEK}
          scrollToTime={new Date(1970, 1, 1, 6)}
          defaultDate={new Date()}
          onEventDrop={moveEvent}
          onEventResize={moveEvent}
          onSelectEvent={(event: any) => {
            setVisible(true);
            setRecord(event);
          }}
          onSelectSlot={handleSelect}
          messages={messages}
          views={['month', 'week']}
          style={{ height: 600 }}
          min={moment('0000', 'HHmm').toDate()}
          max={moment('2359', 'HHmm').toDate()}
          popup
          eventPropGetter={eventPropGetter}
          showMultiDayTimes
        />
        <Modal
          visible={visibleForm}
          width={600}
          onOk={() => {
            setVisibleForm(false);
            setConditionNguoiDungCuThe({});
            setEdit(false);
            setRecord({} as SuKien.Record);
          }}
          onCancel={() => {
            setVisibleForm(false);
            setConditionNguoiDungCuThe({});
            setEdit(false);
            setRecord({} as SuKien.Record);
          }}
          destroyOnClose
          bodyStyle={{ padding: 0 }}
          footer={false}
        >
          <FormSuKien />
        </Modal>
        <Modal
          title="Chi tiết sự kiện"
          visible={visible}
          width={700}
          onOk={() => setVisible(false)}
          onCancel={() => {
            setVisible(false);
            setRecord({} as SuKien.Record);
          }}
          destroyOnClose
          footer={
            record && record?.lapLai
              ? [
                  [
                    <Button
                      type="primary"
                      onClick={() => {
                        setVisible(false);
                        setRecord({} as SuKien.Record);
                      }}
                    >
                      Đóng
                    </Button>,
                    <Button
                      onClick={() => {
                        setEdit(true);
                        setVisibleForm(true);
                        setVisible(false);
                      }}
                    >
                      Chỉnh sửa
                    </Button>,

                    <Popconfirm
                      title={[
                        <Popconfirm
                          title="Bạn có chắc muốn xóa sự kiện này không?"
                          onConfirm={() => deleteSuKienModel(record?._id, kieuXoa.xoaSingle)}
                        >
                          <Button type="primary">Xóa sự kiện hiện tại</Button>&nbsp;
                        </Popconfirm>,
                        <Popconfirm
                          title="Bạn có chắc muốn xóa sự kiện này không?"
                          onConfirm={() => deleteSuKienModel(record?._id, kieuXoa.xoaAll)}
                        >
                          <Button>Xóa tất cả</Button>&nbsp;
                        </Popconfirm>,
                        <Popconfirm
                          title="Bạn có chắc muốn xóa sự kiện này không?"
                          onConfirm={() => deleteSuKienModel(record?._id, kieuXoa.xoaFuture)}
                        >
                          <Button type="primary">Xóa sự kiện này trong tương lai</Button>
                        </Popconfirm>,
                      ]}
                      okText="Đóng"
                      icon={false}
                      showCancel={false}
                      okType="default"
                    >
                      <Button type="primary">Xóa sự kiện</Button>
                    </Popconfirm>,
                  ],
                ]
              : [
                  <Button
                    type="primary"
                    onClick={() => {
                      setVisible(false);
                      setRecord({} as SuKien.Record);
                    }}
                  >
                    Đóng
                  </Button>,
                  <Button
                    onClick={() => {
                      setEdit(true);
                      setVisibleForm(true);
                      setVisible(false);
                    }}
                  >
                    Chỉnh sửa
                  </Button>,

                  <Popconfirm
                    title="Bạn có chắc muốn xóa sự kiện này không?"
                    onConfirm={() => {
                      deleteSuKienModel(record?._id);
                    }}
                    style={{ marginLeft: '10px' }}
                  >
                    <Button type="primary">Xóa sự kiện </Button>
                  </Popconfirm>,
                ]
          }
        >
          <>
            <Typography.Paragraph>Tên sự kiện: {record?.tenSuKien}</Typography.Paragraph>
            <Typography.Paragraph>
              Loại sự kiện: <Tag color="green">{record?.loaiSuKien}</Tag>
            </Typography.Paragraph>
            <Typography.Paragraph>
              Thời gian bắt đầu: {moment(record?.thoiGianBatDau).format('HH:mm DD/MM/YYYY')}
            </Typography.Paragraph>
            <Typography.Paragraph>
              Thời gian Kết thúc: {moment(record?.thoiGianKetThuc).format('HH:mm DD/MM/YYYY')}
            </Typography.Paragraph>
            <Typography.Paragraph>Địa điểm: {record?.diaDiem ?? ''}</Typography.Paragraph>
            <Typography.Paragraph>
              Kiểu lặp sự kiện:{' '}
              <Tag color="green">
                {record?.kieuLapSuKien
                  ? record?.kieuLapSuKien === 'Ngay'
                    ? 'Ngày'
                    : record?.kieuLapSuKien === 'Tuan'
                    ? 'Tuần'
                    : record?.kieuLapSuKien === 'Thang'
                    ? 'Tháng'
                    : 'Năm'
                  : 'Không có'}
              </Tag>
            </Typography.Paragraph>

            {record && record?.roles?.length > 0 && (
              <Typography.Paragraph>
                Vai trò:{' '}
                {record?.roles?.map((item) => (
                  <p style={{ margin: '0' }}>
                    -
                    {item === 'can_bo_qlkh'
                      ? 'Cán bộ quản lý khoa học'
                      : item === 'ke_toan'
                      ? 'Kế toán'
                      : item === 'lanh_dao'
                      ? 'Lãnh đạo'
                      : item === 'nhan_vien'
                      ? 'Nhân viên'
                      : item === 'quan_tri'
                      ? 'Quản trị'
                      : 'Sinh viên'}
                  </p>
                ))}
              </Typography.Paragraph>
            )}

            {record && record?.dataLopTinChi?.length > 0 && (
              <Typography.Paragraph>
                Lớp tín chỉ:{' '}
                {record?.dataLopTinChi?.map((item) => (
                  <p style={{ margin: '0' }}>-{item?.ten_lop_tin_chi}</p>
                ))}
              </Typography.Paragraph>
            )}
            {record && record?.dataDonVi?.length > 0 && (
              <Typography.Paragraph>
                Đơn vị:{' '}
                {record?.dataDonVi?.map((item) => (
                  <p style={{ margin: '0' }}>-{item?.ten_don_vi}</p>
                ))}
              </Typography.Paragraph>
            )}
            {record && record?.dataKhoa?.length > 0 && (
              <Typography.Paragraph>
                Khoa:{' '}
                {record?.dataKhoa?.map((item) => (
                  <p style={{ margin: '0' }}>-{item?.display_name}</p>
                ))}
              </Typography.Paragraph>
            )}
            {record && record?.dataLopHanhChinh?.length > 0 && (
              <Typography.Paragraph>
                Lớp hành chính:{' '}
                {record?.dataLopHanhChinh?.map((item) => (
                  <p style={{ margin: '0' }}>-{item?.ten_lop_hanh_chinh}</p>
                ))}
              </Typography.Paragraph>
            )}
            {record && record?.dataNganh?.length > 0 && (
              <Typography.Paragraph>
                Lớp hành chính:{' '}
                {record?.dataNganh?.map((item) => (
                  <p style={{ margin: '0' }}>-{item?.ten_nganh}</p>
                ))}
              </Typography.Paragraph>
            )}

            {record && record?.dataUser?.length > 0 && (
              <Typography.Paragraph>
                Người dùng cụ thể:{' '}
                {record?.dataUser?.map((item) => (
                  <p style={{ margin: '0' }}>-{item?.name}</p>
                ))}
              </Typography.Paragraph>
            )}

            <Typography.Paragraph>Ghi chú: {record?.ghiChu ?? 'Không có'}</Typography.Paragraph>
          </>
        </Modal>
      </Card>
    </Card>
  );
};

export default index;
