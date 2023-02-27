import rules from '@/utils/rules';
import { Button, Card, Form, Input, InputNumber, Spin } from 'antd';
import { useModel } from 'umi';

const FormDienBienLuong = (props: { recordDienBienLuong?: LyLichKhoaHoc.DienBienLuong }) => {
  const [form] = Form.useForm();

  const { setVisibleFormDienBienLuong, edit, loading, recordLyLich, setRecordLyLich } =
    useModel('lylichkhoahoc');

  return (
    <Card title={edit ? `Chỉnh sửa thông tin diễn biến lương` : 'Thêm thông tin diễn biến lương'}>
      <Spin spinning={loading}>
        <Form
          labelAlign="left"
          layout="horizontal"
          labelCol={{ span: 8 }}
          onFinish={async (values) => {
            const arrDienBienLuong = [...(recordLyLich?.dienBienLuong ?? [])];
            if (edit && props?.recordDienBienLuong) {
              arrDienBienLuong.splice(props.recordDienBienLuong?.index, 1, {
                ...props.recordDienBienLuong,
                ...values,
              });
            } else {
              arrDienBienLuong.push({ ...values, index: arrDienBienLuong.length });
            }
            setRecordLyLich({
              ...recordLyLich,
              dienBienLuong: arrDienBienLuong,
            } as LyLichKhoaHoc.Record);
            //console.log("record>>", recordLyLich)s
            setVisibleFormDienBienLuong(false);
          }}
          form={form}
        >
          <Form.Item
            name="thang"
            label="Tháng tính lương"
            initialValue={props?.recordDienBienLuong?.thang}
            rules={[...rules.required]}
            style={{ marginBottom: 20 }}
          >
            <InputNumber placeholder="Tháng tính lương" style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            name="nam"
            label="Năm tính lương"
            initialValue={props?.recordDienBienLuong?.nam}
            rules={[...rules.required]}
            style={{ marginBottom: 20 }}
          >
            <InputNumber placeholder="Năm tính lương" style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="maNgach"
            label="Mã ngạch"
            initialValue={props?.recordDienBienLuong?.maNgach}
            rules={[...rules.required, ...rules.ten]}
            style={{ marginBottom: 20 }}
          >
            <Input placeholder="Mã ngạch" />
          </Form.Item>

          <Form.Item
            name="heSoLuong"
            label="Hệ số lương"
            initialValue={props?.recordDienBienLuong?.heSoLuong}
            rules={[...rules.required]}
            style={{ marginBottom: 20 }}
          >
            <InputNumber placeholder="Hệ số lương" style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item style={{ float: 'right', marginBottom: 0 }}>
            <Button style={{ marginRight: 8 }} htmlType="submit" type="primary">
              Lưu
            </Button>
            <Button onClick={() => setVisibleFormDienBienLuong(false)}>Đóng</Button>
          </Form.Item>
        </Form>
      </Spin>
    </Card>
  );
};

export default FormDienBienLuong;
