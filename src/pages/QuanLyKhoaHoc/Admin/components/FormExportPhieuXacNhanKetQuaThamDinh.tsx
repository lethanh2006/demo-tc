import rules from '@/utils/rules';
import { includes } from '@antv/util';
import { Button, Card, Col, Form, Input, Row, Select } from 'antd';
import { useModel } from 'umi';

const FormExportPhieuXacNhanKetQuaThamDinh = (props: { onCancel: any }) => {
  const [form] = Form.useForm();

  const { loading, exportPhieuXacNhanKetQuaThamDinhModel } = useModel('quanlykhoahoc');
  const { danhSach: danhSachDonVi } = useModel('donvi');

  return (
    <Card title="Xuất phiếu xác nhận kết quả thẩm định">
      <Form
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          exportPhieuXacNhanKetQuaThamDinhModel(values);
        }}
        form={form}
      >
        <Row style={{ marginBottom: 6 }} gutter={[20, 0]}>
          <Col xs={24} lg={12}>
            <Form.Item
              name="namKhaiBao"
              label="Năm khai báo"
              initialValue={new Date().getFullYear()}
              rules={[...rules.required, ...rules.number(2025, 2010)]}
              style={{ marginBottom: 6 }}
            >
              <Input placeholder="Năm" />
            </Form.Item>
          </Col>

          <Col xs={24} lg={12}>
            <Form.Item style={{ marginBottom: 6 }} name="maDonVi" label="Đơn vị">
              <Select
                filterOption={(value, option) => includes(option?.props.children, value)}
                showSearch
                allowClear
                placeholder="---Chọn đơn vị---"
              >
                {danhSachDonVi?.map((item: DonVi.Record) => (
                  <Select.Option key={item.ma_don_vi} value={item.ma_don_vi}>
                    {item.ten_don_vi}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Xuất Excel
          </Button>
          <Button onClick={() => props?.onCancel()}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormExportPhieuXacNhanKetQuaThamDinh;
