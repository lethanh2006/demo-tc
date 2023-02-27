import { Avatar, Card, Col, Divider, List, Modal, Row, Typography } from 'antd';
import { useEffect, useState } from 'react';
import moment from 'moment';
import logo from '@/assets/logo.png';
import { Calendar, momentLocalizer, Views } from 'react-big-calendar';
import withDragAndDrop from 'react-big-calendar/lib/addons/dragAndDrop';
import 'react-big-calendar/lib/addons/dragAndDrop/styles.css';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { useModel } from 'umi';
import { groupBy } from 'lodash';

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

const LichSinhNhat = () => {
  const [_, setView] = useState<string>('month');
  const localizer = momentLocalizer(moment);
  const { setWeek, setYear, year, danhSach, getModel, setRecord, record } =
    useModel('lichsinhnhat');
  console.log('🚀 ~ file: index.tsx:33 ~ LichSinhNhat ~ record', danhSach);

  const [showModalLichTuan, setShowModalLichTuan] = useState(false);

  const dataLichSinhNhat: any[] = danhSach?.map((event) => {
    return {
      ...event,
      start: moment(event?.ngaySinh).set('year', year).toDate(),
      end: moment(event?.ngaySinh).set('year', year).toDate(),
      loai: 'lichsinhnhat',
      title: <div>{`${event?.hoTen ?? ''}`}</div>,
      desc: event?.hoTen,
      allDay: true,
    };
  });

  const eventPropGetter = (event: any) => {
    return {
      style: {
        backgroundColor: 'rgb(3, 155, 229)',
      },
    };
  };

  const x = danhSach
    .filter((item) => {
      const today = parseInt(moment(new Date()).format('DD/MM/YYYY').split('/')[0]);
      const ngaySinh = parseInt(item.ngaySinh.split('-')[2]);
      return ngaySinh > today && ngaySinh <= today + 7;
    })
    .map((item) => {
      return {
        ngaySinhNhat: item.ngaySinh.split('-')[2],
        ...item,
      };
    });
  console.log('🚀 ~ file: index.tsx:66 ~ x ~ x', groupBy(x, 'ngaySinhNhat'));
  // result = Object.keys(obj).map((key) => [Number(key), obj[key]]);
  const listTheoNgay = Object.keys(groupBy(x, 'ngaySinhNhat')).map((key) => {
    return {
      ngay: Number(key),
      res: groupBy(x, 'ngaySinhNhat')[key],
    };
  });
  console.log('🚀 ~ file: index.tsx:78 ~ LichSinhNhat ~ listTheoNgay', listTheoNgay);

  useEffect(() => {
    const currentMonth = moment(new Date()).format('DD/MM/YYYY').split('/')[1];
    console.log(currentMonth);
    getModel(currentMonth);
  }, []);

  return (
    <>
      <Row gutter={[20, 20]}>
        <Col xs={24} sm={24} md={24} lg={12}>
          <Card
            bodyStyle={{ padding: 0 }}
            style={{ height: '100%' }}
            bordered={false}
            title={<div className="cardTitle">Lịch sinh nhật hôm nay</div>}
          >
            {/* <div style={{ marginLeft: 12, marginRight: 12, marginTop: 24 }}>
              <Card bordered={false}>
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
                  events={dataLichSinhNhat}
                  defaultView={Views.MONTH}
                  scrollToTime={new Date(1970, 1, 1, 6)}
                  defaultDate={new Date()}
                  //   onEventDrop={moveEvent}
                  //   onEventResize={moveEvent}
                  onSelectEvent={(event: any) => {
                    setShowModalLichTuan(true);
                    setRecord(event);
                  }}
                  //   onSelectSlot={handleSelect}
                  messages={messages}
                  views={['month']}
                  style={{ height: 594 }}
                  min={moment('0000', 'HHmm').toDate()}
                  max={moment('2359', 'HHmm').toDate()}
                  popup
                  eventPropGetter={eventPropGetter}
                  // dayLayoutAlgorithm="no-overlap"
                />

                <Modal
                  destroyOnClose
                  onCancel={() => setShowModalLichTuan(false)}
                  visible={showModalLichTuan}
                  title="Chi tiết"
                  onOk={() => setShowModalLichTuan(false)}
                >
                  <div>
                    <Typography.Paragraph>Họ tên: {record?.hoTen ?? ''}</Typography.Paragraph>
                    <Typography.Paragraph>
                      Mã định danh: {record?.maDinhDanh ?? ''}
                    </Typography.Paragraph>

                    <Typography.Paragraph>Ngày sinh: {record?.ngaySinh ?? ''}</Typography.Paragraph>
                    <Typography.Paragraph>
                      Chức vụ: {record?.chucVu ? record?.chucVu : ''}
                    </Typography.Paragraph>
                    <Typography.Paragraph>Đơn vị: {record?.donVi ?? ''}</Typography.Paragraph>
                  </div>
                </Modal>
              </Card>
            </div> */}
            <List
              itemLayout="horizontal"
              dataSource={danhSach.filter(
                (item) =>
                  item.ngaySinh.split('-')[2] ===
                  moment(new Date()).format('DD/MM/YYYY').split('/')[0],
              )}
              renderItem={(item) => (
                <List.Item style={{ margin: '0 12px' }}>
                  <List.Item.Meta
                    avatar={<Avatar src={logo} />}
                    title={`${item.hoTen} (${moment(item.ngaySinh).format('DD-MM-YYYY')})`}
                    description={
                      <div>
                        <p style={{ marginBottom: '0px' }}>
                          {item.maDinhDanh ? item.maDinhDanh : ''}
                        </p>
                        <p style={{ marginBottom: '0px' }}>{item.donVi ? item.donVi : ''}</p>
                      </div>
                    }
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
        <Col xs={24} sm={24} md={24} lg={12}>
          <Card
            bodyStyle={{ padding: 0, overflow: 'scroll', maxHeight: '710px' }}
            bordered={false}
            title={<div className="cardTitle">Lịch sinh nhật 7 ngày tới</div>}
          >
            {listTheoNgay.map((el) => (
              <>
                <Typography.Text
                  style={{ margin: '0 12px', fontSize: 16 }}
                >{`Ngày ${el.ngay}`}</Typography.Text>
                <Divider style={{ margin: 0 }} />
                <List
                  itemLayout="horizontal"
                  dataSource={el.res}
                  renderItem={(item) => (
                    <List.Item style={{ margin: '0 12px' }}>
                      <List.Item.Meta
                        avatar={<Avatar src={logo} />}
                        title={`${item.hoTen} (${moment(item.ngaySinh).format('DD-MM-YYYY')})`}
                        description={
                          <div>
                            <p style={{ marginBottom: '0px' }}>
                              {item.maDinhDanh ? item.maDinhDanh : ''}
                            </p>
                            <p style={{ marginBottom: '0px' }}>{item.donVi ? item.donVi : ''}</p>
                          </div>
                        }
                      />
                    </List.Item>
                  )}
                />
              </>
            ))}
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default LichSinhNhat;
