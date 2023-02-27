import { Col, Row, Statistic, Tag } from 'antd';
import moment from 'moment';

const { Countdown } = Statistic;

const InfoDot = (props: {
  ngayBatDau: string;
  ngayKetThuc: string;
  trangThaiDuyet?: boolean;
  type: 'dangkynhucau' | 'dangkytinchi';
}) => {
  const now = Date.now();
  const diffTime = moment(new Date(props.ngayKetThuc ?? now)).diff(now);
  const deadline = now + diffTime ?? 0;

  let colorDot = 'orange';
  let textTrangThai = 'Đang diễn ra';
  if (moment(new Date()).isBefore(moment(props.ngayBatDau))) {
    textTrangThai = 'Chưa diễn ra';
    colorDot = '#28a745';
  } else if (moment(new Date()).isAfter(moment(props.ngayKetThuc))) {
    textTrangThai = 'Đã diễn ra';
    colorDot = 'blue';
  }

  return (
    <Row gutter={[8, 0]}>
      <Col xs={24} md={12} lg={12} xl={8}>
        Thời gian bắt đầu: {moment(props.ngayBatDau).format('HH:mm DD/MM/YYYY')}
      </Col>
      <Col xs={24} md={12} lg={12} xl={8}>
        Thời gian kết thúc: {moment(props.ngayKetThuc).format('HH:mm DD/MM/YYYY')}
      </Col>
      <Col xs={24} md={12} lg={12} xl={8}>
        <div style={{ display: 'flex' }}>
          Thời gian còn lại:
          <Countdown
            value={deadline}
            valueStyle={{ fontSize: 14, marginLeft: 4 }}
            format="D ngày H giờ m phút s giây"
          />
        </div>
      </Col>
      <Col xs={24} md={12} lg={12} xl={8}>
        Trạng thái đợt: <Tag color={colorDot}>{textTrangThai}</Tag>
      </Col>
      {props.type === 'dangkytinchi' && (
        <Col xs={24} md={12} lg={8} xl={8}>
          Trạng thái phê duyệt:{' '}
          <Tag color={props?.trangThaiDuyet === true ? '#28a745' : '#dc3545'}>
            {props?.trangThaiDuyet === true ? 'Đã phê duyệt' : 'Chưa phê duyệt'}
          </Tag>
        </Col>
      )}
    </Row>
  );
};

export default InfoDot;
