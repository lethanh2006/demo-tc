import { ECourseED } from '@/utils/constants';
import rules from '@/utils/rules';
import { Form, Input, Row, Col, Select } from 'antd';

const BlockHocPhan = (props: { field: { name: number; key: number; isListField?: boolean } }) => {
  return (
    <div>
      <Row gutter={[12, 12]}>
        <Col xs={24} md={24} lg={12} xl={12}>
          <Form.Item
            style={{ marginBottom: 12 }}
            name={[props.field.name, 'tenHocPhan']}
            rules={[...rules.required]}
            label="Tên học phần"
          >
            <Select placeholder="Tên học phần">
              {Object.keys(ECourseED)?.map((item) => {
                return (
                  <Select.Option value={item} key={item}>
                    {ECourseED[item]}
                  </Select.Option>
                );
              })}
            </Select>
          </Form.Item>
        </Col>
        <Col xs={24} md={24} lg={12} xl={12}>
          <Form.Item
            style={{ marginBottom: 12 }}
            name={[props.field.name, 'nhomHocPhan']}
            rules={[...rules.required, ...rules.text]}
            label="Nhóm học phần"
          >
            <Input placeholder="Nhóm học phần" />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={[12, 12]}>
        <Col xs={24} md={24} lg={12} xl={12}>
          <Form.Item
            style={{ marginBottom: 12 }}
            name={[props.field.name, 'tenGiangVien']}
            rules={[...rules.required, ...rules.text]}
            label="Tên giảng viên"
          >
            <Input placeholder="Tên giảng viên" />
          </Form.Item>
        </Col>
        <Col xs={24} md={24} lg={12} xl={12}>
          <Form.Item
            style={{ marginBottom: 12 }}
            name={[props.field.name, 'maGiangVien']}
            rules={[...rules.required, ...rules.text]}
            label="Mã giảng viên"
          >
            <Input placeholder="Mã giảng viên" />
          </Form.Item>
        </Col>
      </Row>
    </div>
  );
};

export default BlockHocPhan;
