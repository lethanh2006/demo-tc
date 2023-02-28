/* eslint-disable no-param-reassign */
import rules from '@/utils/rules';
import { Button, Card, Col, Form, Input, Row } from 'antd';
import _ from 'lodash';
import { useModel } from 'umi';

const FormNguonThu = () => {
  const [form] = Form.useForm();
  const { loading, record, setVisibleForm, edit, postModel, putModel, getModel, setLoading } =
    useModel('nguonthu');

  const getData = () => {
    getModel(undefined, 'page', undefined, undefined);
  };

  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Form
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          setLoading(true);

          const payload = {
            ...record,
            ...values,
            description: '',
            kichHoat: false,
          };

          if (edit) {
            putModel(record?._id ?? '', payload, getData);
          } else postModel(payload, getData);
        }}
        form={form}
      >
        <Row gutter={[16, 0]}>
          <Col xs={24}>
            <Form.Item
              name="ma"
              label="Mã"
              rules={[...rules.required, ...rules.text, ...rules.length(1000)]}
              initialValue={record?.ma}
            >
              <Input placeholder="Mã" />
            </Form.Item>
          </Col>
          <Col xs={24}>
            <Form.Item
              name="name"
              label="Tên nguồn thu"
              rules={[...rules.required, ...rules.text, ...rules.length(1000)]}
              initialValue={record?.name}
            >
              <Input.TextArea rows={3} placeholder="Tên nguồn thu" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            {!edit ? 'Thêm mới' : 'Lưu'}
          </Button>
          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormNguonThu;
