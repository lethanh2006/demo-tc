import ColumnChart from '@/components/Chart/Column';
import { exportBaoCaoThanhToan, getThongKeTheoNgay } from '@/services/DoiSoatThanhToan';
import { FileExcelOutlined, FilterOutlined } from '@ant-design/icons';
import { Button, Card, Col, DatePicker, Row } from 'antd';
import fileDownload from 'js-file-download';
import moment from 'moment';
import { useEffect, useState } from 'react';
const { RangePicker } = DatePicker;
const dateFormat = 'DD/MM/YYYY';
// const dateTimeFormat = 'HH:mm DD/MM/YYYY';

const CardThongKeNgay = () => {
  const [data, setData] = useState<{ x: string; y: number }[]>();
  const [dates, setDates] = useState<any>([
    moment().add(-2, 'days').startOf('day'),
    moment().startOf('day'),
  ]);
  // const [modalBaoCaoVisible, setModalBaoCaoVisible] = useState(false);
  // const [formBaoCao] = Form.useForm();
  const [exporting, setExporting] = useState(false);

  const fetchData = async () => {
    if (dates) {
      await getThongKeTheoNgay({ start: dates[0], end: dates[1] }).then((response) => {
        const newData = [];
        for (let m = dates[0].clone(); m.diff(dates[1], 'days') <= 0; m.add(1, 'days')) {
          newData.push({
            x: m.format('D/M'),
            y:
              response.data?.data?.filter(
                (item: { _id: string; sum: string }) => item._id === m.format('DDMMYY'),
              )?.[0]?.sum ?? 0,
          });
        }
        setData(newData);
      });
    }
  };

  const onExport = async () => {
    if (exporting) return;
    setExporting(true);

    await exportBaoCaoThanhToan({ start: dates[0], end: dates[1] })
      .then((response) => fileDownload(response.data, 'Bao cao thanh toan.xlsx'))
      .finally(() => {
        setExporting(false);
        // setModalBaoCaoVisible(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <Card title="Thống kê theo ngày" style={{ height: '100%' }} bodyStyle={{ padding: '16px' }}>
        <Row gutter={[12, 12]}>
          <Col span={24} md={12}>
            <RangePicker
              format={dateFormat}
              onChange={(values) => setDates(values)}
              style={{ width: '100%' }}
              defaultValue={[moment().add(-2, 'days').startOf('day'), moment().startOf('day')]}
            />
          </Col>
          <Col>
            <Button type="primary" icon={<FilterOutlined />} onClick={fetchData}>
              Lọc
            </Button>
          </Col>
          <Col>
            <Button
              type="primary"
              onClick={onExport}
              icon={<FileExcelOutlined />}
              loading={exporting}
            >
              Xuất thống kê chi tiết
            </Button>
          </Col>
          <Col span={24} style={{ padding: '0 -16px' }}>
            {/* {data && <ColumnChart xLabel="Số tiền đã thu" yLabel="Ngày" data={data} height={300} />} */}
          </Col>
        </Row>
      </Card>

      {/* <Modal
        title="Xuất thông kê thanh toán"
        visible={modalBaoCaoVisible}
        destroyOnClose
        onCancel={() => setModalBaoCaoVisible(false)}
        footer={null}
      >
        <Form form={formBaoCao} layout="vertical" onFinish={onExport}>
          <Form.Item name="thoiGian" label="Thời gian thống kê">
            <RangePicker
              format={dateTimeFormat}
              style={{ width: '100%' }}
              defaultValue={[moment().add(-2, 'days').startOf('day'), moment().startOf('day')]}
              showSecond={false}
              showTime
            />
          </Form.Item>
          <Row justify="center" gutter={8}>
            <Col>
              <Button
                icon={<FileExcelOutlined />}
                type="primary"
                loading={exporting}
                htmlType="submit"
              >
                Xuất thống kê
              </Button>
            </Col>
            <Col>
              <Button onClick={() => setModalBaoCaoVisible(false)}>Đóng</Button>
            </Col>
          </Row>
        </Form>
      </Modal> */}
    </>
  );
};

export default CardThongKeNgay;
