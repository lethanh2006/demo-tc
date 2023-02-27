import rules from '@/utils/rules';
import { Button, Form, Select } from 'antd';
import { useModel } from 'umi';

const FormExportQuyetDinhGiao = (props: { onCancel: any }) => {
  const [form] = Form.useForm();
  const { exportAllQuyetDinhGiaoByDotByMaDonViModel, loading } = useModel('detaikhcn');
  const { danhSach } = useModel('donvi');
  const { record: recordDot } = useModel('dotdangkydetaikhoahoc');
  return (
    <Form
      labelCol={{ span: 4 }}
      labelAlign="left"
      form={form}
      onFinish={async (values) => {
        exportAllQuyetDinhGiaoByDotByMaDonViModel(recordDot?._id ?? '', values.maDonVi);
        props?.onCancel();
      }}
    >
      <Form.Item rules={[...rules.required]} name="maDonVi" label="Đơn vị">
        <Select
          placeholder="Chọn đơn vị"
          options={danhSach.map((item) => ({
            label: `${item.ma_don_vi} - ${item.ten_don_vi}`,
            value: item.ma_don_vi,
          }))}
        />
      </Form.Item>
      <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
        <Button style={{ marginRight: 8 }} htmlType="submit" type="primary">
          Xuất đanh sách
        </Button>

        <Button loading={loading} onClick={() => props.onCancel()}>
          Đóng
        </Button>
      </Form.Item>
    </Form>
  );
};

export default FormExportQuyetDinhGiao;
