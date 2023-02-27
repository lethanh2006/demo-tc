/* eslint-disable no-underscore-dangle */
import Sukien from '@/pages/SuKien';
import { Card, Col, Row } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const LichTuan = () => {
  const { getCanBoModel, danhSach } = useModel('tochuccanbo');
  const { getAllDonViModel, danhSach: danhSachDonVi } = useModel('donvi');
  useEffect(() => {
    if (danhSach.length < 50) getCanBoModel({ pageParam: 1, limitParam: 700 });
    if (danhSachDonVi.length === 0) {
      getAllDonViModel();
    }
  }, []);

  return (
    <>
      <Row gutter={[20, 20]}>
        <Col span={24}>
          <Card
            bodyStyle={{ padding: 0 }}
            style={{ height: '100%' }}
            bordered={false}
            title={<div className="cardTitle">Lịch tuần Học viện (Bản nháp)</div>}
          >
            <Sukien loaiLichTuan="nhap" />
          </Card>
        </Col>
        <Col span={24}>
          <Card
            bodyStyle={{ padding: 0 }}
            style={{ height: '100%' }}
            bordered={false}
            title={<div className="cardTitle">Lịch tuần Học viện (Bản chính thức)</div>}
          >
            <Sukien loaiLichTuan="chinhthuc" />
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default LichTuan;
