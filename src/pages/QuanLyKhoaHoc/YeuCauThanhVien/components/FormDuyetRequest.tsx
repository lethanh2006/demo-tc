import { ETrangThaiDuyetThanhVien } from '@/utils/constants';
import rules from '@/utils/rules';
import { Button, Card, Form, Input, Select } from 'antd';
import { useModel } from 'umi';

const FormDuyetRequest = (props: { getData: any }) => {
  const [form] = Form.useForm();
  const { setVisibleFormDuyet, record, duyetRequestModel, loading } = useModel('requestthanhvien');

  return (
    <Card title="Duyệt yêu cầu">
      <Form
        labelCol={{ span: 24 }}
        form={form}
        onFinish={(values) => {
          if (record) duyetRequestModel(record.id, values, props.getData);
        }}
      >
        <Form.Item
          rules={[...rules.required]}
          name="ketQuaDuyet"
          initialValue={record?.trangThaiDuyetThanhVien ?? ETrangThaiDuyetThanhVien.CHUA_XU_LY}
          label={'Kết quả duyệt'}
        >
          <Select
            placeholder="Kết quả duyệt"
            options={Object.values(ETrangThaiDuyetThanhVien).map((item) => ({
              label: item,
              value: item,
            }))}
          />
        </Form.Item>
        <Form.Item
          initialValue={record?.lyDoDuyet}
          name={'lyDoDuyet'}
          label="Ghi chú duyệt (nếu có)"
        >
          <Input.TextArea placeholder="Nhập ghi chú" />
        </Form.Item>
        <Form.Item style={{ textAlign: 'center', marginBottom: 0, marginTop: 20 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>

          <Button
            onClick={() => {
              setVisibleFormDuyet(false);
            }}
          >
            Đóng
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormDuyetRequest;
