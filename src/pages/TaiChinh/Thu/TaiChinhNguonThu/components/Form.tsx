import rules from '@/utils/rules';
import { Button, Card, Col, Form, Input, Row } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';

const FormNguonThu = () => {
  const [form] = Form.useForm();
  const { record, setVisibleForm, edit, postModel, putModel, getModel } = useModel('nguonthu');
  const [formSubmiting, setFormSubmiting] = useState(false);

  const getData = () => {
    getModel(undefined, 'page', undefined, undefined);
  };

  const onFinish = async (values: NguonThu.Record) => {
    if (formSubmiting) return;
    setFormSubmiting(true);

    const payload = {
      ...record,
      ...values,
      description: '',
      kichHoat: false,
    };

    if (edit) {
      putModel(record?._id ?? '', payload, getData);
    } else postModel(payload, getData);
  };

  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Form labelCol={{ span: 24 }} onFinish={onFinish} form={form} layout="vertical">
        <Row gutter={[16, 0]}>
          <Col xs={24}>
            <Form.Item
              name="name"
              label="Tên nguồn thu"
              rules={[...rules.required, ...rules.text, ...rules.length(250)]}
              initialValue={record?.name}
            >
              <Input placeholder="Tên nguồn thu" />
            </Form.Item>
          </Col>
          <Col xs={24}>
            <Form.Item
              name="ma"
              label="Mã"
              rules={[...rules.required, ...rules.text, ...rules.length(20)]}
              initialValue={record?.ma}
            >
              <Input placeholder="Mã nguồn thu" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button
            loading={formSubmiting}
            style={{ marginRight: 8 }}
            htmlType="submit"
            type="primary"
          >
            {!edit ? 'Thêm mới' : 'Lưu'}
          </Button>
          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormNguonThu;
