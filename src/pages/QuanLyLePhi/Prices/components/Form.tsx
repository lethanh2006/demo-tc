import rules from '@/utils/rules';
import { Button, Card, Col, Form, Row, Select, Input, InputNumber } from 'antd';
import { useModel } from 'umi';

const FormEd = () => {
  const [form] = Form.useForm();
  const { loading, recordProduct } = useModel('quanlylephi');
  const { setVisibleForm, postPriceModel, getPricePageableModel } = useModel('quanlygiadichvu');

  return (
    <Card loading={loading} title="Thêm mới">
      <Form
        layout="vertical"
        form={form}
        onFinish={async (values) => {
          let recordValues = {
            product: recordProduct?._id,
            currency: values.currency,
            name: values.name,
            unitAmount: values.unitAmount,
          };
          values.hinhThucDaoTaoId == 'Tất cả'
            ? (values = {
                ...recordValues,
                metaData: {
                  loai: values.loai,
                  phamVi: values.hinhThucDaoTaoId,
                },
              })
            : (values = {
                ...recordValues,
                metaData: {
                  loai: values.loai,
                  hinhThucDaoTaoId: Number(values.hinhThucDaoTaoId),
                },
              });
          postPriceModel(values);
          getPricePageableModel(recordProduct?._id);
          form.resetFields();
        }}
      >
        <Row gutter={[12, 12]}>
          <Col xs={24} md={24} lg={12} xl={12}>
            <Form.Item
              name="name"
              label="Tên lệ phí"
              rules={[...rules.required, ...rules.length(100), ...rules.text]}
            >
              <Input placeholder="Tên lệ phí" />
            </Form.Item>
          </Col>
          <Col xs={24} md={24} lg={12} xl={12}>
            <Form.Item name="unitAmount" label="Mức lệ phí" rules={[...rules.required]}>
              <InputNumber placeholder="Mức lệ phí" style={{ width: '100%' }} min={0} />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={[12, 12]}>
          <Col xs={24} md={24} lg={12} xl={12}>
            <Form.Item name="currency" label="Loại tiền tệ" rules={[...rules.required]}>
              <Select placeholder="Loại tiền tệ: VND, USD, ...">
                <Select.Option value="VND">Việt Nam Đồng</Select.Option>
                <Select.Option value="USD">Đô La Mỹ</Select.Option>
              </Select>
            </Form.Item>
          </Col>

          <Col xs={24} md={24} lg={12} xl={12}>
            <Form.Item
              name="hinhThucDaoTaoId"
              label="Hình thức đào tạo"
              rules={[...rules.required]}
            >
              <Select placeholder="Hình thức đào tạo">
                <Select.Option value="Tất cả">Tất cả</Select.Option>
                <Select.Option value={8}>Đại học chính quy</Select.Option>
                <Select.Option value={6}>Vừa học vừa làm</Select.Option>
                <Select.Option value={5}>Bồi dưỡng ngắn hạn</Select.Option>
                <Select.Option value={7}>Đại học từ xa</Select.Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={[12, 12]}>
          <Col xs={24} md={24} lg={12} xl={12}>
            <Form.Item name="loai" label="Loại dịch vụ" rules={[...rules.required]}>
              <Select placeholder="Loại dịch vụ">
                <Select.Option value="Dịch vụ một cửa">Dịch vụ một cửa</Select.Option>
                <Select.Option value="Đăng ký tiếng anh ED">Đăng ký tiếng anh ED</Select.Option>
                <Select.Option value="Đăng ký thi Toeic">Đăng ký thi Toeic</Select.Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Form.Item style={{ marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Tạo
          </Button>

          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormEd;
