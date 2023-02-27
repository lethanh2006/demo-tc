import { EDangSanPham, MapKeyDangSanPham } from '@/utils/constants';
import rules from '@/utils/rules';
import { Button, Card, Col, Form, Input, InputNumber, Row, Select, Tooltip } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';

const FormSanPhamDeCuong = () => {
  const [form] = Form.useForm();
  const {
    setVisibleFormSanPhamDeCuong,
    recordSanPhamDeCuong,
    danhSachSanPhamDeCuong,
    setDanhSachSanPhamDeCuong,
    editSanPhamDeCuong,
  } = useModel('detaikhcn');
  const [dangSanPham, setDangSanPham] = useState<EDangSanPham | undefined>(
    recordSanPhamDeCuong?.dangSanPham,
  );
  return (
    <Card title={`${editSanPhamDeCuong ? 'Chỉnh sửa' : 'Thêm mới'} sản phẩm`}>
      <Form
        labelCol={{ span: 24 }}
        form={form}
        onFinish={async (values) => {
          const listCtvTemp = [...danhSachSanPhamDeCuong];
          if (!editSanPhamDeCuong) {
            listCtvTemp.push(values);
          } else
            listCtvTemp.splice(recordSanPhamDeCuong?.index ? recordSanPhamDeCuong.index : 0, 1, {
              ...recordSanPhamDeCuong,
              ...values,
            });
          setDanhSachSanPhamDeCuong(listCtvTemp);
          setVisibleFormSanPhamDeCuong(false);
        }}
      >
        <Row gutter={[8, 0]}>
          <Col xs={24}>
            {' '}
            <Form.Item
              initialValue={recordSanPhamDeCuong?.dangSanPham}
              rules={[...rules.required]}
              name="dangSanPham"
              label="Dạng sản phẩm"
            >
              <Select onChange={(val) => setDangSanPham(val)} placeholder="Dạng sản phẩm">
                {Object.values(EDangSanPham).map((item) => (
                  <Select.Option key={item} value={item}>
                    <Tooltip title={MapKeyDangSanPham[item]}>{MapKeyDangSanPham[item]}</Tooltip>
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
          <Col xs={24}>
            <Form.Item
              initialValue={recordSanPhamDeCuong?.tenSanPham}
              rules={[...rules.required, ...rules.text]}
              name="tenSanPham"
              label={
                dangSanPham === EDangSanPham.DANG_SAN_PHAM_I
                  ? 'Tên sản phẩm và chỉ tiêu chất lượng'
                  : 'Tên sản phẩm'
              }
            >
              <Input.TextArea
                placeholder={
                  dangSanPham === EDangSanPham.DANG_SAN_PHAM_I
                    ? 'Tên sản phẩm và chỉ tiêu chất lượng'
                    : 'Tên sản phẩm'
                }
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            {' '}
            <Form.Item
              initialValue={recordSanPhamDeCuong?.soLuong}
              // rules={[...rules.required]}
              name="soLuong"
              label="Số lượng"
            >
              <InputNumber style={{ width: '100%' }} min={1} max={1000000} placeholder="Số lượng" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            {' '}
            <Form.Item
              initialValue={recordSanPhamDeCuong?.donViTinh}
              rules={[...rules.text]}
              name="donViTinh"
              label="Đơn vị tính"
            >
              <Input placeholder="Đơn vị tính" />
            </Form.Item>
          </Col>

          {dangSanPham === EDangSanPham.DANG_SAN_PHAM_I && (
            <Col xs={24}>
              <Form.Item
                initialValue={recordSanPhamDeCuong?.mucChatLuongCanDatLoai1}
                rules={[...rules.required, ...rules.text]}
                name="mucChatLuongCanDatLoai1"
                label="Mức chất lượng cần đạt"
              >
                <Input.TextArea placeholder="Mức chất lượng cần đạt" />
              </Form.Item>
              <Form.Item
                initialValue={recordSanPhamDeCuong?.mucChatLuongThamKhaoLoai1}
                rules={[...rules.required, ...rules.text]}
                name="mucChatLuongThamKhaoLoai1"
                label="Mức chất lượng tham khảo"
              >
                <Input.TextArea placeholder="Mức chất lượng tham khảo" />
              </Form.Item>
            </Col>
          )}
          {dangSanPham &&
            [EDangSanPham.DANG_SAN_PHAM_II, EDangSanPham.DANG_SAN_PHAM_III].includes(
              dangSanPham,
            ) && (
              <Col xs={24}>
                {' '}
                <Form.Item
                  initialValue={recordSanPhamDeCuong?.yeuCauLoai23}
                  rules={[...rules.required, ...rules.text]}
                  name="yeuCauLoai23"
                  label="Yêu cầu cụ thể cần đạt"
                >
                  <Input.TextArea placeholder="Yêu cầu cụ thể cần đạt" />
                </Form.Item>
              </Col>
            )}
          <Col xs={24}>
            <Form.Item
              initialValue={recordSanPhamDeCuong?.chuThichKetQua}
              rules={[...rules.text]}
              name="chuThichKetQua"
              label="Chú thích kết quả sản phẩm (nếu có)"
            >
              <Input.TextArea placeholder="Chú thích kết quả sản phẩm" />
            </Form.Item>
          </Col>
          <Col xs={24}>
            <Form.Item
              initialValue={recordSanPhamDeCuong?.chuThichYeuCau}
              rules={[...rules.text]}
              name="chuThichYeuCau"
              label="Chú thích yêu cầu đối với sản phẩm (nếu có)"
            >
              <Input.TextArea placeholder="Chú thích yêu cầu đối với sản phẩm" />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>

          <Button onClick={() => setVisibleFormSanPhamDeCuong(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormSanPhamDeCuong;
