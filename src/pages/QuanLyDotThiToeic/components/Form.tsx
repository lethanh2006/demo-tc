import rules from '@/utils/rules';
import { Button, Card, Col, DatePicker, Form, Row, Input } from 'antd';
import { useModel } from 'umi';
import moment from 'moment';

const FormComponent = () => {
  const [form] = Form.useForm();
  const {
    loading,
    setVisibleForm,
    edit,
    record,
    postDotDangKyThiToeicModel,
    putDotDangKyThiToeicModel,
  } = useModel('quanlydottoeic');
  return (
    <Card loading={loading} title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Form
        form={form}
        layout="vertical"
        onFinish={async (values) => {
          const ngayMoDangKy = values.thoiGian?.[0] ?? values?.ngayMoDangKy;
          const ngayDongDangKy = values?.thoiGian?.[1] ?? values?.ngayDongDangKy;
          delete values.thoiGian;
          values = { ...values, ngayMoDangKy, ngayDongDangKy };
          if (edit) {
            putDotDangKyThiToeicModel(record?._id, values);
          } else {
            postDotDangKyThiToeicModel(values);
          }
          setVisibleForm(false);
          form.resetFields();
        }}
      >
        <Row gutter={[12, 12]}>
          <Col xs={24} md={24} lg={24} xl={24}>
            <Form.Item
              name="diaDiem"
              label="Địa điểm"
              rules={[...rules.required, ...rules.text]}
              initialValue={record?.diaDiem ?? ''}
            >
              <Input placeholder="Địa điểm" />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={[12, 12]}>
          <Col xs={24} md={24} lg={12} xl={12}>
            <Form.Item
              name="ngayThi"
              label="Ngày thi"
              rules={[...rules.required, ...rules.sauHomNay]}
              initialValue={record?.ngayThi ? moment(record?.ngayThi) : undefined}
            >
              <DatePicker
                style={{ width: '100%' }}
                format="HH:mm DD-MM-YYYY"
                placeholder="Ngày thi"
                showTime
              />
            </Form.Item>
          </Col>

          <Col xs={24} md={24} lg={12} xl={12}>
            <Form.Item
              name="gioThi"
              label="Giờ thi"
              rules={[...rules.required]}
              initialValue={record?.gioThi ? moment(record?.gioThi) : undefined}
            >
              <DatePicker
                picker="time"
                style={{ width: '100%' }}
                format="HH:mm"
                placeholder="Giờ thi"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={[12, 12]}>
          <Col xs={24} md={24} lg={12} xl={12}>
            <Form.Item
              name="thoiGian"
              label="Ngày mở đăng ký-Ngày đóng đăng ký"
              rules={[...rules.required, ...rules.sauHomNay]}
              initialValue={[
                record?.ngayMoDangKy ? moment(record?.ngayMoDangKy) : undefined,
                record?.ngayDongDangKy ? moment(record?.ngayDongDangKy) : undefined,
              ]}
            >
              <DatePicker.RangePicker
                style={{ width: '100%' }}
                format="HH:mm DD-MM-YYYY"
                placeholder={['Ngày mở đăng ký', 'Ngày đóng đăng ký']}
                showTime
              />
            </Form.Item>
          </Col>

          <Col xs={24} md={24} lg={12} xl={12}>
            <Form.Item
              name="ngayTraKetQua"
              label="Ngày trả kết quả"
              rules={[...rules.required, ...rules.sauHomNay]}
              initialValue={record?.ngayTraKetQua ? moment(record?.ngayTraKetQua) : undefined}
            >
              <DatePicker
                style={{ width: '100%' }}
                format="HH:mm DD-MM-YYYY"
                placeholder="Ngày trả kết quả"
                showTime
              />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item style={{ marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            {edit ? 'Cập nhật' : 'Tạo'}
          </Button>

          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormComponent;
