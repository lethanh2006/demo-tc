import type { ChiTietThu } from '@/services/TaiChinh/Thu/ChiTietThu/typings';
import rules from '@/utils/rules';
import { Button, Card, Col, Form, Input, Row } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import TableDanhSachKhoanThu from './TableDanhSachKhoanThu';

const FormChiTietThu = () => {
  const [form] = Form.useForm();
  const { postModel, putModel, getModel, record, edit, setVisibleForm } = useModel('chitietthu');
  const [formSubmiting, setFormSubmiting] = useState(false);

  const onFinish = async (values: ChiTietThu.Record) => {
    if (formSubmiting) return;
    setFormSubmiting(true);

    const payload = {
      ...record,
      ...values,
    };

    if (edit) {
      putModel(record?._id ?? '', payload, getModel);
    } else postModel(payload, getModel);
  };

  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Form onFinish={onFinish} form={form} layout="vertical">
        <Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
          <Col xs={12}>
            <Form.Item
              name="hoVaTen"
              label="Họ và tên"
              rules={[...rules.required]}
              initialValue={record?.hoVaTen}
            >
              <Input placeholder="Họ và tên" />
            </Form.Item>
          </Col>

          <Col xs={24}>
            <Form.Item
              name="chiTietKhoanThu"
              label="Chi tiết"
              rules={[...rules.required]}
              initialValue={record?.chiTietKhoanThu ?? []}
            >
              <TableDanhSachKhoanThu />
            </Form.Item>
          </Col>
          <Col xs={24}>
            <Form.Item name="moTa" label="Mô tả" initialValue={record?.moTa}>
              <Input.TextArea rows={3} />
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
            {!edit ? 'Thêm chi tiết thu' : 'Lưu lại'}
          </Button>
          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormChiTietThu;
