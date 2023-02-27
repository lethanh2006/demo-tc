import { EPhaseDeTaiKHCN, ETrangThaiNghiemThu, ETrangThaiThucHien } from '@/utils/constants';
import { Card, Tabs } from 'antd';
import { useAccess, useModel } from 'umi';
import TableDeTai from '../TiepNhanDangKy/components/TableDeTai';

const NghiemThuDeTai = () => {
  const { trangThaiDeTaiQLKH, setTrangThaiDeTaiQLKH, getModel } = useModel('detaikhcn');
  const { record: recordDotDangKy } = useModel('dotdangkydetaikhoahoc');
  const { initialState } = useModel('@@initialState');
  const access = useAccess();
  const onChangeTab = (key: any) => {
    setTrangThaiDeTaiQLKH(key);
  };

  const initCondition = {
    dotDangKyId: recordDotDangKy?._id,
    trangThaiNghiemThu:
      trangThaiDeTaiQLKH === 'all'
        ? { $in: Object.values(ETrangThaiNghiemThu) }
        : trangThaiDeTaiQLKH,
    trangThaiThucHien: ETrangThaiThucHien.DUOC_TIEP_NHAN,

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
        {Object.values(ETrangThaiNghiemThu).map((item) => (
          <Tabs.TabPane tab={item} key={item} />
        ))}
      </Tabs>
      <TableDeTai
        initCondition={initCondition}
        phase={EPhaseDeTaiKHCN.NGHIEM_THU}
        getData={getData}
      />
    </Card>
  );
};

export default NghiemThuDeTai;
