import ColumnChart from '@/components/Chart/ColumnChart';
import {EKieuDichVuThongKe} from '@/services/TaiChinh/constant';
import { getThongKeThuDichVu } from '@/services/TaiChinh/ThongKe';
import { type ThongKeTaiChinh } from '@/services/TaiChinh/ThongKe/typing';
import {Col, Empty, Row, Segmented, Spin} from 'antd';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';

const BaoCaoThuTheoDichVu = () => {
  const { filterParams, dichVu, setDichVu } = useModel('thongketaichinh');
  const [loading, setLoading] = useState(false);
  const [record, setRecord] = useState<ThongKeTaiChinh.IRecord>();
  const intl = useIntl();

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await getThongKeThuDichVu({ ...filterParams, dichVu });
      setRecord(res.data?.data);
      return res.data?.data;
    } catch (e) {
      return Promise.reject(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (filterParams) fetchData();
  }, [JSON.stringify(filterParams), dichVu]);

  const onChangeKieuHienThi = (dv: EKieuDichVuThongKe) => {
    setDichVu(dv);
  };

  return (
    <Row gutter={[8, 8]}>
      <Col span={24} md={12}>
        <h3 style={{ margin: 0 }}>{intl.formatMessage({ id: 'baocaothongke.baocaothu.theoDichVu' })}</h3>
      </Col>
      <Col span={24} md={12} style={{ textAlign: 'right' }}>
        <Segmented
          value={dichVu}
          onChange={(val) => onChangeKieuHienThi(val as EKieuDichVuThongKe)}
          options={Object.entries(EKieuDichVuThongKe).map(([val, item]) => ({
            key: val,
            value: item,
            label: item,
          }))}
        />
      </Col>

      <Col span={24}>
        <Spin spinning={loading}>
          {record?.duLieu.length ? (
            <ColumnChart
              height={500}
              yLabel={[record?.tenTrucY]}
              xAxis={record?.duLieu?.map((item) => item.ten)}
              yAxis={[record?.duLieu?.map((item) => item.giaTri)]}
            />
          ) : (
            <Empty description={intl.formatMessage({ id: 'baocaothongke.baocaothu.khongCoDuLieu' })} style={{ margin: '32px 0' }} />
          )}
        </Spin>
      </Col>
    </Row>
  );
};

export default BaoCaoThuTheoDichVu;
