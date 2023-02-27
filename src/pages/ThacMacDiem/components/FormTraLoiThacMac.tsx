import rules from '@/utils/rules';
import { Button, Card, Form, Input } from 'antd';
import { useModel } from 'umi';
import DetailThacMac from './DetailThacMac';

const FormTraLoiThacMac = () => {
  const { setVisibleForm, loading, adminTraLoiThacMacModel, record, daTraLoi } =
    useModel('thacmacdiem');
  const [form] = Form.useForm();
  return (
    <Card title="Thắc mắc điểm">
      <Form
        onFinish={async (values) => {
          adminTraLoiThacMacModel(record._id, values);
        }}
        form={form}
      >
        <DetailThacMac />
        {!daTraLoi && (
          <>
            <br />
            <Form.Item rules={[...rules.required,...rules.text,...rules.length(1000)]} label="Trả lời" name="noiDungDuyet">
              <Input.TextArea rows={3} placeholder="Nhập câu trả lời" />
            </Form.Item>
          </>
        )}
        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          {!daTraLoi && (
            <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
              Gửi
            </Button>
          )}

          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormTraLoiThacMac;
