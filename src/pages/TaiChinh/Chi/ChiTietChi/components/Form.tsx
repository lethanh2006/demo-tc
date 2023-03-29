import type { ChiTietChi } from '@/services/TaiChinh/Chi/ChiTietChi/typings';
import rules from '@/utils/rules';
import { Button, Card, Col, Form, Input, Row } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import TableDanhSachKhoanChi from './TableDanhSachKhoanChi';

const FormChiTietChi = () => {
  const [form] = Form.useForm();
  const { postModel, putChiTietChiModel, getModel, record, edit, setVisibleForm } =
    useModel('chitietchi');
  const [formSubmiting, setFormSubmiting] = useState(false);

  useEffect(() => {
    if (record?._id) form.setFieldsValue(record);
    else form.resetFields();
  }, [record?._id]);

  const onFinish = async (values: ChiTietChi.Record) => {
    if (formSubmiting) return;
    setFormSubmiting(true);

    const payload: any = {
      ...record,
      ...values,
    };

    payload.danhSachSanPham?.forEach((item: ChiTietChi.IThongTinSanPham, index: number) => {
      payload.danhSachSanPham[index].nguonChi = item?.nguonChi?._id;
      payload.danhSachSanPham[index].khoanChi = item?.khoanChi?._id;
      payload.danhSachSanPham[index].mucChi = item?.mucChi?._id;
    });

    if (edit) {
      putChiTietChiModel(record?.ma ?? '', payload)
        .then(() => {
          getModel();
        })
        .finally(() => setFormSubmiting(false));
    } else
      postModel(payload, getModel)
        .then(() => form.resetFields())
        .finally(() => setFormSubmiting(false));
  };

  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Form onFinish={onFinish} form={form} layout="vertical">
        <Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
          <Col xs={12}>
            <Form.Item name={['khachHang', 'hoTen']} label="Họ và tên" rules={[...rules.required]}>
              <Input placeholder="Họ và tên" />
            </Form.Item>
          </Col>
          <Col xs={12}>
            <Form.Item
              name={['khachHang', 'maKhachHang']}
              label="Mã sinh viên"
              rules={[...rules.required]}
            >
              <Input placeholder="Mã sinh viên" />
            </Form.Item>
          </Col>
          <Col xs={12}>
            <Form.Item name={['khachHang', 'cmtCccd']} label="Số CCCD" rules={[...rules.CMND]}>
              <Input placeholder="Số CCCD" />
            </Form.Item>
          </Col>
          <Col xs={12}>
            <Form.Item
              name={['khachHang', 'soDienThoai']}
              label="Số điện thoại"
              rules={[...rules.soDienThoai]}
            >
              <Input placeholder="Số điện thoại" />
            </Form.Item>
          </Col>

          <Col xs={24}>
            <Form.Item name="danhSachSanPham" label="Chi tiết" rules={[...rules.required]}>
              <TableDanhSachKhoanChi />
            </Form.Item>
          </Col>
          <Col xs={24}>
            <Form.Item name="moTa" label="Mô tả">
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
            {!edit ? 'Thêm chi tiết chi' : 'Lưu lại'}
          </Button>
          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormChiTietChi;
