import rules from '@/utils/rules';
import { Button, Card, Form, Input, InputNumber, Spin } from 'antd';
import { useModel } from 'umi';

const FormMuc15 = (props: { record?: LyLichKhoaHoc.Muc15 }) => {
  const [form] = Form.useForm();

  const { setVisibleFormMuc15, edit, loading, recordLyLich, setRecordLyLich } =
    useModel('lylichkhoahoc');

  return (
    <Card title={edit ? `Chỉnh sửa` : 'Thêm mới'}>
      <Spin spinning={loading}>
        <Form
          layout="horizontal"
          labelCol={{ span: 24 }}
          onFinish={async (values) => {
            const arrMuc15 = [...(recordLyLich?.muc15 ?? [])];
            if (edit && props?.record) {
              arrMuc15.splice(props.record?.index, 1, {
                ...props.record,
                ...values,
              });
            } else {
              arrMuc15.push({ ...values, index: arrMuc15.length });
            }
            setRecordLyLich({
              ...recordLyLich,
              muc15: arrMuc15,
            } as LyLichKhoaHoc.Record);
            setVisibleFormMuc15(false);
          }}
          form={form}
        >
          <Form.Item
            name="hinhThucVaNoiDung"
            label="Hình thức và nội dung giải thưởng"
            initialValue={props?.record?.hinhThucVaNoiDung}
            rules={[...rules.required, ...rules.text]}
            style={{ marginBottom: 20 }}
          >
            <Input.TextArea placeholder="Hình thức và nội dung giải thưởng" />
          </Form.Item>

          <Form.Item
            name="namTangThuong"
            label="Năm tặng thưởng"
            initialValue={props?.record?.namTangThuong}
            rules={[...rules.required]}
            style={{ marginBottom: 20 }}
          >
            <InputNumber
              style={{ width: '100%' }}
              min={1950}
              max={new Date().getFullYear()}
              placeholder="Năm tặng thưởng"
            />
          </Form.Item>

          <Form.Item style={{ float: 'right', marginBottom: 0 }}>
            <Button style={{ marginRight: 8 }} htmlType="submit" type="primary">
              Lưu
            </Button>
            <Button onClick={() => setVisibleFormMuc15(false)}>Đóng</Button>
          </Form.Item>
        </Form>
      </Spin>
    </Card>
  );
};

export default FormMuc15;
