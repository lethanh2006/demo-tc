import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';
import rules from '@/utils/rules';
import { Button, Card, Col, DatePicker, Form, Input, Row, Select } from 'antd';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const FormDotThu = () => {
  const [form] = Form.useForm();
  const { record, setVisibleForm, edit, postModel, putModel, getModel } = useModel('dotthu');
  const { danhSach: danhSachKhoanThu, getAllModel: getAllKhoanThu } = useModel('khoanthu');
  const { danhSach: danhSachMucThu, getAllModel: getAllMucThu } = useModel('mucthu');
  const [formSubmiting, setFormSubmiting] = useState(false);

  const onChangeKhoanThu = (khoanThu: string) => {
    getAllMucThu(false, undefined, { khoanThu });
  };

  useEffect(() => {
    getAllKhoanThu();
  }, []);

  useEffect(() => {
    if (record?.khoanThu?._id) onChangeKhoanThu(record.khoanThu._id);
  }, [record?._id]);

  const onFinish = async (values: DotThu.Record & { thoiGian: any[] }) => {
    if (formSubmiting) return;
    setFormSubmiting(true);

    const payload = {
      ...record,
      ...values,
      description: '',
      kichHoat: false,
      thoiGianBatDau: values.thoiGian[0],
      thoiGianKetThuc: values.thoiGian[1],
    };

    if (edit) {
      putModel(record?._id ?? '', payload, getModel);
    } else postModel(payload, getModel);
  };

  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Form onFinish={onFinish} form={form} layout="vertical">
        <Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
          <Col span={24}>
            <Form.Item
              name="tenDot"
              label="Tên đợt thu"
              rules={[...rules.required, ...rules.text, ...rules.length(250)]}
              initialValue={record?.tenDot}
            >
              <Input placeholder="Tên đợt thu" />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item
              name="thoiGian"
              label="Thời gian"
              rules={[...rules.required]}
              initialValue={
                record?.thoiGianBatDau && record?.thoiGianKetThuc
                  ? [moment(record?.thoiGianBatDau), moment(record?.thoiGianKetThuc)]
                  : []
              }
            >
              <DatePicker.RangePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
            </Form.Item>
          </Col>

          <Col span={24}>
            <Form.Item
              name={'khoanThu'}
              label="Khoản thu"
              rules={[...rules.required]}
              initialValue={record?.khoanThu?._id}
            >
              <Select
                options={danhSachKhoanThu?.map((item) => ({
                  key: item._id,
                  value: item._id,
                  label: [item.ma, item.ten].join(' - '),
                }))}
                onChange={onChangeKhoanThu}
                placeholder="Chọn khoản thu"
              />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item
              name={'danhSachMucThu'}
              label="Mức thu"
              rules={[...rules.required]}
              initialValue={record?.danhSachMucThu?.map((item) => item._id)}
            >
              <Select
                options={danhSachMucThu?.map((item) => ({
                  key: item._id,
                  value: item._id,
                  label: [item.ma, item.ten].join(' - '),
                }))}
                mode="multiple"
                placeholder="Chọn mức thu"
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
            {!edit ? 'Thêm đợt thu' : 'Lưu lại'}
          </Button>
          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormDotThu;
