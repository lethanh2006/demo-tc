import type { ChiTietThu } from '@/services/TaiChinh/Thu/ChiTietThu/typings';
import rules from '@/utils/rules';
import { Button, Card, Col, Form, Input, Row } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';
import TableDanhSachKhoanThu from './TableDanhSachKhoanThu';
import { resetFieldsForm } from '@/utils/utils';

const FormChiTietThu = (props: any) => {
  const [form] = Form.useForm();
  const {
    postModel,
    putModel,
    getModel,
    record,
    edit,
    setVisibleForm,
    formSubmiting,
    visibleForm,
  } = useModel('chitietthu');
  const title: string = props.title;

  useEffect(() => {
    if (!visibleForm) resetFieldsForm(form);
    else if (record?._id) form.setFieldsValue(record);
  }, [record?._id, visibleForm]);

  const onFinish = async (values: ChiTietThu.Record) => {
    const payload: any = {
      ...record,
      ...values,
    };

    payload.danhSachSanPham?.forEach((item: ChiTietThu.IThongTinSanPham, index: number) => {
      payload.danhSachSanPham[index].nguonThu = item?.nguonThu?._id;
      payload.danhSachSanPham[index].khoanThu = item?.productId;
      payload.danhSachSanPham[index].mucThu = item?.priceId;
    });

    if (edit) {
      putModel(record?.code ?? '', payload)
        .then()
        .catch((er) => console.log(er));
    } else
      postModel(payload, getModel)
        .then()
        .catch((er) => console.log(er));
  };

  return (
    <Card title={`${edit ? 'Chỉnh sửa' : 'Thêm mới'} ${title?.toLowerCase()}`}>
      <Form onFinish={onFinish} form={form} layout="vertical">
        <Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
          <Col xs={12}>
            <Form.Item name={['khachHang', 'hoTen']} label="Họ và tên" rules={[...rules.required]}>
              <Input placeholder="Họ và tên" />
            </Form.Item>
          </Col>
          <Col xs={12}>
            <Form.Item
              name={['khachHang', 'maDinhDanh']}
              label="Mã định danh"
              rules={[...rules.required]}
            >
              <Input placeholder="Mã định danh" />
            </Form.Item>
          </Col>
          <Col xs={12}>
            <Form.Item name={['khachHang', 'email']} label="Địa chỉ email" rules={[...rules.email]}>
              <Input placeholder="Địa chỉ email" />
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
              <TableDanhSachKhoanThu />
            </Form.Item>
          </Col>
          <Col xs={24}>
            <Form.Item name="moTa" label="Mô tả">
              <Input.TextArea rows={3} />
            </Form.Item>
          </Col>
        </Row>

        <div className="form-footer">
          <Button loading={formSubmiting} htmlType="submit" type="primary">
            {!edit ? 'Thêm mới ' : 'Lưu lại'}
          </Button>
          <Button onClick={() => setVisibleForm(false)}>Hủy</Button>
        </div>
      </Form>
    </Card>
  );
};

export default FormChiTietThu;
