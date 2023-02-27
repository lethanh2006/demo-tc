import rules from '@/utils/rules';
import { Button, Form, Input, InputNumber } from 'antd';
import { useModel } from 'umi';
import TableDienGiaiGioNghienCuu from './TableDienGiaiGioNghienCuu';

const FormGioNghienCuuKhaiBao = (props: { onCancel: any }) => {
  const {
    recordGioNghienCuuKhaiBao,
    danhSachGioNghienCuuKhaiBao,
    danhSachDienGiaiGioNghienCuu,
    setDanhSachGioNghienCuuKhaiBao,
  } = useModel('khaibaonckh');
  const [form] = Form.useForm();
  return (
    <Form
      form={form}
      onFinish={(val) => {
        if (!recordGioNghienCuuKhaiBao) return;
        const danhSachTemp = [...danhSachGioNghienCuuKhaiBao];
        danhSachTemp.splice(recordGioNghienCuuKhaiBao?.index - 1, 1, {
          ...recordGioNghienCuuKhaiBao,
          ...val,
          gioNCKH: danhSachDienGiaiGioNghienCuu,
        });
        setDanhSachGioNghienCuuKhaiBao(danhSachTemp);
        props.onCancel();
      }}
      labelCol={{ xs: 24, sm: 24, md: 4, lg: 4, xl: 4, xxl: 4 }}
      labelAlign="left"
    >
      <Form.Item
        initialValue={recordGioNghienCuuKhaiBao?.tongGio?.soGio}
        rules={[...rules.required]}
        label="Số giờ quy đổi"
        name={['tongGio', 'soGio']}
      >
        <InputNumber placeholder="Số giờ" min={0} max={1000000} />
      </Form.Item>
      <Form.Item
        initialValue={recordGioNghienCuuKhaiBao?.tongGio?.congThucTinh}
        rules={[...rules.text, ...rules.length(300)]}
        label="Ghi chú số giờ"
        name={['tongGio', 'congThucTinh']}
      >
        <Input.TextArea rows={3} placeholder="Nhập ghi chú" />
      </Form.Item>
      <div>Diễn giải chi tiết</div>
      <TableDienGiaiGioNghienCuu mode="edit" />
      <br />

      <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
        <Button style={{ marginRight: 8 }} htmlType="submit" type="primary">
          Lưu
        </Button>
        <Button
          onClick={() => {
            props.onCancel();
          }}
        >
          Đóng
        </Button>
      </Form.Item>
    </Form>
  );
};

export default FormGioNghienCuuKhaiBao;
