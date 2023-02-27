import { Col, Row } from 'antd';
import { useModel } from 'umi';
import CongTrinhTieuBieu from '../CongTrinhTieuBieu';
import DienBienLuong from '../DienBienLuong';
import QuaTrinhCongTac from '../QuaTrinhCongTac';
import QuaTrinhDaoTao from '../QuaTrinhDaoTao';
import BlockNoiLamViec from './components/BlockNoiLamViec';
import BlockThongTinCaNhanViewCanBo from './components/BlockThongTinCaNhanViewCanBo';
import Muc12 from './Muc12';
import Muc13 from './Muc13';
import Muc14 from './Muc14';
import Muc15 from './Muc15';

const ViewLyLich = () => {
  const { recordLyLich } = useModel('lylichkhoahoc');
  return (
    <>
      <div style={{ textAlign: 'center' }}>
        <b style={{ fontSize: 22 }}>LÝ LỊCH KHOA HỌC</b>
        <br />
        <b style={{ fontSize: 22 }}>CỦA CÁ NHÂN THỰC HIỆN NHIỆM VỤ KH&CN</b>
      </div>

      <Row gutter={[0, 8]} justify={'space-between'}>
        <Col span={24}>
          <h3>
            <b>1. Thông tin cá nhân</b>
          </h3>
        </Col>
        <BlockThongTinCaNhanViewCanBo record={recordLyLich} />
        <Col span={24}>
          <h3>
            <b>2. Tổ chức - nơi làm việc của cá nhân đăng ký</b>
          </h3>
        </Col>
        <BlockNoiLamViec />
        <Col span={24}>
          <h3>
            <b>3. Quá trình đào tạo</b>
          </h3>
        </Col>
        <Col span={24}>
          <QuaTrinhDaoTao isView />
        </Col>
        <Col span={24}>
          <h3>
            <b>4. Quá trình công tác</b>
          </h3>
        </Col>
        <Col span={24}>
          <QuaTrinhCongTac isView />
        </Col>

        <Col span={24}>
          <h3>
            <b>5. Các công trình công bố chủ yếu</b>
          </h3>
        </Col>
        <Col span={24}>
          <CongTrinhTieuBieu isView />
        </Col>

        <Col span={24}>
          <h3>
            <b>
              6. Số lượng văn bằng bảo hộ quyền sở hữu công nghiệp, thiết kế bố trí mạch tích hợp
              bán dẫn, giống cây trồng đã được cấp
            </b>{' '}
            (liên quan đến đề tài, dự án đăng ký - nếu có)
          </h3>
        </Col>
        <Col span={24}>
          <Muc12 isView />
        </Col>

        <Col span={24}>
          <h3>
            <b>7. Số công trình được áp dụng trong thực tiễn</b> (liên quan đến nhiệm vụ KH&CN đăng
            ký - nếu có)
          </h3>
        </Col>
        <Col span={24}>
          {' '}
          <Muc13 isView />
        </Col>

        <Col span={24}>
          <h3>
            <b>8. Các đề tài/đề án, dự án, nhiệm vụ khác đã chủ trì hoặc tham gia</b> (trong 5 năm
            gần đây thuộc lĩnh vực nghiên cứu của đề tài/đề án, dự án đăng ký - nếu có)
          </h3>
        </Col>
        <Col span={24}>
          <Muc14 isView />
        </Col>

        <Col span={24}>
          <h3>
            <b>9. Giải thưởng</b> (về KH&CN, về chất lượng sản phẩm,... liên quan đến đề tài/đề án,
            dự án đăng ký - nếu có)
          </h3>
        </Col>
        <Col span={24}>
          {' '}
          <Muc15 isView />
        </Col>

        <Col span={24}>
          <h3>
            <b>10. Thành tựu hoạt động KH&CN và sản xuất kinh doanh khác</b> (liên quan đến đề tài,
            dự án đăng ký - nếu có)
          </h3>
          <div>{recordLyLich?.muc16}</div>
        </Col>
        <Col span={24}>
          <h3>
            <b>11. Diễn biến lương</b>
          </h3>
          <DienBienLuong isView />
        </Col>
      </Row>
    </>
  );
};

export default ViewLyLich;
