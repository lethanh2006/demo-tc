import { Card, Modal } from 'antd';
import moment from 'moment';
import mm from 'moment-timezone';
import type { DateRange } from 'react-big-calendar';
import { Calendar, momentLocalizer, Views } from 'react-big-calendar';
import 'react-big-calendar/lib/css/react-big-calendar.css';

mm.tz.setDefault('Asia/Ho_Chi_Minh');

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
  noEventsInRange: 'Không có sự kiện nào trong khoảng thời gian này',
};

const Color = {
  'Lịch giảng dạy': '#008080B3',
  'Lịch học': '#008080B3',
  'Lịch thi': '#007EB9',
  'Cá nhân': '#6b8f24b3',
};

export default (props: { data: DangKyTinChi.LopTinChi[] }) => {
  const eventPropGetter = (event: { title: string; loaiSuKien?: string }) => ({
    // style: { backgroundColor: toHexa(event.title) },
    style: { backgroundColor: Color?.[event?.loaiSuKien ?? ''] },
  });
  const onSelectEvent = (record: DangKyTinChi.LopTinChi & DangKyTinChi.LichHoc) => {
    Modal.info({
      title: 'Chi tiết',
      width: '500px',
      maskClosable: true,
      okText: 'Đóng',
      content: (
        <div>
          <p>
            Học phần: <b>{record?.tenHocPhan || 'Chưa cập nhật'}</b>
          </p>
          <p>
            Mã học phần: <b>{record?.maHocPhan || 'Chưa cập nhật'}</b>
          </p>
          <p>
            Mã lớp: <b>{record?.maLop || 'Chưa cập nhật'}</b>
          </p>
          <p>
            Số tín chỉ: <b>{record?.soTinChi || 'Chưa cập nhật'}</b>
          </p>
          <p>
            Phòng học:{' '}
            <b>
              {record?.phongHoc && record?.phongHoc !== 'false' ? record.phongHoc : 'Chưa cập nhật'}
            </b>
          </p>
          <p>
            Thời gian bắt đầu:{' '}
            <b>
              {' '}
              {record?.ngayGioBatDau
                ? moment(record?.ngayGioBatDau).format('HH:mm DD/MM/YYYY')
                : 'Chưa cập nhật'}{' '}
              (Tiết {record?.tietBatDau})
            </b>
          </p>
          <p>
            Thời gian kết thúc:{' '}
            <b>
              {' '}
              {record?.ngayGioKetThuc
                ? moment(record?.ngayGioKetThuc).format('HH:mm DD/MM/YYYY')
                : 'Chưa cập nhật'}{' '}
              (Tiết {record?.tietKetThuc})
            </b>
          </p>
          <p>
            Giảng viên: <b>{record?.tenGiangVien || 'Chưa cập nhật'}</b>
          </p>
        </div>
      ),
    });
  };
  const eventCustom = ({ event }: any) => {
    const { title } = event;
    return <div style={{ width: '100%', fontSize: 13 }}>{`${title || 'Chưa cập nhật'}`} </div>;
  };
  const localizer = momentLocalizer(moment);

  const dataCalendar: { title: string; [x: string]: unknown }[] | undefined = [];
  props?.data?.map((lop) => {
    lop?.lichHoc?.map((lich) => {
      dataCalendar.push({
        ...lop,
        ...lich,
        title: lop?.tenHocPhan,
        start: moment(lich?.ngayGioBatDau).toDate(),
        end: moment(lich?.ngayGioKetThuc).toDate(),
      });
    });
  });

  return (
    <Card title="Thời khóa biểu" bordered>
      <Calendar
        formats={{
          dayHeaderFormat: 'dddd DD/MM/YYYY',
          dayRangeHeaderFormat: (range: DateRange) => {
            return `${moment(range.start).format('DD/MM/YYYY')} - ${moment(range.end).format(
              'DD/MM/YYYY',
            )}`;
          },
        }}
        localizer={localizer}
        events={dataCalendar}
        defaultView={Views.WEEK}
        scrollToTime={new Date(1970, 1, 1)}
        defaultDate={new Date()}
        messages={messages}
        views={['month', 'week', 'day']}
        style={{ height: 500 }}
        min={moment('0700', 'HHmm').toDate()}
        max={moment('2000', 'HHmm').toDate()}
        eventPropGetter={eventPropGetter}
        onSelectEvent={(record: any) => onSelectEvent(record)}
        components={{
          event: (event: any) => eventCustom(event),
        }}
        popup
      />
    </Card>
  );
};
