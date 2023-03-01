import { EDinhKy, EThuocTinhLocKhoanThu, ThuocTinhLocKhoanThu } from '@/services/TaiChinh/constant';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import rules from '@/utils/rules';
import { Button, Card, Checkbox, Col, Form, Input, Row, Select } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const FormKhoanThu = () => {
  const [form] = Form.useForm();
  const { postModel, putModel, getModel, record, edit, setVisibleForm } = useModel('khoanthu');
  const [thuTheoDot, setThuTheoDot] = useState<boolean>(
    record?.thuTheoDot ? record?.thuTheoDot : false,
  );
  const { danhSach: danhSachNguonThu, getModel: getModelNguonThu } = useModel('nguonthu');
  const [formSubmiting, setFormSubmiting] = useState(false);

  const getData = () => {
    getModel(undefined, 'page', undefined, undefined);
  };

  const getListNguonThu = () => {
    getModelNguonThu(undefined, 'page', undefined, undefined);
  };

  useEffect(() => {
    getListNguonThu();
  }, []);

  const onFinish = async (values: KhoanThu.Record) => {
    if (formSubmiting) return;
    setFormSubmiting(true);

    const payload = {
      ...record,
      ...values,
      thuTheoDot,
      // chua sua api, sau sua thi bo di 2 trường dưới ko cần
      donViKhoanThu: '',
      kichHoat: false,
    };

    if (edit) {
      putModel(record?._id ?? '', payload, getData);
    } else postModel(payload, getData);
  };

  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Form labelCol={{ span: 24 }} onFinish={onFinish} form={form} layout="vertical">
        <Row gutter={[16, 0]}>
          <Col xs={24}>
            <Form.Item
              name="ten"
              label="Tên khoản thu"
              rules={[...rules.required, ...rules.text, ...rules.length(250)]}
              initialValue={record?.ten}
            >
              <Input placeholder="Tên khoản thu" />
            </Form.Item>
          </Col>
          <Col xs={12}>
            <Form.Item
              name="ma"
              label="Mã khoản thu"
              rules={[...rules.required, ...rules.text, ...rules.length(20)]}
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
              rules={[...rules.required]}
              initialValue={record?.nguonThu?._id ?? record?.nguonThu}
            >
              <Select
                placeholder="Chọn nguồn thu"
                options={danhSachNguonThu?.map((item) => ({
                  key: item?._id,
                  value: item?._id,
                  label: item?.name,
                }))}
              />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item initialValue={record?.dinhKy} name="dinhKy" label="Định kỳ">
              <Select
                placeholder="Định kỳ"
                allowClear
                options={Object.keys(EDinhKy)?.map((item) => ({
                  key: item,
                  value: EDinhKy[item],
                  label: `Theo ${EDinhKy[item].toLowerCase()}`,
                }))}
              />
            </Form.Item>
          </Col>
          <Col xs={24}>
            <Form.Item
              name="thuocTinhLoc"
              label="Đối tượng áp dụng"
              rules={[...rules.required]}
              initialValue={edit ? record?.thuocTinhLoc : []}
            >
              <Select
                mode="multiple"
                placeholder="Đối tượng áp dụng"
                options={Object.keys(EThuocTinhLocKhoanThu)?.map((item) => ({
                  key: item,
                  value: EThuocTinhLocKhoanThu[item],
                  label: ThuocTinhLocKhoanThu[EThuocTinhLocKhoanThu[item]],
                }))}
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
            {!edit ? 'Thêm mới' : 'Lưu'}
          </Button>
          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormKhoanThu;
