import { getThongKe } from '@/services/DoiSoatThanhToan';
import { Card, Col, Radio, Row } from 'antd';
import HighchartsReact from 'highcharts-react-official';
import Highcharts from 'highcharts/highmaps';
import { useEffect, useState } from 'react';
// import { dataDiaPhuong } from './dataDiaPhuong';
import * as topology from './gadm1.json';

const CardThongKeDiaPhuong = () => {
  const [dataDiaPhuongDaThu, setDataDiaPhuongDaThu] = useState<[string, number][]>();
  const [dataDiaPhuongPhaiThu, setDataDiaPhuongPhaiThu] = useState<[string, number][]>();
  const [showPhaiThu, setShowPhaiThu] = useState(false);
  // const [topology, setTopology] = useState();

  const fetchData = async () => {
    await getThongKe({ type: 'TINH' }).then((response) => {
      setDataDiaPhuongDaThu(
        response.data?.data
          ?.filter((item: DoiSoatThanhToan.IRecord) => item.soLuongDaNop > 0)
          ?.map((item: DoiSoatThanhToan.IRecord) => [item.code, item.soLuongDaNop]),
      );
      setDataDiaPhuongPhaiThu(
        response.data?.data.map((item: DoiSoatThanhToan.IRecord) => [
          item.code,
          item.soLuongPhaiNop,
        ]),
      );
    });
  };

  const options = {
    chart: {
      height: '700px',
      map: topology,
    },
    title: {
      style: { display: 'none' },
    },
    mapNavigation: {
      enabled: true,
      buttonOptions: {
        verticalAlign: 'bottom',
      },
    },
    colorAxis: {
      maxColor: '#a80800',
      minColor: '#ffa5a0',
    },
    series: [
      {
        data: showPhaiThu ? dataDiaPhuongPhaiThu : dataDiaPhuongDaThu,
        name: showPhaiThu ? 'Số tiền phải thu' : 'Số tiền đã thu',
        states: {
          hover: {
            color: '#ffef49',
          },
        },
        dataLabels: {
          enabled: true,
          format: '{point.name}',
        },
      },
    ],
  };

  useEffect(() => {
    fetchData();
    // axios
    //   .get('https://code.highcharts.com/mapdata/countries/vn/vn-all.topo.json')
    //   .then((response) => setTopology(response.data));
  }, []);

  return (
    <Card
      title="Thống kê theo địa phương"
      style={{ height: '100%', minHeight: '700px' }}
      bodyStyle={{ padding: '8px' }}
    >
      {topology && (
        <>
          <HighchartsReact highcharts={Highcharts} options={options} constructorType={'mapChart'} />
          <Row justify="center">
            <Col>
              <Radio.Group
                buttonStyle="solid"
                defaultValue={false}
                onChange={(e) => setShowPhaiThu(e.target.value)}
              >
                <Radio.Button value={false}>Số tiền đã thu</Radio.Button>
                <Radio.Button value={true}>Số tiền phải thu</Radio.Button>
              </Radio.Group>
            </Col>
          </Row>
        </>
      )}
    </Card>
  );
};

export default CardThongKeDiaPhuong;
