// import type { IStackedBarData } from '@/components/Chart/StackedBar';
// import StackedBarChart from '@/components/Chart/StackedBar';
import { getThongKe } from '@/services/DoiSoatThanhToan';
import { Card, Col, Row } from 'antd';
import { useEffect, useState } from 'react';

const CardThongKeTruong = () => {
  // const [data, setData] = useState<IStackedBarData[]>();

  // const fetchData = async () => {
  //   await getThongKe({ type: 'TRUONG_DH' }).then((response) => {
  //     const newData: IStackedBarData[] = [];
  //     response.data?.data?.forEach((item: DoiSoatThanhToan.IRecord) => {
  //       newData?.push({
  //         name: item.code,
  //         value: item.soLuongPhaiNop - item.soLuongDaNop,
  //         type: 'Chưa thu',
  //       });
  //       newData?.push({
  //         name: item.code,
  //         value: item.soLuongDaNop,
  //         type: 'Đã thu',
  //       });
  //     });
  //     setData(newData);
  //   });
  // };

  useEffect(() => {
    // fetchData();
  }, []);

  return (
    <Card
      title="Thống kê theo trường"
      style={{ height: '100%' }}
      bodyStyle={{ padding: '0 6px 0 0' }}
    >
      <Row gutter={[12, 12]}>
        <Col span={24} style={{ maxHeight: 400, overflow: 'scroll' }}>
          {/* {data && data.length > 0 && (
            <StackedBarChart
              xLabel="Số tiền"
              yLabel="Trường"
              data={data}
              height={data.length * 25}
            />
          )} */}
        </Col>
      </Row>
    </Card>
  );
};

export default CardThongKeTruong;
