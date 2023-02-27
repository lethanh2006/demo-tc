import rules from '@/utils/rules';
import { Button, Card, Form, Input, InputNumber, Spin } from 'antd';
import { useModel } from 'umi';

const FormMuc12 = (props: { record?: LyLichKhoaHoc.Muc12 }) => {
  const [form] = Form.useForm();

  const { setVisibleFormMuc12, edit, loading, recordLyLich, setRecordLyLich } =
    useModel('lylichkhoahoc');

  return (
    <Card title={edit ? `Chỉnh sửa` : 'Thêm mới'}>
      <Spin spinning={loading}>
        <Form
          layout="horizontal"
          labelCol={{ span: 24 }}
          onFinish={async (values) => {
            const arrMuc12 = [...(recordLyLich?.muc12 ?? [])];
            if (edit && props?.record) {
              arrMuc12.splice(props.record?.index, 1, {
                ...props.record,
                ...values,
              });
            } else {
              arrMuc12.push({ ...values, index: arrMuc12.length });
            }
            setRecordLyLich({
              ...recordLyLich,
              muc12: arrMuc12,
            } as LyLichKhoaHoc.Record);
            setVisibleFormMuc12(false);
          }}
          form={form}
        >
          <Form.Item
            name="tenVaNoiDung"
            label="Tên và nội dung văn bằng"
            initialValue={props?.record?.tenVaNoiDung}
            rules={[...rules.required, ...rules.text]}
            style={{ marginBottom: 20 }}
          >
            <Input.TextArea placeholder="Tên và nội dung văn bằng" />
          </Form.Item>

          <Form.Item
            name="namCap"
            label="Năm cấp"
            initialValue={props?.record?.namCap}
            rules={[...rules.required]}
            style={{ marginBottom: 20 }}
          >
            <InputNumber min={1950} max={new Date().getFullYear()} placeholder="Năm cấp" />
          </Form.Item>

          <Form.Item style={{ float: 'right', marginBottom: 0 }}>
            <Button style={{ marginRight: 8 }} htmlType="submit" type="primary">
              Lưu
            </Button>
            <Button onClick={() => setVisibleFormMuc12(false)}>Đóng</Button>
          </Form.Item>
        </Form>
      </Spin>
    </Card>
  );
};

export default FormMuc12;
