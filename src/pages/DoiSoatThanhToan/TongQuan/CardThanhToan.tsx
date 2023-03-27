// import Donut from '@/components/Chart/Pie';
import { getThongKe } from '@/services/DoiSoatThanhToan';
import { tienVietNam } from '@/utils/utils';
import { Card, Col, Row } from 'antd';
import { useEffect, useState } from 'react';
import styles from '../styles.less';

const CardThanhToan = () => {
  const [data, setData] = useState<{ daThu: number; phaiThu: number }>({ daThu: 0, phaiThu: 0 });
  const donGia = 20000;

  const fetchData = async () => {
    await getThongKe({ type: 'THANH_TOAN' }).then((response) =>
      setData({
        daThu: response.data?.data?.[0]?.soLuongDaNop ?? 0,
        phaiThu: response.data?.data?.[0]?.soLuongPhaiNop ?? 0,
      }),
    );
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Card title="Thống kê thanh toán">
      <Row>
        <Col span={24} md={12} xxl={10} className={styles.col_count}>
          <div style={{ marginBottom: 12 }}>
            Số lượng nguyện vọng <br />
            <span className={styles.currency} style={{ color: '#007EB9' }}>
              {new Intl.NumberFormat('vi-VN').format(data.phaiThu / donGia)}
            </span>
          </div>
          <div style={{ marginBottom: 12 }}>
            Số tiền đã thu <br />
            <span className={styles.currency}>{tienVietNam(data.daThu)}</span>
          </div>
          <div>
            Số tiền cần phải thu <br />
            <span className={styles.currency}>{tienVietNam(data.phaiThu)}</span>
          </div>
        </Col>
        <Col span={24} md={12} xxl={8}>
          {/* <Donut
            data={[
              { x: 'Đã thu', y: data.daThu },
              { x: 'Chưa thu', y: data.phaiThu - data.daThu },
            ]}
            hideLegend
            hideGuide
            isPie
            height={200}
          /> */}
        </Col>
      </Row>
    </Card>
  );
};

export default CardThanhToan;
