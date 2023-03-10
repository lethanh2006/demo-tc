import type { ChiTietThu } from '@/services/TaiChinh/Thu/ChiTietThu/typings';
import rules from '@/utils/rules';
import { Button, Card, Col, Form, Input, Row } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import TableDanhSachKhoanThu from './TableDanhSachKhoanThu';

const FormChiTietThu = () => {
  const [form] = Form.useForm();
  const { postModel, putChiTietThuModel, getModel, record, edit, setVisibleForm } =
    useModel('chitietthu');
  const [formSubmiting, setFormSubmiting] = useState(false);

  const onFinish = async (values: ChiTietThu.Record) => {
    if (formSubmiting) return;
    setFormSubmiting(true);

    const payload: any = {
      ...record,
      ...values,
    };

    payload.danhSachSanPham?.forEach((item: ChiTietThu.IThongTinSanPham, index: number) => {
      payload.danhSachSanPham[index].nguonThu = item?.nguonThu?._id;
      payload.danhSachSanPham[index].khoanThu = item?.khoanThu?._id;
      payload.danhSachSanPham[index].mucThu = item?.mucThu?._id;
    });

    if (edit) {
      putChiTietThuModel(record?.ma ?? '', payload)
        .then(() => {
          getModel();
        })
        .finally(() => setFormSubmiting(false));
    } else
      postModel(payload, getModel)
        .then()
        .finally(() => setFormSubmiting(false));
  };

  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Form onFinish={onFinish} form={form} layout="vertical">
        <Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
          <Col xs={12}>
            <Form.Item
              name={['khachHang', 'hoTen']}
              label="Họ và tên"
              rules={[...rules.required]}
              initialValue={record?.khachHang?.hoTen}
            >
              <Input placeholder="Họ và tên" />
            </Form.Item>
          </Col>
          <Col xs={12}>
            <Form.Item
              name={['khachHang', 'maKhachHang']}
              label="Mã sinh viên"
              rules={[...rules.required]}
              initialValue={record?.khachHang?.maKhachHang}
            >
              <Input placeholder="Mã sinh viên" />
            </Form.Item>
          </Col>
          <Col xs={12}>
            <Form.Item
              name={['khachHang', 'cmtCccd']}
              label="Số CCCD"
              rules={[...rules.CMND]}
              initialValue={record?.khachHang?.cmtCccd}
            >
              <Input placeholder="Số CCCD" />
            </Form.Item>
          </Col>
          <Col xs={12}>
            <Form.Item
              name={['khachHang', 'soDienThoai']}
              label="Số điện thoại"
              rules={[...rules.soDienThoai]}
              initialValue={record?.khachHang?.soDienThoai}
            >
              <Input placeholder="Số điện thoại" />
            </Form.Item>
          </Col>

          <Col xs={24}>
            <Form.Item
              name="danhSachSanPham"
              label="Chi tiết"
              rules={[...rules.required]}
              initialValue={record?.danhSachSanPham ?? []}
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
