/* eslint-disable no-param-reassign */
import { EDinhKy, EThuocTinhLocKhoanThu, ThuocTinhLocKhoanThu } from '@/utils/constants';
import rules from '@/utils/rules';
import { Button, Card, Checkbox, Col, Form, Input, Row, Select } from 'antd';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const FormKhoanThu = () => {
  const [form] = Form.useForm();
  const { postModel, putModel, getModel, record, edit, loading, setVisibleForm, setLoading } =
    useModel('khoanthu');
  const [thuTheoDot, setThuTheoDot] = useState<boolean>(
    record?.thuTheoDot ? record?.thuTheoDot : false,
  );
  const { danhSach, getModel: getModelNguonThu } = useModel('nguonthu');

  const getData = () => {
    getModel(undefined, 'page', undefined, undefined);
  };

  const getListNguonThu = () => {
    getModelNguonThu(undefined, 'page', undefined, undefined);
  };

  useEffect(() => {
    getListNguonThu();
  }, []);

  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Form
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          setLoading(true);

          const payload = {
            ...record,
            ...values,
            thuTheoDot,
            // chua sua api, sau sua thi bo di 2 trường dưới ko cần
            donViKhoanThu: '',
            kichHoat: false,
          };
          console.log('🚀 ~ file: Form.tsx:35 ~ onFinish={ ~ payload:', payload);

          if (edit) {
            putModel(record?._id ?? '', payload, getData);
          } else postModel(payload, getData);
        }}
        form={form}
      >
        <Row gutter={[16, 0]}>
          <Col xs={24}>
            <Form.Item
              name="ten"
              label="Tên khoản thu"
              rules={[...rules.required, ...rules.text, ...rules.length(1000)]}
              initialValue={record?.ten}
            >
              <Input placeholder="Tên khoản thu" />
            </Form.Item>
          </Col>
          <Col xs={12}>
            <Form.Item
              name="ma"
              label="Mã khoản thu"
              rules={[...rules.required, ...rules.text, ...rules.length(1000)]}
              initialValue={record?.ma}
            >
              <Input placeholder="Mã khoản thu" />
            </Form.Item>
          </Col>
          <Col xs={12}>
            <Form.Item name="thuTheoDot" label=" " initialValue={record?.thuTheoDot}>
              <Checkbox
                onChange={(e) => {
                  setThuTheoDot(e.target.checked);
                }}
                checked={thuTheoDot}
              >
                Thu theo đợt
              </Checkbox>
            </Form.Item>
          </Col>
          <Col xs={24}>
            <Form.Item
              name="nguonThu"
              label="Nguồn thu"
              rules={[...rules.required, ...rules.text, ...rules.length(1000)]}
            >
              <Select placeholder="Nguồn thu" defaultValue={record?.nguonThu?.name}>
                {danhSach?.map((item) => (
                  <Select.Option key={item?.name} value={item?._id}>
                    {item?.name}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item initialValue={record?.dinhKy} name="dinhKy" label="Định kỳ">
              <Select placeholder="Định kỳ">
                {Object.keys(EDinhKy)?.map((item, index) => (
                  <Select.Option key={item} value={EDinhKy[item]}>
                    {`Theo ${EDinhKy[item].toLowerCase()}`}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
          <Col xs={24}>
            <Form.Item name="thuocTinhLoc" label="Đối tượng áp dụng" rules={[...rules.required]}>
              <Select
                mode="multiple"
                allowClear
                placeholder="Đối tượng áp dụng"
                defaultValue={
                  edit ? record?.thuocTinhLoc.map((item) => ThuocTinhLocKhoanThu[item]) : []
                }
              >
                {Object.keys(EThuocTinhLocKhoanThu)?.map((item, index) => (
                  <Select.Option key={item} value={EThuocTinhLocKhoanThu[item]}>
                    {ThuocTinhLocKhoanThu[EThuocTinhLocKhoanThu[item]]}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            {!edit ? 'Thêm mới' : 'Lưu'}
          </Button>
          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormKhoanThu;
