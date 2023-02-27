import { EPhaseDeTaiKHCN, ETrangThaiDangKy, ETrangThaiXetDuyetDangKy } from '@/utils/constants';
import { Card, Tabs } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';
import TableDeTai from '../TiepNhanDangKy/components/TableDeTai';

const TiepNhanDangKy = () => {
  const { trangThaiDeTaiQLKH, setTrangThaiDeTaiQLKH, getModel } = useModel('detaikhcn');
  const { record: recordDotDangKy } = useModel('dotdangkydetaikhoahoc');
  const { getUserModel, condition } = useModel('user');

  useEffect(() => {
    getUserModel({
      pageParam: 1,
      limitParam: 50,
      vaiTroParam: 'nhan_vien',
      containsThinhGiang: false,
    });
  }, [condition]);

  const onChangeTab = (key: any) => {
    setTrangThaiDeTaiQLKH(key);
  };

  const initCondition = {
    dotDangKyId: recordDotDangKy?._id,
    trangThaiXetDuyetDangKy:
      trangThaiDeTaiQLKH === 'all'
        ? { $in: Object.values(ETrangThaiXetDuyetDangKy) }
        : trangThaiDeTaiQLKH,
    trangThaiDangKy: ETrangThaiDangKy.DUOC_TIEP_NHAN,
  };

  const getData = () => {
    getModel(initCondition, 'pageable');
  };

  return (
    <Card bodyStyle={{ paddingTop: 6 }} title="Danh sách đề tài">
      <Tabs activeKey={trangThaiDeTaiQLKH} onChange={onChangeTab}>
        <Tabs.TabPane tab="Tất cả" key={'all'} />
        {Object.values(ETrangThaiXetDuyetDangKy).map((item) => (
          <Tabs.TabPane tab={item} key={item} />
        ))}
      </Tabs>
      <TableDeTai
        initCondition={initCondition}
        phase={EPhaseDeTaiKHCN.XET_DUYET_DANG_KY}
        getData={getData}
      />
    </Card>
  );
};

export default TiepNhanDangKy;
