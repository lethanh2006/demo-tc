import { EPhaseDeTaiKHCN, ETrangThaiNopDeCuong, ETrangThaiXetDuyetDangKy } from '@/utils/constants';
import { Card, Tabs } from 'antd';
import { useAccess, useModel } from 'umi';
import TableDeTai from '../TiepNhanDangKy/components/TableDeTai';

const TiepNhanDeCuong = () => {
  const { trangThaiDeTaiQLKH, setTrangThaiDeTaiQLKH, getModel } = useModel('detaikhcn');
  const { record: recordDotDangKy } = useModel('dotdangkydetaikhoahoc');
  const { initialState } = useModel('@@initialState');
  const access = useAccess();
  const onChangeTab = (key: any) => {
    setTrangThaiDeTaiQLKH(key);
  };

  const initCondition = {
    dotDangKyId: recordDotDangKy?._id,
    trangThaiNopDeCuong:
      trangThaiDeTaiQLKH === 'all'
        ? { $in: Object.values(ETrangThaiNopDeCuong) }
        : trangThaiDeTaiQLKH,
    trangThaiXetDuyetDangKy: ETrangThaiXetDuyetDangKy.DUYET,

    idDonVi: access.canBoPhongQLKH
      ? undefined
      : initialState?.currentUser?.don_vi_id?.[0]?.toString(),
  };

  const getData = () => {
    getModel(initCondition, 'pageable');
  };

  return (
    <Card bodyStyle={{ paddingTop: 6 }} title="Danh sách đề tài">
      <Tabs activeKey={trangThaiDeTaiQLKH} onChange={onChangeTab}>
        <Tabs.TabPane tab="Tất cả" key={'all'} />
        {[
          ETrangThaiNopDeCuong.CHUA_TIEP_NHAN,
          ETrangThaiNopDeCuong.YEU_CAU_CHINH_SUA,
          ETrangThaiNopDeCuong.DUOC_TIEP_NHAN,
          ETrangThaiNopDeCuong.KHONG_TIEP_NHAN,
        ].map((item) => (
          <Tabs.TabPane tab={item} key={item} />
        ))}
      </Tabs>
      <TableDeTai
        initCondition={initCondition}
        phase={EPhaseDeTaiKHCN.NOP_DE_CUONG}
        getData={getData}
      />
    </Card>
  );
};

export default TiepNhanDeCuong;
