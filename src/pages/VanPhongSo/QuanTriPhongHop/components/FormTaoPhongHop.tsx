import { Form, Spin, Card, Button, Input } from 'antd';
import { useModel } from 'umi';
import rules from '@/utils/rules';
import { ECsvc } from '@/utils/constants';

const FormTaoPhongHop = () => {
  const { loading, edit, setVisibleForm, getPhongHopModel, postPhongHopModel } =
    useModel('quantriphonghop');
  const [form] = Form.useForm();
  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Spin spinning={loading}>
        <Form
          labelCol={{ span: 24 }}
          onFinish={async (values) => {
            postPhongHopModel({ phongHop: values, loai: ECsvc.PHONG });
            getPhongHopModel(ECsvc.PHONG);
            setVisibleForm(false);
          }}
          form={form}
        >
          <Form.Item
            name="toaNha"
            label="Tòa nhà"
            rules={[...rules.required, ...rules.text, ...rules.length(200)]}
          >
            <Input placeholder="Nhập tòa nhà" />
          </Form.Item>
          <Form.Item
            name="tenPhong"
            label="Tên phòng"
            rules={[...rules.required, ...rules.text, ...rules.length(200)]}
          >
            <Input placeholder=" Nhập tên phòng" />
          </Form.Item>

          <Form.Item
            name="soPhong"
            label="Số phòng"
            rules={[...rules.required, ...rules.text, ...rules.length(200)]}
          >
            <Input placeholder="Nhập số phòng" />
          </Form.Item>

          <Form.Item
            name="soCho"
            label="Số chỗ ngồi"
            rules={[...rules.required, ...rules.text, ...rules.length(200)]}
          >
            <Input placeholder=" Nhập số chỗ ngồi" />
          </Form.Item>
          <Form.Item name="ghiChu" label="Ghi chú" rules={[...rules.text, ...rules.length(5000)]}>
            <Input.TextArea rows={3} placeholder="Nhập ghi chú" />
          </Form.Item>

          <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
            <Button type="primary" htmlType="submit" style={{ marginRight: 8 }}>
              Lưu
            </Button>
            <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
          </Form.Item>
        </Form>
      </Spin>
    </Card>
  );
};

export default FormTaoPhongHop;
