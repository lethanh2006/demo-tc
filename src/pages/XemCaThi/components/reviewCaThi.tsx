import { Tabs, Statistic, Tag, Progress } from 'antd';
import { dataResCaThi, DataStatusCaThi } from '@/models/quanlycathi';
import { useModel } from 'umi';
import React, { useEffect, useState } from 'react';
import ViewAllLog from './viewAllLog';
import ListSinhVien from './listSinhVien';
import moment from 'moment';

interface Iprops {
  dataViewCaThi: dataResCaThi;
}
const { Countdown } = Statistic;
const ReviewCaThi = (props: Iprops) => {
  const { dataListStatusCaThi, getListStatusCaThi } = useModel('quanlycathi');
  const [debouneLoading, setDebouneLoading] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [valueSortStudent, setValueSortStudent] = useState<DataStatusCaThi[]>();
  const [updateTrangThai, setUpdateTrangThai] = useState<string>('process');
  const [timeTotal, setTimeTotal] = useState<number>(0);
  const [timeCurrent, setTimeCurrent] = useState<number>(0);
  useEffect(() => {
    if (props.dataViewCaThi) {
      getListStatusCaThi(props.dataViewCaThi.id);
    }
    const interval = setInterval(() => {
      if (props.dataViewCaThi) {
        getListStatusCaThi(props.dataViewCaThi.id);
      }
    }, 3 * 60 * 1000);
    return () => {
      clearInterval(interval);
    };
  }, []);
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
  const handleSortStatusStudent = (value: 'ALL' | 'chuaVaoThi' | 'daVaoThi' | 'daNopBai') => {
    const arr = [...dataListStatusCaThi];
    if (value) {
      switch (value) {
        case 'daVaoThi':
          setValueSortStudent(
            arr.filter((item) => {
              return item.vaoThi && !item.daNopBai;
            }),
          );
          break;
        case 'chuaVaoThi':
          setValueSortStudent(
            arr.filter((item) => {
              return !item.vaoThi;
            }),
          );
          break;
        case 'daNopBai':
          setValueSortStudent(
            arr.filter((item) => {
              return item.daNopBai;
            }),
          );
          break;
        case 'ALL':
          setValueSortStudent([...dataListStatusCaThi]);
          break;
      }
    } else {
      setValueSortStudent([...dataListStatusCaThi]);
    }
  };
  const onChangeTabs = (val: string) => {};
  const handleReload = () => {
    if (!debouneLoading) {
      setDebouneLoading(true);
      setLoading(true);
      if (props.dataViewCaThi) {
        getListStatusCaThi(props.dataViewCaThi.id).then(() => {
          setLoading(false);
        });
      }
    }
    setTimeout(() => {
      setDebouneLoading(false);
      setLoading(false);
    }, 2000);
  };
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

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div key={updateTrangThai}>
          <b>Ca thi:</b> {props?.dataViewCaThi?.tenDe}
          {'  '}
          {renderTrangThaiThi(props.dataViewCaThi.ngayGioThi)}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', paddingRight: '24px' }}>
          <p style={{ marginBottom: 0, marginRight: '8px' }}>Thời gian còn lại:</p>
          <Countdown
            value={moment(props.dataViewCaThi.ngayGioThiKetThuc).unix() * 1000}
            onFinish={() => setUpdateTrangThai('finish')}
          />
        </div>
      </div>
      <Progress
        percent={(timeCurrent / timeTotal) * 100}
        status="active"
        strokeColor={{ from: '#FA3528FF', to: '#007EB9' }}
        showInfo={false}
      />
      <Tabs defaultActiveKey="overview" onChange={onChangeTabs}>
        <Tabs.TabPane tab="Danh sách sinh viên" key="overview">
          <ListSinhVien
            idCaThi={props.dataViewCaThi.id}
            dataSinhVien={valueSortStudent ? valueSortStudent : dataListStatusCaThi}
            onReload={handleReload}
            loading={loading}
            handleSortStatus={handleSortStatusStudent}
          />
        </Tabs.TabPane>
        <Tabs.TabPane tab="Danh sách logs ca thi" key="khoiKienThuc">
          <ViewAllLog idCaThi={props.dataViewCaThi.id} />
        </Tabs.TabPane>
      </Tabs>
    </div>
  );
};
export default ReviewCaThi;
