import rules from '@/utils/rules';
import { Button, Card, Form, Input, InputNumber } from 'antd';
import { useModel } from 'umi';

const FormDuToanKinhPhi = () => {
  const [form] = Form.useForm();
  const {
    setVisibleFormDuToanKinhPhi,
    recordDuToanKinhPhi,
    danhSachDuToanKinhPhi,
    setDanhSachDuToanKinhPhi,
    editDuToanKinhPhi,
  } = useModel('detaikhcn');

  return (
    <Card title={`${editDuToanKinhPhi ? 'Chỉnh sửa' : 'Thêm mới'} dự toán kinh phí`}>
      <Form
        labelCol={{ span: 24 }}
        form={form}
        onFinish={async (values) => {
          const listCtvTemp = [...danhSachDuToanKinhPhi];
          if (!editDuToanKinhPhi) {
            listCtvTemp.push(values);
          } else
            listCtvTemp.splice(recordDuToanKinhPhi?.index ? recordDuToanKinhPhi.index : 0, 1, {
              ...recordDuToanKinhPhi,
              ...values,
            });
          setDanhSachDuToanKinhPhi(listCtvTemp);
          setVisibleFormDuToanKinhPhi(false);
        }}
      >
        <Form.Item
          initialValue={recordDuToanKinhPhi?.noiDungKhoanChi}
          rules={[...rules.required, ...rules.text]}
          name="noiDungKhoanChi"
          label="Nội dung khoản chi"
        >
          <Input.TextArea placeholder="Nội dung khoản chi" />
        </Form.Item>

        <Form.Item
          initialValue={recordDuToanKinhPhi?.thanhTien}
          rules={[...rules.required]}
          name="thanhTien"
          label="Thành tiền (VNĐ)"
        >
          <InputNumber
            style={{ width: '100%' }}
            formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            min={0}
            placeholder="Thành tiền"
          />
        </Form.Item>

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>

          <Button onClick={() => setVisibleFormDuToanKinhPhi(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormDuToanKinhPhi;
