import rules from '@/utils/rules';
import { Form, Row, Col, Input, Card, Button } from 'antd';
import { useModel } from 'umi';
import '../styles.less';

const FormDanhGiaCaNhan = () => {
  const [form] = Form.useForm();
  const { loading } = useModel('hosocanbo');
  return (
    <Card title="Phiếu đánh giá cá nhân">
      <div className="row--space">
        <div className="text--center">
          <h2>BỘ THÔNG TIN VÀ TRUYỀN THÔNG</h2>
          <h3>
            <b>
              HỌC VIỆN CÔNG NGHỆ <br />
              BƯU CHÍNH VIỄN THÔNG
            </b>
          </h3>
        </div>
        <div className="text--center">
          <h2>
            <b>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</b>
          </h2>
          <h3>
            <b>Độc lập - Tự do - Hạnh phúc </b>
          </h3>
        </div>
      </div>
      <div className="text--center" style={{ margin: '20px' }}>
        <h2>
          <b>PHIẾU ĐÁNH GIÁ, XẾP LOẠI CHẤT LƯỢNG VIÊN CHỨC</b>
        </h2>
        <b>Năm 2021</b>
      </div>
      <Form
        form={form}
        layout="vertical"
        onFinish={async (values) => {
          console.log(values, 'values');
        }}
      >
        <Row gutter={[12, 12]}>
          <Col xs={24} md={12} lg={12}>
            <Form.Item name="hoTen" label="Họ và tên" rules={[...rules.text]}>
              <Input placeholder="Nhập họ và tên" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12} lg={12}>
            <Form.Item name="chucDanh" label="Chức danh nghề nghiệp" rules={[...rules.text]}>
              <Input placeholder="Nhập chức danh nghề nghiệp" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item name="donVi" label="Đơn vị" rules={[...rules.text]}>
          <Input placeholder="Đơn vị công tác" />
        </Form.Item>
        <h1>I. KẾT QUẢ TỰ ĐÁNH GIÁ</h1>
        <Row gutter={[12, 12]}>
          <Col xs={24} md={12} lg={12}>
            <Form.Item name="tuTuong" label="1. Chính trị tư tưởng" rules={[...rules.text]}>
              <Input placeholder="Chính trị tư tưởng" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12} lg={12}>
            <Form.Item name="daoDuc" rules={[...rules.text]} label="2. Đạo đức, lối sống">
              <Input placeholder="Đạo đức, lối sống" />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={[12, 12]}>
          <Col xs={24} md={12} lg={12}>
            <Form.Item
              name="tacPhong"
              rules={[...rules.text]}
              label="3. Tác phong, lề lối làm việc"
            >
              <Input placeholder="Tác phong, lề lối làm việc" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12} lg={12}>
            <Form.Item name="yThuc" rules={[...rules.text]} label="4. Ý thức tổ chức kỷ luật">
              <Input placeholder="Ý thức tổ chức kỷ luật" />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={[12, 12]}>
          <Col xs={24} md={12} lg={12}>
            <Form.Item
              name="ketQuaThucHien"
              rules={[...rules.text]}
              label="5. Kết quả thực hiện chức trách, nhiệm vụ được giao (xác định rõ nội dung công việc thực hiện; tỷ lệ hoàn thành, chất lượng, tiến độ công việc)"
            >
              <Input placeholder="Kết quả thực hiện chức trách, nhiệm vụ được giao" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12} lg={12}>
            <Form.Item
              name="thaiDo"
              rules={[...rules.text]}
              label="6. Thái độ phục vụ nhân dân, doanh nghiệp (đối với những vị trí tiếp xúc trực tiếp hoặc trực tiếp giải quyết công việc của người dân và doanh nghiệp)"
            >
              <Input placeholder="Thái độ phục vụ nhân dân, doanh nghiệp" />
            </Form.Item>
          </Col>
        </Row>

        <h1>PHẦN DÀNH RIÊNG CHO VIÊN CHỨC QUẢN LÝ</h1>
        <Row gutter={[12, 12]}>
          <Col xs={24} md={12} lg={12}>
            <Form.Item
              name="ketQuaHdCoQuan"
              rules={[...rules.text]}
              label="7. Kết quả hoạt động của cơ quan, tổ chức, đơn vị được giao quản lý, phụ trách"
            >
              <Input placeholder="Kết quả hoạt động của cơ quan, tổ chức, đơn vị được giao quản lý, phụ trách" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12} lg={12}>
            <Form.Item name="nangLucLanhDao" rules={[...rules.text]} label="8. Năng lực lãnh đạo">
              <Input placeholder="Năng lực lãnh đạo, quản lý" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name="nangLucTapHop"
          rules={[...rules.text]}
          label="9. Năng lực tập hợp, đoàn kết"
        >
          <Input placeholder="năng lực tập hợp, đoàn kết" />
        </Form.Item>

        <h1>II. TỰ NHẬN XÉT, XẾP LOẠI CHẤT LƯỢNG</h1>
        <Form.Item
          name="uuNhuocDiem"
          rules={[...rules.text, ...rules.length(5000)]}
          label="1. Tự nhận xét ưu, khuyết điểm"
        >
          <Input.TextArea rows={3} placeholder="Tự nhận xét ưu, khuyết điểm" />
        </Form.Item>
        <Form.Item
          name="xepLoai"
          rules={[...rules.text, ...rules.length(200)]}
          label="2. Tự xếp loại chất lượng (Hoàn thành xuất sắc nhiệm vụ; hoàn thành tốt nhiệm vụ; hoàn thành nhiệm vụ; không hoàn
          thành nhiệm vụ)"
        >
          <Input placeholder="Tự xếp loại chất lượng" />
        </Form.Item>

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button
            loading={loading}
            style={{ textAlign: 'center' }}
            htmlType="submit"
            type="primary"
          >
            Lưu
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormDanhGiaCaNhan;
