import rules from '@/utils/rules';
import { Button, Card, Col, Form, Input, InputNumber, Row } from 'antd';
import { useModel } from 'umi';

const FormDonViPhoiHop = () => {
  const [form] = Form.useForm();

  const {
    recordDonViPhoiHop,
    setVisibleFormDonViPhoiHop,
    editDonViPhoiHop,
    danhSachDonViPhoiHop,
    setDanhSachDonViPhoiHop,
  } = useModel('khaibaonckh');

  return (
    <Card title={editDonViPhoiHop ? 'Chỉnh sửa đơn vị phối hợp' : 'Thêm mới đơn vị phối hợp'}>
      <Form
        labelCol={{ span: 24 }}
        form={form}
        onFinish={async (values) => {
          const listDonViPhoiHopTemp = [...danhSachDonViPhoiHop];
          if (!editDonViPhoiHop) {
            listDonViPhoiHopTemp.push({ ...values });
          } else
            listDonViPhoiHopTemp.splice(
              recordDonViPhoiHop?.index ? recordDonViPhoiHop.index - 1 : 0,
              1,
              {
                ...values,
              },
            );
          setDanhSachDonViPhoiHop(listDonViPhoiHopTemp);
          setVisibleFormDonViPhoiHop(false);
        }}
      >
        <Form.Item
          name={['tenDonVi']}
          label="Tên đơn vị"
          rules={[...rules.required]}
          style={{ marginBottom: 6 }}
          initialValue={recordDonViPhoiHop?.tenDonVi}
        >
          <Input placeholder="Tên đơn vị" />
        </Form.Item>
        <Form.Item
          style={{ marginBottom: 6 }}
          name={['diaChi']}
          label="Địa chỉ"
          rules={[...rules.required]}
          initialValue={recordDonViPhoiHop?.diaChi}
        >
          <Input.TextArea rows={2} placeholder="Địa chỉ" />
        </Form.Item>
        <Row gutter={[10, 0]}>
          <Col xs={24} sm={12}>
            {' '}
            <Form.Item
              style={{ marginBottom: 6 }}
              name={['soDienThoai']}
              label="Số điện thoại"
              initialValue={recordDonViPhoiHop?.soDienThoai}
              rules={[...rules.soDienThoai]}
            >
              <Input placeholder="Số điện thoại" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item
              initialValue={recordDonViPhoiHop?.email}
              style={{ marginBottom: 6 }}
              name={['email']}
              label="Email"
              rules={[...rules.email]}
            >
              <Input placeholder="Email" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            {' '}
            <Form.Item
              initialValue={recordDonViPhoiHop?.kinhPhi?.giaTien}
              name={['kinhPhi', 'giaTien']}
              label="Tổng kinh phí"
              style={{ marginBottom: 6 }}
            >
              <InputNumber
                formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                style={{ width: '100%' }}
                placeholder="Số tiền"
                max={10000000000}
                min={0}
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            {' '}
            <Form.Item
              initialValue={recordDonViPhoiHop?.kinhPhi?.menhGia}
              style={{ marginBottom: 6 }}
              name={['kinhPhi', 'menhGia']}
              label="Đơn vị tiền"
            >
              <Input placeholder="Đồng, Ngoại tệ (ghi rõ)" />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item
          style={{ marginBottom: 6 }}
          name={['nguonLucPhoiHopKhac']}
          label="Các nguồn lực phối hợp khác"
          initialValue={recordDonViPhoiHop?.nguonLucPhoiHopKhac}
        >
          <Input.TextArea rows={2} placeholder="Ghi rõ nếu có" />
        </Form.Item>

        <Form.Item style={{ textAlign: 'center', marginBottom: 0, marginTop: 20 }}>
          <Button style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>

          <Button
            onClick={() => {
              setVisibleFormDonViPhoiHop(false);
            }}
          >
            Đóng
          </Button>
        </Form.Item>
      </Form>{' '}
    </Card>
  );
};

export default FormDonViPhoiHop;
