import { dataResCaThi } from '@/models/quanlycathi';
import { Card, Descriptions, Progress, Statistic, Table, Tag } from 'antd';
import moment from 'moment';
import React, { useEffect, useState } from 'react';

interface IProps {
  dataViewCaThi: dataResCaThi;
}
const { Countdown } = Statistic;
const ViewCaThi = (props: IProps) => {
  const [updateTrangThai, setUpdateTrangThai] = useState<string>('process');
  const [timeTotal, setTimeTotal] = useState<number>(0);
  const [timeCurrent, setTimeCurrent] = useState<number>(0);
  useEffect(() => {
    setTimeTotal(
      moment(props.dataViewCaThi.ngayGioThiKetThuc).diff(moment(props.dataViewCaThi.ngayGioThi)),
    );
    setTimeCurrent(moment(props.dataViewCaThi.ngayGioThiKetThuc).diff(moment()));
    const intervalTime = setInterval(() => {
      console.log(
        'diff',
        moment(props.dataViewCaThi.ngayGioThiKetThuc).diff(moment(props.dataViewCaThi.ngayGioThi)),
      );
      console.log('diff2', moment(props.dataViewCaThi.ngayGioThiKetThuc).diff(moment()));
      setTimeTotal(
        moment(props.dataViewCaThi.ngayGioThiKetThuc).diff(moment(props.dataViewCaThi.ngayGioThi)),
      );
      setTimeCurrent(moment(props.dataViewCaThi.ngayGioThiKetThuc).diff(moment()));
    }, 60 * 1000);
    return () => {
      clearInterval(intervalTime);
    };
  }, [props.dataViewCaThi, updateTrangThai]);
  const renderTrangThaiThi = (date?: any) => {
    if (moment(new Date(date)).diff(new Date()) > 0) {
      return <Tag color="#2db7f5">Chưa diễn ra</Tag>;
    } else {
      if (moment(new Date(props.dataViewCaThi.ngayGioThiKetThuc)).diff(new Date()) > 0) {
        return <Tag color="#87d068">Đang diễn ra</Tag>;
      } else {
        return <Tag color="default">Đã kết thúc</Tag>;
      }
    }
  };
  const columnsSvBefore = [
    {
      title: 'STT',
      dataIndex: 'key',
      align: 'center',
    },
    {
      title: 'Mã sinh viên',
      dataIndex: 'ma_dinh_danh',
      align: 'center',
    },
    {
      title: 'Tên',
      dataIndex: 'name',
      align: 'center',
      render: (text) => <span>{text}</span>,
    },
  ];
  const columnsGTBefore = [
    {
      title: 'STT',
      dataIndex: 'key',
      align: 'center',
    },
    {
      title: 'Mã giám thị',
      dataIndex: 'ma_dinh_danh',
      align: 'center',
    },
    {
      title: 'Tên',
      dataIndex: 'name',
      align: 'center',
      render: (text) => <span>{text}</span>,
    },
  ];
  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div key={updateTrangThai}>
          <b>Ca thi:</b> {props?.dataViewCaThi?.tenDe}
          {'  '}
          {renderTrangThaiThi(props.dataViewCaThi.ngayGioThi)}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', paddingRight: '24px' }}>
          <p style={{ marginBottom: 0, marginRight: '8px' }}>Thời gian còn lại:</p>
          {moment(new Date(props.dataViewCaThi.ngayGioThi)).diff(new Date()) > 0 ? (
            'Chưa diễn ra'
          ) : (
            <Countdown
              value={moment(props.dataViewCaThi.ngayGioThiKetThuc).unix() * 1000}
              onFinish={() => setUpdateTrangThai('finish')}
            />
          )}
        </div>
      </div>
      <Progress
        percent={(timeCurrent / timeTotal) * 100}
        status="active"
        strokeColor={{ from: '#FA3528FF', to: '#007EB9' }}
        showInfo={false}
      />
      <Descriptions title="Thông tin ca thi" bordered>
        <Descriptions.Item label="Tên ca thi">{props.dataViewCaThi.tenDe}</Descriptions.Item>
        <Descriptions.Item label="Phòng thi">{props.dataViewCaThi.phongThi}</Descriptions.Item>
        <Descriptions.Item label="Mã kì học">{props.dataViewCaThi.maKyHoc}</Descriptions.Item>
        <Descriptions.Item label="Mã môn học">{props.dataViewCaThi.maMonHoc}</Descriptions.Item>
        <Descriptions.Item label="Tên môn học">{props.dataViewCaThi.tenHocPhan}</Descriptions.Item>
      </Descriptions>
      <Card
        title={'Danh sách giám thị'}
        bordered={false}
        headStyle={{ paddingLeft: 0 }}
        bodyStyle={{ padding: '16px 0 16px 0' }}
      >
        <Table
          pagination={false}
          scroll={{ y: 500 }}
          columns={columnsGTBefore}
          dataSource={props.dataViewCaThi.listGiamThiCoiThi?.map((value, i) => {
            return { ...value, key: i + 1 };
          })}
        />
      </Card>
      <Card
        title={'Danh sách sinh viên'}
        bordered={false}
        headStyle={{ paddingLeft: 0 }}
        bodyStyle={{ padding: '16px 0 16px 0' }}
      >
        <Table
          pagination={false}
          scroll={{ y: 500 }}
          columns={columnsSvBefore}
          dataSource={props.dataViewCaThi.listSinhVienThi?.map((value, i) => {
            return { ...value, key: i + 1 };
          })}
        />
      </Card>
    </>
  );
};
export default ViewCaThi;
