import rules from '@/utils/rules';
import { Button, Card, Col, DatePicker, Form, Row, Select, Input, message } from 'antd';
import { useModel } from 'umi';
import moment from 'moment';

const FormEd = () => {
  const [form] = Form.useForm();
  const { TextArea } = Input;
  const {
    edit,
    setEdit,
    loading,
    record,
    setVisibleForm,
    putDotDangKyEdModel,
    postDotDangKyEdModel,
  } = useModel('dotdangkyed');
  return (
    <Card loading={loading} title={edit ? 'Chỉnh sửa ' : 'Thêm mới'}>
      <Form
        layout="vertical"
        form={form}
        onFinish={async (values) => {
          if (Number(moment(values.ngayKetThuc).diff(moment(values.ngayBatDau), 'minutes')) <= 0) {
            message.info('Thời gian kết thúc phải lớn hơn thời gian hiện tại!');
          } else {
            if (edit) {
              putDotDangKyEdModel(record._id, values);
              setEdit(false);
            } else {
              postDotDangKyEdModel(values);
            }
            setVisibleForm(false);
            form.resetFields();
          }
        }}
      >
        <Row gutter={[12, 12]}>
          <Col xs={24} md={24} lg={24} xl={24}>
            <Form.Item
              name="tenDot"
              label="Tên đợt"
              rules={[...rules.required, ...rules.text, ...rules.length(200)]}
              initialValue={record?.tenDot ?? ''}
            >
              <Input placeholder="Tên đợt" />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={[12, 12]}>
          <Col xs={24} md={24} lg={12} xl={12}>
            <Form.Item
              name="active"
              label="Trạng thái"
              rules={[...rules.required]}
              initialValue={record?.active}
            >
              <Select placeholder="Trạng thái hoạt động">
                <Select.Option value={true}>Hoạt động</Select.Option>
                <Select.Option value={false}>Không hoạt động</Select.Option>
              </Select>
            </Form.Item>
          </Col>

          <Col xs={24} md={24} lg={12} xl={12}>
            <Form.Item
              name="hinhThucDaoTaoId"
              label="Hình thức đào tạo"
              rules={[...rules.required]}
              initialValue={record?.hinhThucDaoTaoId}
            >
              <Select placeholder="Hình thức đào tạo">
                <Select.Option value={8}>Đại học chính quy</Select.Option>
                <Select.Option value={6}>Vừa học vừa làm</Select.Option>
                <Select.Option value={5}>Bồi dưỡng ngắn hạn</Select.Option>
                <Select.Option value={7}>Đại học từ xa</Select.Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={[12, 12]}>
          <Col xs={24} md={24} lg={12} xl={12}>
            <Form.Item
              name="ngayBatDau"
              label="Ngày bắt đầu"
              rules={[...rules.required, ...rules.sauHomNay]}
              initialValue={record?.ngayBatDau ? moment(record?.ngayBatDau) : undefined}
            >
              <DatePicker style={{ width: '100%' }} format="HH:mm DD-MM-YYYY" showTime />
            </Form.Item>
          </Col>
          <Col xs={24} md={24} lg={12} xl={12}>
            <Form.Item
              name="ngayKetThuc"
              label="Ngày kết thúc"
              rules={[...rules.required, ...rules.sauHomNay]}
              initialValue={record?.ngayKetThuc ? moment(record?.ngayKetThuc) : undefined}
            >
              <DatePicker style={{ width: '100%' }} format="HH:mm DD-MM-YYYY" showTime />
            </Form.Item>
          </Col>
        </Row>

        <Row>
          <Col xs={24} md={24} lg={24} xl={24}>
            <Form.Item
              name="moTa"
              label="Mô tả"
              rules={[...rules.required, ...rules.text, ...rules.length(5000)]}
              initialValue={record?.moTa ?? ''}
            >
              <TextArea placeholder="Mô tả" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item style={{ marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            {edit ? 'Cập nhật' : 'Tạo'}
          </Button>

          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormEd;
