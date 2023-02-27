import { EPhaseDeTaiKHCN } from '@/utils/constants';
import { Card, Tabs } from 'antd';
import { useModel } from 'umi';
import ThongTinChung from './ThongTinChung';
import ThongTinNopDeCuong from './ThongTinNopDeCuong';
import ThongTinSauNghiemThu from './ThongTinSauNghiemThu';
import ThongTinThucHienDeTai from './ThongTinThucHienDeTai';
import ThongTinXetDuyetDeCuong from './ThongTinXetDuyetDeCuong';
import ThongTinXetDuyetDeTai from './ThongTinXetDuyetDeTai';
import ThongTinXetDuyetNghiemThu from './ThongTinXetDuyetNghiemThu';

const ViewThongTinDangKy = (props: {
  hideCard?: boolean;
  hideThongTinXetDuyetDeTai?: boolean;
  hideThongTinXetDuyetDeCuong?: boolean;
  hideThongTinXetDuyetNghiemThu?: boolean;
  hideThongTinThucHienDeTai?: boolean;
  hideThongTinSauNghiemThu?: boolean;
  phase: EPhaseDeTaiKHCN;
}) => {
  const { record } = useModel('detaikhcn');

  const mainContent = (
    <Tabs
      destroyInactiveTabPane
      defaultActiveKey={
        props.phase === EPhaseDeTaiKHCN.DANG_KY ? record?.phaseDeTaiKhcn : props.phase
      }
    >
      <Tabs.TabPane tab={EPhaseDeTaiKHCN.DANG_KY} key={EPhaseDeTaiKHCN.DANG_KY}>
        <ThongTinChung
          fieldNameTrangThai="trangThaiDangKy"
          fieldNameObj="dangKyKhcn"
          fieldNameKhoa="lock"
          record={record}
        />
      </Tabs.TabPane>
      {!props.hideThongTinXetDuyetDeTai && record && (
        <Tabs.TabPane
          tab={EPhaseDeTaiKHCN.XET_DUYET_DANG_KY}
          key={EPhaseDeTaiKHCN.XET_DUYET_DANG_KY}
        >
          <ThongTinXetDuyetDeTai record={record} />
        </Tabs.TabPane>
      )}
      {!props.hideThongTinXetDuyetDeCuong && record && (
        <>
          <Tabs.TabPane tab={EPhaseDeTaiKHCN.NOP_DE_CUONG} key={EPhaseDeTaiKHCN.NOP_DE_CUONG}>
            <ThongTinNopDeCuong record={record} />
          </Tabs.TabPane>
          <Tabs.TabPane
            tab={EPhaseDeTaiKHCN.XET_DUYET_DE_CUONG}
            key={EPhaseDeTaiKHCN.XET_DUYET_DE_CUONG}
          >
            <ThongTinXetDuyetDeCuong record={record} />
          </Tabs.TabPane>
        </>
      )}
      {!props.hideThongTinThucHienDeTai && record && (
        <Tabs.TabPane tab={EPhaseDeTaiKHCN.THUC_HIEN} key={EPhaseDeTaiKHCN.THUC_HIEN}>
          <ThongTinThucHienDeTai record={record} />
        </Tabs.TabPane>
      )}
      {!props.hideThongTinXetDuyetNghiemThu && record && (
        <Tabs.TabPane tab={EPhaseDeTaiKHCN.NGHIEM_THU} key={EPhaseDeTaiKHCN.NGHIEM_THU}>
          <ThongTinXetDuyetNghiemThu record={record} />
        </Tabs.TabPane>
      )}
      {!props.hideThongTinSauNghiemThu && record && (
        <Tabs.TabPane tab={EPhaseDeTaiKHCN.SAU_NGHIEM_THU} key={EPhaseDeTaiKHCN.SAU_NGHIEM_THU}>
          <ThongTinSauNghiemThu record={record} />
        </Tabs.TabPane>
      )}
    </Tabs>
  );
  return (
    <>
      {props.hideCard ? (
        mainContent
      ) : (
        <Card bodyStyle={{ paddingTop: 4 }} bordered>
          {mainContent}
        </Card>
      )}
    </>
  );
};

export default ViewThongTinDangKy;
