import rules from '@/utils/rules';
import { Button, Card, DatePicker, Form, Input, Spin } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';

const FormMuc13 = (props: { record?: LyLichKhoaHoc.Muc13 }) => {
  const [form] = Form.useForm();

  const { setVisibleFormMuc13, edit, loading, recordLyLich, setRecordLyLich } =
    useModel('lylichkhoahoc');

  return (
    <Card title={edit ? `Chỉnh sửa` : 'Thêm mới'}>
      <Spin spinning={loading}>
        <Form
          layout="horizontal"
          labelCol={{ span: 24 }}
          onFinish={async (values) => {
            const arrMuc13 = [...(recordLyLich?.muc13 ?? [])];
            if (edit && props?.record) {
              arrMuc13.splice(props.record?.index, 1, {
                ...props.record,
                ...values,
                thoiGianBatDau: values?.thoiGian?.[0],
                thoiGianKetThuc: values?.thoiGian?.[1],
                thoiGian: undefined,
              });
            } else {
              arrMuc13.push({
                ...values,
                thoiGianBatDau: values?.thoiGian?.[0],
                thoiGianKetThuc: values?.thoiGian?.[1],
                thoiGian: undefined,
                index: arrMuc13.length,
              });
            }
            setRecordLyLich({
              ...recordLyLich,
              muc13: arrMuc13,
            } as LyLichKhoaHoc.Record);
            setVisibleFormMuc13(false);
          }}
          form={form}
        >
          <Form.Item
            name="tenCongTrinh"
            label="Tên công trình"
            initialValue={props?.record?.tenCongTrinh}
            rules={[...rules.required, ...rules.text]}
            style={{ marginBottom: 20 }}
          >
            <Input.TextArea placeholder="Tên công trình" />
          </Form.Item>

          <Form.Item
            name="hinhThucQuyMo"
            label="Hình thức, quy mô, địa chỉ áp dụng"
            initialValue={props?.record?.hinhThucQuyMo}
            rules={[...rules.required]}
            style={{ marginBottom: 20 }}
          >
            <Input.TextArea placeholder="Hình thức, quy mô, địa chỉ áp dụng" />
          </Form.Item>

          <Form.Item
            name="thoiGian"
            label="Thời gian bắt đầu - kết thúc"
            initialValue={
              props.record
                ? [moment(props?.record?.thoiGianBatDau), moment(props?.record?.thoiGianKetThuc)]
                : undefined
            }
            rules={[...rules.required]}
            style={{ marginBottom: 20 }}
          >
            <DatePicker.RangePicker
              style={{ width: '100%' }}
              format={'DD/MM/YYYY'}
              placeholder={['Từ', 'đến']}
            />
          </Form.Item>

          <Form.Item style={{ float: 'right', marginBottom: 0 }}>
            <Button style={{ marginRight: 8 }} htmlType="submit" type="primary">
              Lưu
            </Button>
            <Button onClick={() => setVisibleFormMuc13(false)}>Đóng</Button>
          </Form.Item>
        </Form>
      </Spin>
    </Card>
  );
};

export default FormMuc13;
