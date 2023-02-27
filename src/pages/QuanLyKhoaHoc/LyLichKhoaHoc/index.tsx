import rules from '@/utils/rules';
import { ExportOutlined, SaveOutlined } from '@ant-design/icons';
import { Button, Card, Col, Form, Input, InputNumber, Row, Select } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';
import CongTrinhTieuBieu from '../CongTrinhTieuBieu';
import DienBienLuong from '../DienBienLuong';
import QuaTrinhCongTac from '../QuaTrinhCongTac';
import QuaTrinhDaoTao from '../QuaTrinhDaoTao';
import BlockThongTinCaNhan from './components/BlockThongTinCaNhan';
import Muc12 from './Muc12';
import Muc13 from './Muc13';
import Muc14 from './Muc14';
import Muc15 from './Muc15';

const LyLichKhoaHoc = () => {
  const [form] = Form.useForm();
  const { initialState } = useModel('@@initialState');
  const currentUser = initialState?.currentUser;
  const {
    loading,
    recordLyLich,
    getLyLichKhoaHocMeModel,
    putLyLichKhoaHocMeModel,
    danhSachCongTrinhTieuBieu,
    exportLyLichKhoaHocMeModel,
  } = useModel('lylichkhoahoc');
  useEffect(() => {
    getLyLichKhoaHocMeModel();
  }, []);

  useEffect(() => form.resetFields(), [recordLyLich?._id]);

  return (
    <div>
      <Card style={{ maxWidth: 1000, margin: '0 auto' }} hoverable bordered>
        <div style={{ textAlign: 'center' }}>
          <b style={{ fontSize: 22 }}>LÝ LỊCH KHOA HỌC</b>
          <br />
          <b style={{ fontSize: 22 }}>CỦA CÁ NHÂN THỰC HIỆN NHIỆM VỤ KH&CN</b>
        </div>
        <br />
        <Form
          scrollToFirstError
          labelCol={{ span: 24 }}
          wrapperCol={{ span: 24 }}
          onFinish={async (values) => {
            putLyLichKhoaHocMeModel(recordLyLich?._id ?? '', {
              ...recordLyLich,
              ...values,
              danhSachCongTrinhTieuBieu: danhSachCongTrinhTieuBieu?.map((item) => item._id),
            });
          }}
          form={form}
        >
          <Row gutter={24} justify={'space-between'}>
            <Col span={24} style={{ marginBottom: 10 }}>
              <h3>
                <b>1. Thông tin cá nhân</b>
              </h3>
            </Col>
            <BlockThongTinCaNhan record={currentUser} />
            <Col span={12}>
              <Form.Item
                name="hocHam"
                label="Học hàm"
                initialValue={recordLyLich?.hocHam || currentUser?.hocHam}
              >
                <Select
                  placeholder="Học hàm"
                  options={['Giáo sư', 'Phó giáo sư'].map((item) => ({ value: item, label: item }))}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                initialValue={recordLyLich?.namPhongHocHam}
                name="namPhongHocHam"
                label="Năm được phong học hàm"
              >
                <InputNumber
                  max={new Date().getFullYear()}
                  min={1900}
                  placeholder="Năm được phong học hàm"
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="hocVi"
                label="Học vị"
                initialValue={recordLyLich?.hocVi || currentUser?.hocVi}
              >
                <Select
                  placeholder="Học vị"
                  options={[
                    'Cử nhân',
                    'Kỹ sư',
                    'Thạc sỹ',
                    'Tiến sỹ',
                    'Nhân viên',
                    'Cao đẳng',
                    'Trung cấp',
                  ].map((item) => ({
                    value: item,
                    label: item,
                  }))}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                initialValue={recordLyLich?.namDatHocVi}
                name="namDatHocVi"
                label="Năm đạt học vị"
              >
                <InputNumber
                  max={new Date().getFullYear()}
                  min={1900}
                  placeholder="Năm đạt học vị"
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="chucDanhNghienCuu"
                label="Chức danh nghiên cứu"
                initialValue={recordLyLich?.chucDanhNghienCuu}
                rules={[...rules.text, ...rules.length(200)]}
              >
                <Input placeholder="Chức danh nghiên cứu" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="chucVu"
                label="Chức vụ"
                initialValue={recordLyLich?.chucVu}
                rules={[...rules.text, ...rules.length(200)]}
              >
                <Input placeholder="Chức vụ" />
              </Form.Item>
            </Col>

            <Col span={24} style={{ marginBottom: 10 }}>
              <h3>
                <b>2. Tổ chức - nơi làm việc</b>
              </h3>
            </Col>
            <Col span={12}>
              <Form.Item
                name={['noiLamViec', 'tenToChuc']}
                label="Tên tổ chức đang làm việc"
                initialValue={recordLyLich?.noiLamViec?.tenToChuc}
                rules={[...rules.text, ...rules.length(200)]}
              >
                <Input placeholder="Tên tổ chức đang làm việc" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name={['noiLamViec', 'tenNguoiLanhDao']}
                label="Tên người lãnh đạo"
                initialValue={recordLyLich?.noiLamViec?.tenNguoiLanhDao}
                rules={[...rules.text, ...rules.length(200)]}
              >
                <Input placeholder="Tên người lãnh đạo" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name={['noiLamViec', 'dienThoaiNguoiLanhDao']}
                label="Số điện thoại người lãnh đạo"
                initialValue={recordLyLich?.noiLamViec?.dienThoaiNguoiLanhDao}
                rules={[...rules.text, ...rules.length(200)]}
              >
                <Input placeholder="Số điện thoại người lãnh đạo" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name={['noiLamViec', 'diaChi']}
                label="Địa chỉ tổ chức"
                initialValue={recordLyLich?.noiLamViec?.diaChi}
                rules={[...rules.text, ...rules.length(200)]}
              >
                <Input placeholder="Địa chỉ tổ chức" />
              </Form.Item>
            </Col>
          </Row>
          <Col span={24} style={{ marginBottom: 10 }}>
            <h3>
              <b>3. Quá trình đào tạo</b>
            </h3>
          </Col>
          <QuaTrinhDaoTao />
          <br />
          <Col span={24} style={{ marginBottom: 10 }}>
            <h3>
              <b>4. Quá trình công tác</b>
            </h3>
          </Col>
          <QuaTrinhCongTac />
          <br />
          <Col span={24} style={{ marginBottom: 10 }}>
            <h3>
              <b>5. Các công trình công bố chủ yếu</b>
            </h3>
          </Col>
          <CongTrinhTieuBieu />
          <br />
          <Col span={24} style={{ marginBottom: 10 }}>
            <h3>
              <b>
                6. Số lượng văn bằng bảo hộ quyền sở hữu công nghiệp, thiết kế bố trí mạch tích hợp
                bán dẫn, giống cây trồng đã được cấp
              </b>{' '}
              (liên quan đến đề tài, dự án đăng ký - nếu có)
            </h3>
          </Col>
          <Muc12 />
          <br />
          <Col span={24} style={{ marginBottom: 10 }}>
            <h3>
              <b>7. Số công trình được áp dụng trong thực tiễn</b> (liên quan đến nhiệm vụ KH&CN
              đăng ký - nếu có)
            </h3>
          </Col>
          <Muc13 />
          <br />
          <Col span={24} style={{ marginBottom: 10 }}>
            <h3>
              <b>8. Các đề tài/đề án, dự án, nhiệm vụ khác đã chủ trì hoặc tham gia</b> (trong 5 năm
              gần đây thuộc lĩnh vực nghiên cứu của đề tài/đề án, dự án đăng ký - nếu có)
            </h3>
          </Col>
          <Muc14 />
          <br />
          <Col span={24} style={{ marginBottom: 10 }}>
            <h3>
              <b>9. Giải thưởng</b> (về KH&CN, về chất lượng sản phẩm,... liên quan đến đề tài/đề
              án, dự án đăng ký - nếu có)
            </h3>
          </Col>
          <Muc15 />
          <br />
          <Col span={24} style={{ marginBottom: 10 }}>
            <Form.Item
              name={'muc16'}
              label={
                <h3>
                  <b>10. Thành tựu hoạt động KH&CN và sản xuất kinh doanh khác</b> (liên quan đến đề
                  tài, dự án đăng ký - nếu có)
                </h3>
              }
              initialValue={recordLyLich?.noiLamViec?.tenToChuc}
              rules={[...rules.text, ...rules.length(200)]}
            >
              <Input.TextArea placeholder="Thành tựu hoạt động KH&CN và sản xuất kinh doanh khác " />
            </Form.Item>
          </Col>
          <Col span={24} style={{ marginBottom: 10 }}>
            <h3>
              <b>11. Diễn biến lương</b>
            </h3>
          </Col>
          <DienBienLuong />
          <br />

          <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
            <Button
              style={{ marginRight: 8 }}
              icon={<SaveOutlined />}
              loading={loading}
              htmlType="submit"
              type="primary"
            >
              Lưu
            </Button>
            <Button
              onClick={exportLyLichKhoaHocMeModel}
              icon={<ExportOutlined />}
              loading={loading}
            >
              Xuất mẫu
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default LyLichKhoaHoc;
