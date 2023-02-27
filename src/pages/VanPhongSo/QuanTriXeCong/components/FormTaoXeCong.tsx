import { Form, Spin, Card, Button, Input, Select } from 'antd';
import { useModel } from 'umi';
import rules from '@/utils/rules';
import { ECsvc, ELoaiXeCong } from '@/utils/constants';

const FormTao = () => {
  const { loading, edit, setVisibleForm, postXeCongModel, getXeCongModel } =
    useModel('quantrixecong');
  const [form] = Form.useForm();
  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Spin spinning={loading}>
        <Form
          labelCol={{ span: 24 }}
          onFinish={async (values) => {
            postXeCongModel({ xe: values, loai: ECsvc.XE });
            getXeCongModel(ECsvc.XE);
            setVisibleForm(false);
          }}
          form={form}
        >
          <Form.Item
            name="tenXe"
            label="Tên xe"
            rules={[...rules.required, ...rules.text, ...rules.length(200)]}
          >
            <Input placeholder=" Nhập tên xe" />
          </Form.Item>

          <Form.Item
            name="bienSoXe"
            label="Biển số xe"
            rules={[...rules.required, ...rules.text, ...rules.length(200)]}
          >
            <Input placeholder="Nhập biển số xe" />
          </Form.Item>
          <Form.Item
            name="loaiXe"
            label="Loại xe"
            rules={[...rules.required, ...rules.text, ...rules.length(200)]}
          >
            <Select placeholder="Chọn loại xe">
              {Object.keys(ELoaiXeCong)?.map((item, index) => (
                <Select.Option key={index} value={ELoaiXeCong?.[item]}>
                  {ELoaiXeCong?.[item] ?? ''}
                </Select.Option>
              ))}
            </Select>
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

export default FormTao;
