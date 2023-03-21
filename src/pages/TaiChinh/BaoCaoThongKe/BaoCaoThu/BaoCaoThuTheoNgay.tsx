import ColumnChart from '@/components/Chart/Column';
import { EKieuHienThi, KieuHienThi } from '@/services/TaiChinh/constant';
import { Col, Empty, Radio, Row, Spin } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const BaoCaoThuTheoNgay = () => {
  const { loading, record, filterParams, setFilterParams, getThongKeThuModel } =
    useModel('thongketaichinh');

  useEffect(() => {
    if (filterParams) getThongKeThuModel(filterParams);
  }, [JSON.stringify(filterParams)]);

  const onChangeKieuHienThi = (kieuHienThi: EKieuHienThi) => {
    setFilterParams({ ...filterParams, kieuHienThi });
  };

  return (
    <Row gutter={[8, 8]}>
      <Col span={24} md={12}>
        <h3 style={{ margin: 0 }}>Thống kê số tiền đã thu theo thời gian</h3>
      </Col>
      <Col span={24} md={12} style={{ textAlign: 'right' }}>
        <Radio.Group
          value={filterParams.kieuHienThi}
          options={Object.entries(EKieuHienThi).map(([val, item]) => ({
            key: val,
            value: item,
            label: KieuHienThi[item],
            disabled:
              item === EKieuHienThi.NGAY &&
              (!filterParams?.nam || !filterParams.dot || !filterParams.thoiGianBatDau),
          }))}
          optionType="button"
          buttonStyle="solid"
          onChange={(val) => onChangeKieuHienThi(val.target.value)}
        />
      </Col>

      <Col span={24}>
        <Spin spinning={loading}>
          {record?.duLieu.length ? (
            <ColumnChart
              height={500}
              xLabel={record?.tenTrucX}
              yLabel={record?.tenTrucY}
              data={record?.duLieu?.map((item) => ({ x: item.ten, y: item.giaTri })) ?? []}
            />
          ) : (
            <Empty description="Không có dữ liệu thống kê" style={{ margin: '32px 0' }} />
          )}
        </Spin>
      </Col>
    </Row>
  );
};

export default BaoCaoThuTheoNgay;
