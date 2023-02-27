import { EPhaseDeTaiKHCN, ETrangThaiDangKy } from '@/utils/constants';
import { Card, Tabs } from 'antd';
import { useEffect } from 'react';
import { useAccess, useModel } from 'umi';
import TableDeTai from './components/TableDeTai';

const TiepNhanDangKy = () => {
  const { trangThaiDeTaiQLKH, setTrangThaiDeTaiQLKH, getModel } = useModel('detaikhcn');
  const { record: recordDotDangKy } = useModel('dotdangkydetaikhoahoc');
  const { getUserModel, condition } = useModel('user');
  const { initialState } = useModel('@@initialState');
  const access = useAccess();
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
    trangThaiDangKy:
      trangThaiDeTaiQLKH === 'all' ? { $in: Object.values(ETrangThaiDangKy) } : trangThaiDeTaiQLKH,
    idDonVi: access.canBoPhongQLKH
      ? undefined
      : initialState?.currentUser?.don_vi_id?.[0]?.toString(),
  };

  const getData = () => {
    getModel(initCondition, 'pageable');
  };

  return (
    <Card bodyStyle={{ paddingTop: 6 }} title="Tiếp nhận đăng ký">
      <Tabs activeKey={trangThaiDeTaiQLKH} onChange={onChangeTab}>
        <Tabs.TabPane tab="Tất cả" key={'all'} />
        <Tabs.TabPane tab="Chưa tiếp nhận" key={ETrangThaiDangKy.CHUA_TIEP_NHAN} />
        <Tabs.TabPane tab="Yêu cầu chỉnh sửa" key={ETrangThaiDangKy.YEU_CAU_CHINH_SUA} />
        <Tabs.TabPane tab="Được tiếp nhận" key={ETrangThaiDangKy.DUOC_TIEP_NHAN} />
        <Tabs.TabPane tab="Không tiếp nhận" key={ETrangThaiDangKy.KHONG_DUOC_TIEP_NHAN} />
      </Tabs>
      <TableDeTai
        initCondition={initCondition}
        phase={EPhaseDeTaiKHCN.TIEP_NHAN_DANG_KY}
        getData={getData}
      />
    </Card>
  );
};

export default TiepNhanDangKy;
