import Upload from '@/components/Upload/UploadMultiFile';
import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';
import rules from '@/utils/rules';
import { Button, Card, Col, DatePicker, Form, Input, Row, Select } from 'antd';
import moment, { type Moment } from 'moment';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const FormDotThu = () => {
  const [form] = Form.useForm<DotThu.Record & { thoiGian: Moment[] }>();
  const { record, setVisibleForm, edit, postModel, putModel, getModel } = useModel('dotthu');
  const { danhSach: danhSachNguonThu, getAllModel: getAllNguonThu } = useModel('nguonthu');
  const { danhSach: danhSachKhoanThu, getAllModel: getAllKhoanThu } = useModel('khoanthu');
  const { danhSach: danhSachMucThu, getAllModel: getAllMucThu } = useModel('mucthu');
  const [formSubmiting, setFormSubmiting] = useState(false);

  const onChangeNguonThu = (nguonThu: string) => {
    getAllKhoanThu(false, undefined, { nguonThu });
    form.setFieldsValue({ khoanThu: undefined, danhSachMucThu: [] });
  };

  const onChangeKhoanThu = (khoanThu: string) => {
    getAllMucThu(false, undefined, { khoanThu });
    form.setFieldsValue({ danhSachMucThu: [] });
  };

  useEffect(() => {
    getAllNguonThu();
  }, []);

  useEffect(() => {
    if (record?.nguonThu?._id) onChangeNguonThu(record.nguonThu._id);
    if (record?.khoanThu?._id) onChangeKhoanThu(record.khoanThu._id);
  }, [record?._id]);

  const onFinish = async (values: DotThu.Record & { thoiGian: Moment[] }) => {
    if (formSubmiting) return;
    setFormSubmiting(true);

    // const urlFileDinhKem = await uploadMultiFile(values?.urlFile?.fileList);

    const { thoiGian, ...val } = values;
    const payload = {
      ...record,
      ...val,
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
        .then()
        .finally(() => setFormSubmiting(false));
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
              name={'nguonThu'}
              label="Nguồn thu"
              rules={[...rules.required]}
              initialValue={record?.nguonThu?._id}
            >
              <Select
                options={danhSachNguonThu?.map((item) => ({
                  key: item._id,
                  value: item._id,
                  label: [item.ma, item.name].join(' - '),
                }))}
                onChange={onChangeNguonThu}
                placeholder="Chọn nguồn thu"
              />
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
          {!edit ? (
            <Col span={24}>
              <Form.Item
                extra={<div>Dung lượng file không quá 8Mb.</div>}
                name="urlFile"
                label="Danh sách thu"
              >
                <Upload
                  otherProps={{
                    accept: '.xls, .xlsx',
                    maxCount: 1,
                    multiple: false,
                    showUploadList: { showDownloadIcon: false },
                  }}
                />
              </Form.Item>
            </Col>
          ) : null}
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
