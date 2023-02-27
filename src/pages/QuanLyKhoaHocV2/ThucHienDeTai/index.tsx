import { EPhaseDeTaiKHCN, ETrangThaiThucHien, ETrangThaiXetDuyetDeCuong } from '@/utils/constants';
import { Card, Tabs } from 'antd';
import { useEffect } from 'react';
import { useAccess, useModel } from 'umi';
import TableDeTai from '../TiepNhanDangKy/components/TableDeTai';

const ThucHienDeTai = () => {
  const { getModel, trangThaiDeTaiQLKH, setTrangThaiDeTaiQLKH } = useModel('detaikhcn');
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
    trangThaiXetDuyetDeCuong: ETrangThaiXetDuyetDeCuong.DUYET,
    trangThaiThucHien:
      trangThaiDeTaiQLKH === 'all'
        ? { $in: Object.values(ETrangThaiThucHien) }
        : trangThaiDeTaiQLKH,

    idDonVi: access.canBoPhongQLKH
      ? undefined
      : initialState?.currentUser?.don_vi_id?.[0]?.toString(),
  };

  const getData = () => {
    getModel(initCondition, 'pageable');
  };

  return (
    <Card title="Danh sách đề tài" bodyStyle={{ paddingTop: 6 }}>
      <Tabs activeKey={trangThaiDeTaiQLKH} onChange={onChangeTab}>
        <Tabs.TabPane tab="Tất cả" key={'all'} />
        {Object.values(ETrangThaiThucHien).map((item) => (
          <Tabs.TabPane tab={item} key={item} />
        ))}
      </Tabs>

      <TableDeTai
        initCondition={initCondition}
        phase={EPhaseDeTaiKHCN.THUC_HIEN}
        getData={getData}
      />
    </Card>
  );
};

export default ThucHienDeTai;
