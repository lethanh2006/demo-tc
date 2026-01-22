import DonutChart from '@/components/Chart/DonutChart';
import {
  EMauTrangThaiThanhToan,
  ETrangThaiThanhToan,
  type EMaTrangThaiThanhToan,
} from '@/services/TaiChinh/constant';
import { getThongKeThuTrangThai } from '@/services/TaiChinh/ThongKe';
import { Col, Empty, Row, Spin } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';

type TThongKeTrangThai = {
  trangThai: EMaTrangThaiThanhToan;
  giaTri: number;
};

const BaoCaoThuTheoTrangThai = () => {
  const { loading, setLoading, filterParams } = useModel('thongketaichinh');
  const [record, setRecord] = useState<TThongKeTrangThai[]>([]);
  const intl = useIntl();

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await getThongKeThuTrangThai(filterParams);
      setRecord(res?.data?.data?.duLieu ?? []);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (filterParams) fetchData();
  }, [JSON.stringify(filterParams)]);

  return (
    <Row gutter={[8, 8]}>
      <Col span={24}>
        <h3 style={{ margin: 0 }}>{intl.formatMessage({ id: 'baocaothongke.baocaothu.theoTrangThai' })}</h3>
      </Col>

      <Col span={24}>
        <Spin spinning={loading}>
          {record?.length ? (
            <DonutChart
              xAxis={record.map((item) => ETrangThaiThanhToan?.[item.trangThai] ?? item.trangThai)}
              yAxis={[record.map((item) => item.giaTri ?? 0)]}
              yLabel={[intl.formatMessage({ id: 'baocaothongke.baocaothu.soTien' })]}
              colors={record?.map((item) => EMauTrangThaiThanhToan?.[item.trangThai] ?? '#007EB9')}
            />
          ) : (
            <Empty description={intl.formatMessage({ id: 'baocaothongke.baocaothu.khongCoDuLieu' })} style={{ margin: '32px 0' }} />
          )}
        </Spin>
      </Col>
    </Row>
  );
};

export default BaoCaoThuTheoTrangThai;
