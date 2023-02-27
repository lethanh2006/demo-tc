/* eslint-disable no-underscore-dangle */
import rules from '@/utils/rules';
import { Button, Card, Form, Input } from 'antd';
import { useModel } from 'umi';

const FormDonVi = () => {
  const [form] = Form.useForm();
  const { loading, record, edit, setVisibleForm, postDonViModel, putDonViModel } =
    useModel('donviquanlykhoahoc');
  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Form
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          if (edit) {
            putDonViModel({ idDonVi: record?._id ?? '', data: values });
          } else {
            postDonViModel(values);
          }
        }}
        form={form}
      >
        <Form.Item
          name="tenDonViDayDu"
          label="Tên đầy đủ"
          initialValue={record?.tenDonViDayDu}
          rules={[...rules.required, ...rules.text, ...rules.length(200)]}
        >
          <Input placeholder="Tên đầy đủ" />
        </Form.Item>

        <Form.Item
          name="tenDonViVietTat"
          label="Tên viết tắt"
          initialValue={record?.tenDonViVietTat}
          rules={[...rules.required, ...rules.text, ...rules.length(300)]}
        >
          <Input placeholder="Tên viết tắt" />
        </Form.Item>

        <Form.Item
          name="truongDonVi"
          label="Trưởng đơn vị"
          initialValue={record?.truongDonVi}
          rules={[...rules.required, ...rules.text, ...rules.length(300)]}
        >
          <Input placeholder="Trưởng đơn vị" />
        </Form.Item>

        <Form.Item
          name="soDienThoai"
          label="Số điện thoại"
          initialValue={record?.soDienThoai}
          rules={[...rules.required, ...rules.soDienThoai]}
        >
          <Input placeholder="Số điện thoại" />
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

export default FormDonVi;
