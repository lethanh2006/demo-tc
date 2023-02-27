import rules from '@/utils/rules';
import { Button, Card, Form, Input, InputNumber, Spin } from 'antd';
import { useModel } from 'umi';

const FormQuaTrinhCongTac = (props: { recordQuaTrinh?: LyLichKhoaHoc.QuaTrinhCongTac }) => {
  const [form] = Form.useForm();

  const { setVisibleFormQuaTrinhCongTac, edit, loading, recordLyLich, setRecordLyLich } =
    useModel('lylichkhoahoc');

  return (
    <Card title={edit ? `Chỉnh sửa thông tin công tác` : 'Thêm thông tin công tác'}>
      <Spin spinning={loading}>
        <Form
          labelAlign="left"
          layout="horizontal"
          labelCol={{ span: 8 }}
          onFinish={async (values) => {
            const arrQuaTrinhCongTac = [...(recordLyLich?.quaTrinhCongTac ?? [])];
            if (edit && props?.recordQuaTrinh) {
              arrQuaTrinhCongTac.splice(props.recordQuaTrinh?.index, 1, {
                ...props.recordQuaTrinh,
                ...values,
              });
            } else {
              arrQuaTrinhCongTac.push({ ...values, index: arrQuaTrinhCongTac.length });
            }
            setRecordLyLich({
              ...recordLyLich,
              quaTrinhCongTac: arrQuaTrinhCongTac,
            } as LyLichKhoaHoc.Record);
            setVisibleFormQuaTrinhCongTac(false);
          }}
          form={form}
        >
          <Form.Item
            name="tuNam"
            label="Công tác từ năm"
            initialValue={props?.recordQuaTrinh?.tuNam}
            rules={[...rules.required]}
            style={{ marginBottom: 20 }}
          >
            <InputNumber placeholder="Từ năm" style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            name="denNam"
            label="Công tác đến năm"
            initialValue={props?.recordQuaTrinh?.denNam}
            rules={[...rules.required]}
            style={{ marginBottom: 20 }}
          >
            <InputNumber placeholder="Đến năm" style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="viTriCongTac"
            label="Vị trí công tác"
            initialValue={props?.recordQuaTrinh?.viTriCongTac}
            rules={[...rules.required, ...rules.ten]}
            style={{ marginBottom: 20 }}
          >
            <Input placeholder="Vị trí công tác" />
          </Form.Item>

          <Form.Item
            name="toChucCongTac"
            label="Tổ chức công tác"
            initialValue={props?.recordQuaTrinh?.toChucCongTac}
            rules={[...rules.required, ...rules.ten]}
            style={{ marginBottom: 20 }}
          >
            <Input placeholder="Tổ chức công tác" />
          </Form.Item>

          <Form.Item
            name="diaChiToChuc"
            label="Địa chỉ tổ chức"
            initialValue={props?.recordQuaTrinh?.diaChiToChuc}
            rules={[...rules.required, ...rules.ten]}
            style={{ marginBottom: 20 }}
          >
            <Input placeholder="Địa chỉ tổ chức" />
          </Form.Item>

          <Form.Item style={{ float: 'right', marginBottom: 0 }}>
            <Button style={{ marginRight: 8 }} htmlType="submit" type="primary">
              Lưu
            </Button>
            <Button onClick={() => setVisibleFormQuaTrinhCongTac(false)}>Đóng</Button>
          </Form.Item>
        </Form>
      </Spin>
    </Card>
  );
};

export default FormQuaTrinhCongTac;
