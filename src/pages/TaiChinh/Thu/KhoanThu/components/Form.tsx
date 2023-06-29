import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import {
  EDinhKy,
  EDoiTuongApDung,
  ELoaiXuatHoaDon,
  EMaDoiTuongApDung,
  EMaLoaiTinhThueKhoanThu,
  LoaiTinhThueKhoanThu,
  LoaiXuatHoaDon,
} from '@/services/TaiChinh/constant';
import rules from '@/utils/rules';
import { Button, Card, Checkbox, Col, Form, Input, InputNumber, Row, Select } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import SelectNguonThu from '../../TaiChinhNguonThu/components/SelectnguonThu';
import { resetFieldsForm } from '@/utils/utils';

const FormKhoanThu = (props: any) => {
  const [form] = Form.useForm();
  const { postModel, putModel, record, edit, setVisibleForm, formSubmiting, visibleForm } =
    useModel('khoanthu');
  const [thuTheoDot, setThuTheoDot] = useState<boolean>(
    record?.thuTheoDot ? record?.thuTheoDot : false,
  );
  const [loaiTinhThue, setLoaiTinhThue] = useState<EMaLoaiTinhThueKhoanThu>(
    EMaLoaiTinhThueKhoanThu.KHONG_TINH_THUE,
  );
  const title: string = props.title;

  useEffect(() => {
    if (!visibleForm) {
      resetFieldsForm(form);
      form.setFieldsValue({
        loaiTinhThue: EMaLoaiTinhThueKhoanThu.KHONG_TINH_THUE,
        xuatHoaDon: ELoaiXuatHoaDon.TRUC_TIEP,
      });
    } else if (record?._id) form.setFieldsValue({ ...record, nguonThu: record?.nguonThu?._id });
    setLoaiTinhThue(record?.loaiTinhThue ?? EMaLoaiTinhThueKhoanThu.KHONG_TINH_THUE);
  }, [record?._id, visibleForm]);

  const onFinish = async (values: KhoanThu.Record) => {
    const payload = {
      ...values,
      thuTheoDot,
      dinhKy: values.dinhKy ?? null,
    };

    if (edit) {
      putModel(record?._id ?? '', payload)
        .then()
        .catch((er) => console.log(er));
    } else
      postModel(payload)
        .then()
        .catch((er) => console.log(er));
  };

  return (
    <Card title={`${edit ? 'Chỉnh sửa' : 'Thêm mới'} ${title?.toLowerCase()}`}>
      <Form onFinish={onFinish} form={form} layout="vertical">
        <Row gutter={[12, 0]}>
          <Col xs={24}>
            <Form.Item
              name="name"
              label="Tên khoản thu"
              rules={[...rules.required, ...rules.text, ...rules.length(250)]}
            >
              <Input placeholder="Tên khoản thu" />
            </Form.Item>
          </Col>
          <Col xs={12}>
            <Form.Item
              name="code"
              label="Mã khoản thu"
              rules={[...rules.required, ...rules.text, ...rules.length(20)]}
            >
              <Input placeholder="Mã khoản thu" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item name="nguonThuId" label="Nguồn thu" rules={[...rules.required]}>
              <SelectNguonThu />
            </Form.Item>
          </Col>

          <Col span={24} md={12}>
            <Form.Item name="dinhKy" label="Định kỳ">
              <Select
                placeholder="Định kỳ"
                allowClear
                options={Object.values(EDinhKy)?.map((item) => ({
                  key: item,
                  value: item,
                  label: `Theo ${item.toLowerCase()}`,
                }))}
              />
            </Form.Item>
          </Col>
          <Col xs={12}>
            <Form.Item name="thuTheoDot" label=" ">
              <Checkbox onChange={(e) => setThuTheoDot(e.target.checked)} checked={thuTheoDot}>
                Thu theo đợt
              </Checkbox>
            </Form.Item>
          </Col>

          <Col xs={12}>
            <Form.Item name="loaiTinhThue" label="Loại dịch vụ" rules={[...rules.required]}>
              <Select
                options={Object.entries(EMaLoaiTinhThueKhoanThu).map(([item, value]) => ({
                  key: value,
                  value,
                  label: LoaiTinhThueKhoanThu[value],
                }))}
                onChange={(val) => setLoaiTinhThue(val as EMaLoaiTinhThueKhoanThu)}
              />
            </Form.Item>
          </Col>
          {loaiTinhThue === EMaLoaiTinhThueKhoanThu.TINH_THUE ? (
            <Col xs={12}>
              <Form.Item name="mucThue" label="Mức thuế GTGT" rules={[...rules.required]}>
                <InputNumber
                  min={0}
                  max={100}
                  formatter={(value) => `${value}%`}
                  parser={(value) => Number.parseInt(value!.replace('%', ''))}
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Col>
          ) : null}
        </Row>

        <Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
          <Col span={24} md={12}>
            <Form.Item
              label="Đơn vị tính"
              name="unitLabel"
              rules={[...rules.text, ...rules.length(20)]}
            >
              <Input placeholder="Đơn vị tính" />
            </Form.Item>
          </Col>
          <Col span={24} md={12}>
            <Form.Item label="Xuất hóa đơn" name="xuatHoaDon">
              <Select
                options={Object.values(ELoaiXuatHoaDon).map((item) => ({
                  key: item,
                  value: item,
                  label: LoaiXuatHoaDon[item],
                }))}
              />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item name="thuocTinhLoc" label="Đối tượng áp dụng">
              <Select
                mode="multiple"
                placeholder="Đối tượng áp dụng"
                options={Object.values(EMaDoiTuongApDung)?.map((item) => ({
                  key: item,
                  value: item,
                  label: EDoiTuongApDung[item],
                }))}
                showArrow
              />
            </Form.Item>
          </Col>
        </Row>

        <div className="form-footer">
          <Button loading={formSubmiting} htmlType="submit" type="primary">
            {!edit ? 'Thêm mới ' : 'Lưu lại'}
          </Button>
          <Button onClick={() => setVisibleForm(false)}>Hủy</Button>
        </div>
      </Form>
    </Card>
  );
};

export default FormKhoanThu;
