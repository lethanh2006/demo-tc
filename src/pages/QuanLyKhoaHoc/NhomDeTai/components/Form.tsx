/* eslint-disable no-underscore-dangle */
import rules from '@/utils/rules';
import { Button, Card, Form, Input } from 'antd';
import { useModel } from 'umi';

const FormNhomDeTai = () => {
  const [form] = Form.useForm();
  const { loading, record, edit, setVisibleForm, postNhomDeTaiModel, putNhomDeTaiModel } =
    useModel('nhomdetai');
  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Form
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          if (edit) {
            putNhomDeTaiModel({ idNhomDeTai: record?._id ?? '', data: values });
          } else {
            postNhomDeTaiModel(values);
          }
        }}
        form={form}
      >
        <Form.Item
          name="nhomDeTai"
          label="Nhóm đề tài"
          initialValue={record?.nhomDeTai}
          rules={[...rules.required, ...rules.text, ...rules.length(200)]}
        >
          <Input placeholder="Nhóm đề tài" />
        </Form.Item>

        <Form.Item
          name="moTa"
          label="Mô tả"
          initialValue={record?.moTa}
          rules={[...rules.required, ...rules.text, ...rules.length(300)]}
        >
          <Input.TextArea placeholder="Mô tả" rows={2} />
        </Form.Item>

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            {edit ? 'Lưu' : 'Thêm'}
          </Button>
          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormNhomDeTai;
