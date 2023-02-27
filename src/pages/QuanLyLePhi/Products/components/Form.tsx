import rules from '@/utils/rules';
import { Button, Card, Col, Form, Row, Select, Input } from 'antd';
import { useModel } from 'umi';
import { v4 as uuidv4 } from 'uuid';
import { useState } from 'react';

const FormEd = () => {
  const [form] = Form.useForm();
  const { loading, setVisibleForm, postProductModel } = useModel('quanlylephi');
  const [isToeic, setIsToeic] = useState<boolean>(false);

  const handleSelect = (value: string) => {
    if (value == 'Đăng ký thi Toeic') {
      setIsToeic(true);
    } else {
      setIsToeic(false);
    }
  };
  return (
    <Card loading={loading} title="Thêm mới">
      <Form
        layout="vertical"
        form={form}
        onFinish={async (values) => {
          if (values?.loai == 'Đăng ký thi Toeic') {
            values.hinhThucDaoTaoId = 'Tất cả';
          }
          values.hinhThucDaoTaoId == 'Tất cả'
            ? (values = {
                code: `${values.code}-${uuidv4()}`,
                name: values?.name,
                metaData: {
                  phamVi: values.hinhThucDaoTaoId,
                  loai: values.loai,
                },
              })
            : (values = {
                code: `${values.code}-${uuidv4()}`,
                name: values?.name,
                metaData: {
                  hinhThucDaoTaoId: values.hinhThucDaoTaoId,
                  loai: values.loai,
                },
              });
          postProductModel(values);
          setVisibleForm(false);
          form.resetFields();
        }}
      >
        <Row gutter={[12, 12]}>
          <Col xs={24} md={24} lg={12} xl={12}>
            <Form.Item name="name" label="Tên lệ phí" rules={[...rules.required]}>
              <Input placeholder="Tên lệ phí" />
            </Form.Item>
          </Col>
          <Col xs={24} md={24} lg={12} xl={12}>
            <Form.Item name="code" label="Mã lệ phí" rules={[...rules.required]}>
              <Input placeholder="Mã lệ phí" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={[12, 12]}>
          <Col xs={24} md={24} lg={12} xl={12}>
            <Form.Item name="loai" label="Loại dịch vụ" rules={[...rules.required]}>
              <Select placeholder="Loại dịch vụ" onChange={(value) => handleSelect(value)}>
                <Select.Option value="Dịch vụ một cửa">Dịch vụ một cửa</Select.Option>
                <Select.Option value="Đăng ký tiếng anh ED">Đăng ký tiếng anh ED</Select.Option>
                <Select.Option value="Đăng ký thi Toeic">Đăng ký thi Toeic</Select.Option>
              </Select>
            </Form.Item>
          </Col>
          <Col xs={24} md={24} lg={12} xl={12}>
            <Form.Item
              name="hinhThucDaoTaoId"
              label="Hình thức đào tạo"
              rules={isToeic ? [] : [...rules.required]}
            >
              <Select placeholder="Hình thức đào tạo" disabled={isToeic ? true : false}>
                <Select.Option value="Tất cả">Tất cả</Select.Option>
                <Select.Option value={8}>Đại học chính quy</Select.Option>
                <Select.Option value={6}>Vừa học vừa làm</Select.Option>
                <Select.Option value={5}>Bồi dưỡng ngắn hạn</Select.Option>
                <Select.Option value={7}>Đại học từ xa</Select.Option>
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
