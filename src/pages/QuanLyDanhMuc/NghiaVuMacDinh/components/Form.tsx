/* eslint-disable no-param-reassign */
import rules from '@/utils/rules';
import { Button, Card, Form, Input, InputNumber } from 'antd';
import { useModel } from 'umi';

const FormNamTuyenSinh = () => {
  const [form] = Form.useForm();
  const { loading, setVisibleForm, edit, record, postNghiaVuMacDinhModel, putNghiaVuMacDinhModel } =
    useModel('nghiavumacdinh');

  return (
    <Card title={`${edit ? 'Chỉnh sửa' : 'Thêm mới'} nghĩa vụ mặc định`}>
      <Form
        scrollToFirstError
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          if (edit) putNghiaVuMacDinhModel(record?._id ?? '', values);
          else postNghiaVuMacDinhModel(values);
        }}
        form={form}
      >
        <Form.Item
          rules={[...rules.required]}
          initialValue={record?.chucDanh}
          name="chucDanh"
          label="Chức danh"
        >
          <Input placeholder="Chức danh" />
        </Form.Item>
        <Form.Item
          rules={[...rules.required]}
          initialValue={record?.hocHam}
          name="hocHam"
          label="Học hàm"
        >
          <Input placeholder="Học hàm" />
        </Form.Item>
        <Form.Item
          rules={[...rules.required]}
          initialValue={record?.hocVi}
          name="hocVi"
          label="Học vị"
        >
          <Input placeholder="Học vị" />
        </Form.Item>
        <Form.Item
          rules={[...rules.required]}
          initialValue={record?.congTacKhac}
          name="congTacKhac"
          label="Giờ công tác khác"
        >
          <InputNumber min={0} style={{ width: 200 }} placeholder="Giờ công tác khác" />
        </Form.Item>
        <Form.Item
          rules={[...rules.required]}
          initialValue={record?.giangDay}
          name="giangDay"
          label="Giờ giảng dạy"
        >
          <InputNumber min={0} style={{ width: 200 }} placeholder="Giờ giảng dạy" />
        </Form.Item>
        <Form.Item
          rules={[...rules.required]}
          initialValue={record?.nghienCuuKhoaHoc}
          name="nghienCuuKhoaHoc"
          label="Giờ NCKH"
        >
          <InputNumber min={0} style={{ width: 200 }} placeholder="Giờ nghiên cứu khoa học" />
        </Form.Item>
        <Form.Item
          rules={[...rules.required]}
          initialValue={record?.tuBoiDuong}
          name="tuBoiDuong"
          label="Giờ tự bồi dưỡng"
        >
          <InputNumber min={0} style={{ width: 200 }} placeholder="Giờ tự bồi dưỡng" />
        </Form.Item>

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>

          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormNamTuyenSinh;
