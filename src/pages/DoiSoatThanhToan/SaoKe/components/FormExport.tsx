import rules from '@/utils/rules';
import { Button, Card, Col, DatePicker, Form, Input, Row } from 'antd';
import mm from 'moment-timezone';
import { useModel } from 'umi';

mm.tz.setDefault('Asia/Ho_Chi_Minh');

const FormExport = (props: { type: 'cong-thanh-toan' | 'sao-ke' }) => {
  const [form] = Form.useForm();

  const { loading, setVisibleForm, exportGiaoDich } = useModel('doisoatthanhtoan');
  return (
    <Card title="Xuất thống kê">
      <Form
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          setVisibleForm(false);
          exportGiaoDich(props.type, { ...values, dateString: values?.dateString?.toISOString() });
        }}
        form={form}
      >
        <Row gutter={[8, 0]}>
          <Col xs={24} sm={12}>
            {' '}
            <Form.Item name="seconds" label="Giây" rules={[...rules.number(60, 0)]}>
              <Input placeholder="Giây" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            {' '}
            <Form.Item name="minutes" label="Phút" rules={[...rules.number(60, 0)]}>
              <Input placeholder="Phút" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item name="hours" label="Giờ" rules={[...rules.number(24, 0)]}>
              <Input placeholder="Giờ" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            {' '}
            <Form.Item name="days" label="Ngày" rules={[...rules.number(60, 0)]}>
              <Input placeholder="Ngày" />
            </Form.Item>
          </Col>
        </Row>

        <Col span={24}>
          {' '}
          <Form.Item name="dateString" label="Thời gian cụ thể">
            <DatePicker style={{ width: '100%' }} showTime format={'HH:mm DD/MM/YYYY'} />
          </Form.Item>
        </Col>

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            OK
          </Button>
          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormExport;
