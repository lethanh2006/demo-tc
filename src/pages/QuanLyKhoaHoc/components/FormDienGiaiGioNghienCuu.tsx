import rules from '@/utils/rules';
import { Button, Card, Form, Input, InputNumber } from 'antd';
import { useModel } from 'umi';

const FormDienGiaiGioNghienCuu = () => {
  const [form] = Form.useForm();
  const {
    recordDienGiaiGioNghienCuu,
    setVisibleFormDienGiaiGioNghienCuu,
    editDienGiaiGioNghienCuu,
    danhSachDienGiaiGioNghienCuu,
    setDanhSachDienGiaiGioNghienCuu,
  } = useModel('khaibaonckh');

  return (
    <Card title={editDienGiaiGioNghienCuu ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Form
        labelCol={{ span: 24 }}
        form={form}
        onFinish={async (values) => {
          const listDienGiaiTemp = [...danhSachDienGiaiGioNghienCuu];

          if (!editDienGiaiGioNghienCuu) {
            listDienGiaiTemp.push({ ...values });
          } else
            listDienGiaiTemp.splice(
              recordDienGiaiGioNghienCuu?.index ? recordDienGiaiGioNghienCuu.index - 1 : 0,
              1,
              {
                ...values,
              },
            );
          setDanhSachDienGiaiGioNghienCuu(listDienGiaiTemp);
          setVisibleFormDienGiaiGioNghienCuu(false);
        }}
      >
        <Form.Item
          name={['soGio']}
          label="Số giờ"
          rules={[...rules.required]}
          style={{ marginBottom: 6 }}
          initialValue={recordDienGiaiGioNghienCuu?.soGio}
        >
          <InputNumber placeholder="Số giờ" />
        </Form.Item>

        <Form.Item
          name={['congThucTinh']}
          label="Giải thích"
          rules={[...rules.required]}
          style={{ marginBottom: 6 }}
          initialValue={recordDienGiaiGioNghienCuu?.congThucTinh}
        >
          <Input.TextArea rows={3} placeholder="Giải thích" />
        </Form.Item>

        <Form.Item style={{ textAlign: 'center', marginBottom: 0, marginTop: 20 }}>
          <Button style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>

          <Button
            onClick={() => {
              setVisibleFormDienGiaiGioNghienCuu(false);
            }}
          >
            Đóng
          </Button>
        </Form.Item>
      </Form>{' '}
    </Card>
  );
};

export default FormDienGiaiGioNghienCuu;
