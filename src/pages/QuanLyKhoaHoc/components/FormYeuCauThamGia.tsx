import { ETypeRequestThanhVien } from '@/utils/constants';
import { Button, Card, Form, Input } from 'antd';
import { useModel } from 'umi';

const FormYeuCauThamGia = (props: { type: ETypeRequestThanhVien; getData?: any }) => {
  const [form] = Form.useForm();

  const { setVisibleForm, sendRequestModel } = useModel('requestthanhvien');
  const { record } = useModel('congtrinhtrungten');
  const { record: recordCongTrinh } = useModel('khaibaonckh');

  return (
    <Card title={`Yêu cầu ${props.type}`}>
      <Form
        labelCol={{ span: 24 }}
        form={form}
        onFinish={(values) => {
          sendRequestModel(
            {
              ...values,
              type: props.type,
            },
            props.type === ETypeRequestThanhVien.THAM_GIA
              ? record?.id
              : recordCongTrinh?.khaiBaoNCKH._id,
            props?.getData,
          );
        }}
      >
        <Form.Item label="Ghi chú yêu cầu (nếu có)" name="yeuCau">
          <Input.TextArea placeholder="Nhập ghi chú" />
        </Form.Item>

        <Form.Item style={{ textAlign: 'center', marginBottom: 0, marginTop: 20 }}>
          <Button style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>

          <Button
            onClick={() => {
              setVisibleForm(false);
            }}
          >
            Đóng
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormYeuCauThamGia;
