import rules from '@/utils/rules';
import { Button, Card, Col, DatePicker, Form, Input, InputNumber, Row } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';

const FormTimelineDeCuong = (props: { type: 'NoiDungNghienCuu' | 'TimelineDeCuong' }) => {
  const [form] = Form.useForm();
  const model = useModel('detaikhcn');
  const setVisibleForm = model?.[`setVisibleForm${props.type}`];
  const setDanhSach = model?.[`setDanhSach${props.type}`];
  const danhSach = model?.[`danhSach${props.type}`];
  const record = model?.[`record${props.type}`];
  const edit = model?.[`edit${props.type}`];

  return (
    <Card title={`${edit ? 'Chỉnh sửa' : 'Thêm mới'}`}>
      <Form
        labelCol={{ span: 24 }}
        form={form}
        onFinish={async (values) => {
          const listCtvTemp = [...danhSach];
          const payload = {
            ...values,
            thoiGianThucHien: undefined,
            startDate: values?.thoiGianThucHien?.[0],
            endDate: values?.thoiGianThucHien?.[1],
          };
          if (!edit) {
            listCtvTemp.push(payload);
          } else
            listCtvTemp.splice(record?.index ? record.index : 0, 1, {
              ...record,
              ...payload,
            });
          setDanhSach(listCtvTemp);
          setVisibleForm(false);
        }}
      >
        <Row gutter={[0, 8]}>
          <Col xs={24}>
            {' '}
            <Form.Item
              initialValue={record?.noiDungTimeline}
              rules={[...rules.required, ...rules.text]}
              name="noiDungTimeline"
              label={props.type === 'NoiDungNghienCuu' ? 'Nội dung nghiên cứu' : 'Nội dung'}
            >
              <Input.TextArea placeholder="Nội dung" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            {' '}
            <Form.Item
              initialValue={edit ? [moment(record?.startDate), moment(record?.endDate)] : []}
              rules={[...rules.required]}
              name="thoiGianThucHien"
              label="Thời gian thực hiện"
            >
              <DatePicker.RangePicker format={'DD/MM/YYYY'} />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item
              initialValue={record?.kinhPhiDuKien}
              rules={[...rules.required]}
              name="kinhPhiDuKien"
              label="Kinh phí dự kiến"
            >
              <InputNumber
                style={{ width: '100%' }}
                formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                min={0}
                placeholder="Kinh phí dự kiến"
              />
            </Form.Item>
          </Col>
          <Col xs={24}>
            <Form.Item
              initialValue={record?.ketQuaDuKien}
              rules={[...rules.required]}
              name="ketQuaDuKien"
              label={props.type === 'NoiDungNghienCuu' ? 'Kết quả dự kiến' : 'Kết quả cần đạt'}
            >
              <Input.TextArea placeholder="Kết quả" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>

          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormTimelineDeCuong;
