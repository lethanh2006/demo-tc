import type { EKetQuaDuyet, ELoaiCongTrinhKhoaHoc } from '@/utils/constants';
import { Card, Col, Row, Spin } from 'antd';
import numeral from 'numeral';
import { useModel } from 'umi';
import ColumnChart from './components/ColumnChart';
import styles from './style.less';

const ThongKeCongTrinh = (props: {
  dataCongTrinhTheoLoai: { value: number; label: ELoaiCongTrinhKhoaHoc; type: EKetQuaDuyet }[];
  dataSoLuongCongTrinhTheoLoai: { label: ELoaiCongTrinhKhoaHoc; value: number }[];
  hideCard?: boolean;
}) => {
  const { loading: loadingThongKe } = useModel('thongkenckh');
  const { loading } = useModel('quanlykhoahoc');
  const mainContent = (
    <Row gutter={[16, 0]}>
      <Col xl={18} lg={12} md={12} sm={24} xs={24}>
        <ColumnChart data={props.dataCongTrinhTheoLoai} />
      </Col>
      <Col xl={6} lg={12} md={12} sm={24} xs={24}>
        <br />
        <div className={styles.salesRank}>
          <ul className={styles.rankingList}>
            {props.dataSoLuongCongTrinhTheoLoai
              ?.sort((a, b) => {
                return b.value - a.value;
              })
              .map((item, i) => (
                <li key={item?.label}>
                  <span className={`${styles.rankingItemNumber} ${i < 3 ? styles.active : ''}`}>
                    {i + 1}
                  </span>
                  <span className={styles.rankingItemTitle} title={item.label}>
                    {item.label}
                  </span>
                  <span className={styles.rankingItemValue}>
                    {numeral(item.value).format('0,0')}
                  </span>
                </li>
              ))}
          </ul>
        </div>
      </Col>
    </Row>
  );
  return (
    <Spin spinning={loading || loadingThongKe}>
      {props.hideCard ? (
        mainContent
      ) : (
        <Card title="Thống kê số lượng công trình nghiên cứu khoa học">{mainContent}</Card>
      )}
    </Spin>
  );
};

export default ThongKeCongTrinh;
