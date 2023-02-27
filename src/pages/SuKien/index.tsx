/* eslint-disable no-underscore-dangle */
import { restoreLichTuan } from '@/services/LichTuan/lichtuan';
import type { IColumn } from '@/utils/interfaces';
import { useCheckAccess } from '@/utils/utils';
import {
  CheckCircleOutlined,
  CheckOutlined,
  DeleteOutlined,
  EditOutlined,
  ExportOutlined,
  PlusOutlined,
  ReloadOutlined,
  StopOutlined,
} from '@ant-design/icons';
import {
  Button,
  Card,
  message,
  Modal,
  Popconfirm,
  Select,
  Table,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { Calendar, momentLocalizer, Views } from 'react-big-calendar';
import withDragAndDrop from 'react-big-calendar/lib/addons/dragAndDrop';
import 'react-big-calendar/lib/addons/dragAndDrop/styles.css';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { useModel } from 'umi';
import FormLichTuan from './FormLichTuan';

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

const tmp: any = Calendar;

const DnDCalendar = withDragAndDrop(tmp);

const colorLichTuan = {
  'Chờ duyệt': '#ff4d4f',
  'Đã duyệt': 'rgb(3, 155, 229)',
  'Không duyệt': '#cacaca',
};

const SuKien = (props: any) => {
  const {
    getModel,
    getBanChinhThucModel,
    danhSach,
    danhSachChinhThuc,
    setEdit,
    delModel,
    phatHanhLichTuanModel,
    updModel,
    setRecord,
    record,
    loading,
    exportLichTuanModel,
    previewPhatHanhLichTuanModel,
    danhSachPreview,
    visiblePreview,
    setVisiblePreview,
    week,
    setWeek,
    year,
    setYear,
  } = useModel('lichtuan');

  const { initialState } = useModel('@@initialState');

  const isCreate = useCheckAccess('lich-tuan:create');
  const isUpdate = useCheckAccess('lich-tuan:update');
  const isDelete = useCheckAccess('lich-tuan:delete');
  const isAccept = useCheckAccess('lich-tuan:duyet');

  const [view, setView] = useState<string>('week');
  const [thongBao, setThongBao] = useState<'Toàn nhân viên' | 'Thành phần tham gia'>(
    'Toàn nhân viên',
  );

  const [loadingRestore, setLoadingRestore] = useState(false);

  useEffect(() => {
    if (props.loaiLichTuan === 'nhap') {
      getModel();
    } else if (props.loaiLichTuan === 'chinhthuc') {
      getBanChinhThucModel();
    }
  }, []);

  const localizer = momentLocalizer(moment);

  const [visibleModal, setVisibleModal] = useState(false);
  const [showModalLichTuan, setShowModalLichTuan] = useState(false);

  const onCancelModel = () => {
    setVisibleModal(false);
  };

  let lichTuanFinal: any[] = [];
  if (props.loaiLichTuan === 'nhap') {
    lichTuanFinal = danhSach.filter((item) => !item?.daXoa);
  } else if (props.loaiLichTuan === 'chinhthuc') {
    lichTuanFinal = danhSachChinhThuc?.map((item) => ({ ...item, chuaPhatHanh: false }));
  }
  const dataLichTuan = lichTuanFinal?.map((event) => {
    return {
      ...event,
      start: moment(event?.thoiGianBatDau).toDate(),
      end: moment(event?.thoiGianKetThuc).toDate(),
      loai: 'lichtuan',
      title: (
        <div>
          {event?.chuaPhatHanh === false && <CheckCircleOutlined style={{ marginRight: 4 }} />}
          {`Lịch tuần: ${event?.noiDungCongViec ?? ''}`}
        </div>
      ),
      // title: event?.noiDungCongViec,
      desc: event?.diaDiem,
    };
  });

  // fill lịch tuần bằng với tuần hiện tại, giống nhau thì push vào mảng mới để check
  const recordLichTuan: LichTuan.Record[] = [];
  if (danhSach) {
    danhSach?.map((item) => {
      if (item.tuan == week && item.trangThai == 'Đã duyệt') {
        recordLichTuan.push(item);
      }
    });
  }

  const eventPropGetter = (event: any) => {
    return {
      style: {
        backgroundColor: !event.chuaPhatHanh ? '#54B435' : colorLichTuan?.[event?.trangThai],
        border: `1px solid ${colorLichTuan?.[event?.trangThai]}`,
      },
    };
  };

  const themMoiSuKien = (event?: any) => {
    // const weekStartNumber = moment(event?.start, 'DD-MM-YYYY').week();
    const weekCurrentNumber = moment().week();
    if (weekCurrentNumber > week) {
      message.info('Không được tạo lịch trong tuần đã qua!');
    } else {
      setRecord({
        thoiGianBatDau: event?.start?.toISOString(),
        thoiGianKetThuc: event?.end?.toISOString(),
      } as LichTuan.Record);
      setVisibleModal(true);
      setEdit(false);
    }
  };

  const chinhSuaLichTuan = () => {
    setEdit(true);
    setVisibleModal(true);
  };

  const xoaLichTuan = () => {
    delModel(record?._id);
    setShowModalLichTuan(false);
    getBanChinhThucModel();
    getModel();
  };

  const exportLichTuan = () => {
    exportLichTuanModel(week, year);
  };

  const handleDuyet = (trangThai: string) => {
    updModel(record?._id ?? '', {
      trangThai,
      _id: record?._id,
    } as LichTuan.Record);
    setShowModalLichTuan(false);
  };

  const phatHanhLichTuan = () => {
    phatHanhLichTuanModel(week, year, thongBao);
  };

  const handleSelect = (event: any) => {
    if (props.loaiLichTuan === 'chinhthuc') return;
    themMoiSuKien(event);
  };

  const moveEvent = (event: any) => {
    if (
      event?.event?.trangThai !== 'Chờ duyệt' &&
      initialState?.currentUser?.vai_tro === 'nhan_vien'
    )
      return;
    const ngayBatDau = event.start.toISOString();
    const ngayKetThuc = event.end.toISOString();
    if (props.loaiLichTuan === 'chinhthuc') return;
    updModel(event?.event?._id, {
      _id: event.event?._id,
      noiDungCongViec: event.event?.noiDungCongViec,
      thoiGianBatDau: ngayBatDau,
      thoiGianKetThuc: ngayKetThuc,
      diaDiem: event.event?.diaDiem,
      chuTri: event.event?.chuTri,
      thanhPhanThamDu: event.event?.thanhPhanThamDu,
      donViChuanBi: event.event?.donViChuanBi,
      donViPhoiHop: event.event?.donViPhoiHop,
      ghiChu: event.event?.ghiChu,
    } as LichTuan.Record);
  };

  const columns: IColumn<LichTuan.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Chủ trì',
      dataIndex: 'chuTri',
      align: 'center',
      width: '200',
      render: (val: any) => (
        <>
          {val?.map((item: LichTuan.User) => {
            return <p>{item.ten}</p>;
          })}
        </>
      ),
    },
    {
      title: 'Thành phần tham dự',
      dataIndex: 'thanhPhanThamDu',
      align: 'center',
      render: (val: any) => (
        <>
          {val?.map((item: LichTuan.User) => {
            return <p>{item.ten}</p>;
          })}
        </>
      ),
    },
    {
      title: 'Thời gian bắt đầu',
      dataIndex: 'thoiGianBatDau',
      align: 'center',
      render: (val: string) => <>{moment(val).format('HH:mm DD/MM/yyyy')}</>,
    },
    {
      title: 'Thời gian kết thúc',
      dataIndex: 'thoiGianKetThuc',
      align: 'center',
      render: (val: string) => <>{moment(val).format('HH:mm DD/MM/yyyy')}</>,
    },
    {
      title: 'Địa điểm',
      dataIndex: 'diaDiem',
      align: 'center',
    },
    {
      title: 'Ghi chú',
      dataIndex: 'ghiChu',
      align: 'center',
      render: (val: string) => <p>{val ? val : ''}</p>,
    },
  ];

  return (
    <div style={{ marginLeft: 12, marginRight: 12, marginTop: 24 }}>
      <Card
        bordered={false}
        title={
          props.loaiLichTuan === 'chinhthuc' ? (
            <Button
              type="primary"
              disabled={view !== 'week'}
              onClick={exportLichTuan}
              loading={loading}
              style={{ float: 'left' }}
              icon={<ExportOutlined />}
            >
              Xuất lịch tuần
            </Button>
          ) : (
            <div>
              <Button
                disabled={!isCreate}
                style={{
                  float: 'left',
                  // fontWeight: 'bold',
                }}
                type="primary"
                onClick={() => themMoiSuKien()}
                icon={<PlusOutlined />}
              >
                Thêm mới cuộc họp
              </Button>

              <Button
                style={{ float: 'left', fontWeight: '600', marginLeft: 8 }}
                type="default"
                icon={<ExportOutlined />}
                disabled={
                  recordLichTuan?.length === 0
                    ? false
                    : recordLichTuan?.find(
                        (item) => item.chuaPhatHanh === true || item?.daXoa,
                        // ||
                        // recordLichTuan?.map((item) => item?.daXoa === true),
                      )
                    ? false
                    : true
                }
                onClick={() => {
                  previewPhatHanhLichTuanModel(week, year);
                  setVisiblePreview(true);
                }}
              >
                Phát hành lịch tuần
              </Button>
            </div>
          )
        }
      >
        <DnDCalendar
          onView={(viewType) => {
            setView(viewType);
          }}
          onNavigate={(newDate) => {
            const weekCurrent: number = moment(newDate).week();
            const yearCurrent: number = moment(newDate).year();
            setWeek(weekCurrent);
            setYear(yearCurrent);
          }}
          localizer={localizer}
          selectable
          events={dataLichTuan}
          defaultView={Views.WEEK}
          scrollToTime={new Date(1970, 1, 1, 6)}
          defaultDate={new Date()}
          onEventDrop={moveEvent}
          onEventResize={moveEvent}
          onSelectEvent={(event: any) => {
            setShowModalLichTuan(true);
            setRecord(event);
          }}
          onSelectSlot={handleSelect}
          messages={messages}
          views={['month', 'week']}
          style={{ height: 594 }}
          min={moment('0000', 'HHmm').toDate()}
          max={moment('2359', 'HHmm').toDate()}
          popup
          eventPropGetter={eventPropGetter}
          // dayLayoutAlgorithm="no-overlap"
        />
      </Card>

      <Modal
        maskClosable={false}
        bodyStyle={{ padding: 0 }}
        visible={visibleModal}
        footer={null}
        onCancel={() => onCancelModel()}
        destroyOnClose
        width={600}
      >
        <FormLichTuan onCancel={onCancelModel} />
      </Modal>

      <Modal
        footer={
          props.loaiLichTuan === 'chinhthuc' ? (
            false
          ) : (
            <>
              {isAccept && (
                <>
                  {['Chờ duyệt', 'Không duyệt'].includes(record?.trangThai ?? '') && (
                    <Button
                      onClick={() => {
                        handleDuyet('Đã duyệt');
                      }}
                      style={{
                        backgroundColor: '#1890ff',
                        border: '1px solid #1890ff',
                        color: '#fff',
                      }}
                      icon={<CheckOutlined />}
                    >
                      Duyệt
                    </Button>
                  )}
                  {['Đã duyệt', 'Chờ duyệt'].includes(record?.trangThai ?? '') && (
                    <Button
                      onClick={() => {
                        handleDuyet('Không duyệt');
                      }}
                      type="primary"
                      icon={<StopOutlined />}
                    >
                      Không duyệt
                    </Button>
                  )}
                </>
              )}
              {isUpdate && (
                <Button
                  disabled={
                    !(
                      isAccept ||
                      initialState?.currentUser?.ma_dinh_danh === record?.info?.nguoiTao?.code
                    )
                  }
                  icon={<EditOutlined />}
                  onClick={() => chinhSuaLichTuan()}
                >
                  Sửa
                </Button>
              )}

              {isDelete && (
                <Popconfirm
                  disabled={
                    !(
                      isAccept ||
                      initialState?.currentUser?.ma_dinh_danh === record?.info?.nguoiTao?.code
                    )
                  }
                  title="Bạn có chắc chắn muốn xóa?"
                  onConfirm={() => xoaLichTuan()}
                >
                  <Button
                    disabled={
                      !(
                        isAccept ||
                        initialState?.currentUser?.ma_dinh_danh === record?.info?.nguoiTao?.code
                      )
                    }
                    danger
                    icon={<DeleteOutlined />}
                    type="primary"
                  >
                    Xóa
                  </Button>
                </Popconfirm>
              )}
            </>
          )
        }
        destroyOnClose
        onCancel={() => setShowModalLichTuan(false)}
        visible={showModalLichTuan}
        title="Lịch tuần Học viện"
      >
        <div>
          <Typography.Paragraph>
            Người tạo:{' '}
            {[
              record?.info?.nguoiTao?.fullname,
              record?.info?.nguoiTao?.code,
              record?.info?.nguoiTao?.donVi?.ten,
            ]
              ?.filter((item) => item !== undefined && item !== '')
              ?.join(' - ')}
          </Typography.Paragraph>
          <Typography.Paragraph>
            Thời gian bắt đầu: {moment(record?.thoiGianBatDau).format('HH:mm DD/MM/YYYY')}
          </Typography.Paragraph>
          <Typography.Paragraph>
            Thời gian Kết thúc: {moment(record?.thoiGianKetThuc).format('HH:mm DD/MM/YYYY')}
          </Typography.Paragraph>
          <Typography.Paragraph>
            Trạng thái phát hành:{' '}
            {record?.chuaPhatHanh ? (
              <Tag color="red">Chưa phát hành</Tag>
            ) : (
              <Tag color="green">Đã phát hành</Tag>
            )}
          </Typography.Paragraph>
          <Typography.Paragraph>Địa điểm: {record?.diaDiem ?? ''}</Typography.Paragraph>

          <Typography.Paragraph>
            Nội dung công việc: {record?.noiDungCongViec ?? ''}
          </Typography.Paragraph>
          <Typography.Paragraph>
            Chủ trì:{' '}
            {record?.chuTri?.map((item) => {
              return <p style={{ margin: '0' }}>-{item?.ten}</p>;
            })}
          </Typography.Paragraph>
          <Typography.Paragraph>
            Thành phần tham dự:{' '}
            {record?.thanhPhanThamDu?.map((item) => {
              return <p style={{ margin: '0' }}>-{item?.ten}</p>;
            })}
          </Typography.Paragraph>
          <Typography.Paragraph>
            Đơn vị chuẩn bị: {record?.donViChuanBi ?? 'Không có'}
          </Typography.Paragraph>
          <Typography.Paragraph>
            Đơn vị phối hợp: {record?.donViPhoiHop ?? 'Không có'}
          </Typography.Paragraph>
          <Typography.Paragraph>Ghi chú: {record?.ghiChu ?? 'Không có'}</Typography.Paragraph>
        </div>
      </Modal>

      <Modal
        destroyOnClose
        onCancel={() => setVisiblePreview(false)}
        visible={visiblePreview}
        title="Xem trước lịch tuần"
        width={1100}
        footer={[
          <Button onClick={() => setVisiblePreview(false)}>Đóng</Button>,
          <Popconfirm
            onConfirm={() => {
              phatHanhLichTuan();
              setVisiblePreview(false);
            }}
            title="Bạn có chắc chắn muốn phát hành lịch tuần?"
          >
            <Button type="primary">Phát hành lịch tuần</Button>
          </Popconfirm>,
        ]}
      >
        {danhSachPreview?.lichMoiPhatHanh?.length > 0 && (
          <>
            <h3>Lịch mới thêm:</h3>
            <Table
              loading={loadingRestore}
              dataSource={danhSachPreview?.lichMoiPhatHanh?.map((values, i) => {
                return { ...values, index: i + 1 };
              })}
              columns={columns}
              pagination={false}
            />
          </>
        )}
        {danhSachPreview?.lichSuaLai?.length > 0 && (
          <>
            <h3 style={{ marginTop: '10px' }}>Lịch sửa lại:</h3>
            <Table
              loading={loadingRestore}
              dataSource={danhSachPreview?.lichSuaLai?.map((values, i) => {
                return { ...values, index: i + 1 };
              })}
              columns={columns}
              pagination={false}
            />
          </>
        )}
        {danhSachPreview?.lichBiXoa?.length > 0 && (
          <>
            <h3 style={{ marginTop: '10px' }}>Lịch bị xóa:</h3>
            <Table
              loading={loadingRestore}
              dataSource={danhSachPreview?.lichBiXoa?.map((values, i) => {
                return { ...values, index: i + 1 };
              })}
              columns={[
                ...columns,
                {
                  title: 'Thao tác',
                  align: 'center',
                  // width: 100,
                  fixed: 'right',
                  render: (_: any) => (
                    <Tooltip title="Khôi phục">
                      <Button
                        onClick={async () => {
                          setLoadingRestore(true);
                          await restoreLichTuan(_._id);
                          previewPhatHanhLichTuanModel(week, year);
                          getBanChinhThucModel();
                          getModel();
                          setLoadingRestore(false);
                        }}
                        type="primary"
                        shape="circle"
                      >
                        <ReloadOutlined />
                      </Button>
                    </Tooltip>
                  ),
                },
              ]}
              pagination={false}
            />
          </>
        )}
        <h3 style={{ marginTop: '40px', display: 'inline' }}>Đối tượng nhận thông báo</h3>
        <Select
          placeholder="Lựa chọn đối tượng nhận thông báo"
          defaultValue="Toàn nhân viên"
          onChange={(value) => setThongBao(value)}
          style={{ width: '250px', marginBottom: '10px', marginTop: '20px', marginLeft: '12px' }}
        >
          <Select.Option value="Toàn nhân viên">Toàn nhân viên</Select.Option>
          <Select.Option value="Thành phần tham gia">Các thành phần tham gia</Select.Option>
        </Select>
      </Modal>
    </div>
  );
};

export default SuKien;
