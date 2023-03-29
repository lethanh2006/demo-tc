import { QuyMacDinh } from '@/services/TaiChinh/constant';
import rules from '@/utils/rules';
import { inputFormat, inputParse } from '@/utils/utils';
import { AutoComplete, Button, Card, Col, Form, Input, InputNumber, Row, Select } from 'antd';
import _ from 'lodash';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const FormQuy = () => {
  const [form] = Form.useForm();
  const { record, setVisibleForm, edit, postModel, putModel, getModel } = useModel('quytaichinh');
  const [formSubmiting, setFormSubmiting] = useState(false);

  useEffect(() => {
    if (record?._id) form.setFieldsValue(record);
    else {
      form.resetFields();
      form.setFieldsValue({ namTaiChinh: moment().year() });
    }
  }, [record?._id]);

  const onFinish = async (values: QuyTaiChinh.Record) => {
    if (formSubmiting) return;
    setFormSubmiting(true);

    const payload = {
      ...record,
      ...values,
    };

    if (edit) {
      putModel(record?._id ?? '', payload, getModel)
        .then()
        .finally(() => setFormSubmiting(false));
    } else
      postModel(payload, getModel)
        .then(() => form.resetFields())
        .finally(() => setFormSubmiting(false));
  };

  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Form onFinish={onFinish} form={form} layout="vertical">
        <Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
          <Col xs={24}>
            <Form.Item
              name="maKhoanTrichLapQuy"
              label="Mã khoản trích lập quỹ"
              rules={[...rules.required, ...rules.text, ...rules.length(20)]}
            >
              <AutoComplete
                options={Object.entries(QuyMacDinh).map(([value, title]) => ({
                  value,
                  label: value + ' - ' + title,
                  title,
                }))}
                onSelect={(val, option) => form.setFieldsValue({ tenKhoanTrichQuy: option.title })}
                placeholder="Mã khoản trích lập quỹ"
              />
            </Form.Item>
          </Col>
          <Col xs={24}>
            <Form.Item
              name="tenKhoanTrichQuy"
              label="Tên khoản trích lập quỹ"
              rules={[...rules.required, ...rules.text, ...rules.length(250)]}
            >
              <Input placeholder="Tên khoản trích lập quỹ" />
            </Form.Item>
          </Col>

          <Col xs={12}>
            <Form.Item name="namTaiChinh" label="Năm tài chính" rules={[...rules.required]}>
              <Select
                placeholder="Chọn năm tài chính"
                options={_.range(2023, 2033).map((item) => ({
                  key: item,
                  value: item,
                  label: item,
                }))}
                optionFilterProp="label"
              />
            </Form.Item>
          </Col>
          <Col xs={12}>
            <Form.Item name="soTienQuy" label="Số tiền" rules={[...rules.required]}>
              <InputNumber
                placeholder="Số tiền"
                min={0}
                // addonAfter={selectAfter}
                style={{ width: '100%' }}
                formatter={inputFormat}
                parser={inputParse}
              />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button
            loading={formSubmiting}
            style={{ marginRight: 8 }}
            htmlType="submit"
            type="primary"
          >
            {!edit ? 'Thêm mới quỹ' : 'Lưu lại'}
          </Button>
          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormQuy;
