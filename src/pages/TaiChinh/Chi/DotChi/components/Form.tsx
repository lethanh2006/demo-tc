import type { DotChi } from '@/services/TaiChinh/Chi/DotChi/typings';
import rules from '@/utils/rules';
import { Button, Card, Col, DatePicker, Form, Input, Row, Select } from 'antd';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const FormDotChi = () => {
  const [form] = Form.useForm();
  const { record, setVisibleForm, edit, postModel, putModel, getModel } = useModel('dotchi');
  const { danhSach: danhSachKhoanChi, getAllModel: getAllKhoanChi } = useModel('khoanchi');
  const { danhSach: danhSachMucChi, getAllModel: getAllMucChi } = useModel('mucchi');
  const [formSubmiting, setFormSubmiting] = useState(false);

  const onChangeKhoanChi = (khoanChi: string) => {
    getAllMucChi(false, undefined, { khoanChi });
  };

  useEffect(() => {
    getAllKhoanChi();
  }, []);

  useEffect(() => {
    if (record?._id)
      form.setFieldsValue({
        ...record,
        thoiGian:
          record.thoiGianBatDau && record.thoiGianKetThuc
            ? [moment(record.thoiGianBatDau), moment(record.thoiGianKetThuc)]
            : [],
        khoanChi: record.khoanChi?._id,
        danhSachMucChi: record?.danhSachMucChi?.map((item) => item._id),
      });
    else form.resetFields();
  }, [record?._id]);

  useEffect(() => {
    if (record?.khoanChi?._id) onChangeKhoanChi(record.khoanChi._id);
  }, [record?._id]);

  const onFinish = async (values: DotChi.Record & { thoiGian: any[] }) => {
    if (formSubmiting) return;
    setFormSubmiting(true);

    const payload = {
      ...record,
      ...values,
      description: '',
      kichHoat: false,
      thoiGianBatDau: values.thoiGian[0].toISOString(),
      thoiGianKetThuc: values.thoiGian[1].toISOString(),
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
          <Col span={24}>
            <Form.Item
              name="tenDot"
              label="Tên đợt chi"
              rules={[...rules.required, ...rules.text, ...rules.length(250)]}
            >
              <Input placeholder="Tên đợt chi" />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item name="thoiGian" label="Thời gian" rules={[...rules.required]}>
              <DatePicker.RangePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
            </Form.Item>
          </Col>

          <Col span={24}>
            <Form.Item name={'khoanChi'} label="Khoản chi" rules={[...rules.required]}>
              <Select
                options={danhSachKhoanChi?.map((item) => ({
                  key: item._id,
                  value: item._id,
                  label: [item.ma, item.ten].join(' - '),
                }))}
                onChange={onChangeKhoanChi}
                placeholder="Chọn khoản chi"
              />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item name={'danhSachMucChi'} label="Mức chi" rules={[...rules.required]}>
              <Select
                options={danhSachMucChi?.map((item) => ({
                  key: item._id,
                  value: item._id,
                  label: [item.ma, item.ten].join(' - '),
                }))}
                mode="multiple"
                placeholder="Chọn mức chi"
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
            {!edit ? 'Thêm đợt chi' : 'Lưu lại'}
          </Button>
          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormDotChi;
