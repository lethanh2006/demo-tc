import {
  EDinhKy,
  EMaDoiTuongApDung,
  EDoiTuongApDung,
  LoaiTinhThueKhoanThu,
  EMaLoaiTinhThueKhoanThu,
  ELoaiXuatHoaDon,
  LoaiXuatHoaDon,
} from '@/services/TaiChinh/constant';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import rules from '@/utils/rules';
import { Button, Card, Checkbox, Col, Form, Input, InputNumber, Row, Select } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import SelectKhoanThu from './SelectKhoanThu';
import SelectNguonThu from '../../TaiChinhNguonThu/components/SelectnguonThu';

const FormKhoanThu = (props: any) => {
  const [form] = Form.useForm();
  const { postModel, putModel, getModel, record, edit, setVisibleForm, formSubmiting } =
    useModel('khoanthu');
  const [thuTheoDot, setThuTheoDot] = useState<boolean>(
    record?.thuTheoDot ? record?.thuTheoDot : false,
  );
  const { danhSach: danhSachNguonThu, getNguonThuKichHoatModel } = useModel('nguonthu');
  const [loaiTinhThue, setLoaiTinhThue] = useState<EMaLoaiTinhThueKhoanThu>(
    EMaLoaiTinhThueKhoanThu.KHONG_TINH_THUE,
  );
  const title: string = props.title;

  useEffect(() => {
    getNguonThuKichHoatModel();
  }, []);

  useEffect(() => {
    if (record?._id) form.setFieldsValue({ ...record, nguonThu: record?.nguonThu?._id });
    else {
      form.resetFields();
      form.setFieldsValue({
        loaiTinhThue: EMaLoaiTinhThueKhoanThu.KHONG_TINH_THUE,
        xuatHoaDon: ELoaiXuatHoaDon.TRUC_TIEP,
      });
    }
    setLoaiTinhThue(record?.loaiTinhThue ?? EMaLoaiTinhThueKhoanThu.KHONG_TINH_THUE);
  }, [record?._id]);

  const onFinish = async (values: KhoanThu.Record) => {
    const payload = {
      ...values,
      thuTheoDot,
      dinhKy: values.dinhKy ?? null,
    };

    if (edit) {
      putModel(record?._id ?? '', payload, getModel)
        .then()
        .catch((er) => console.log(er));
    } else
      postModel(payload, getModel)
        .then(() => form.resetFields())
        .catch((er) => console.log(er));
  };

  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Form onFinish={onFinish} form={form} layout="vertical">
        <Row gutter={[12, 12]}>
          <Col xs={24}>
            <Form.Item
              name="ten"
              label="Tên khoản thu"
              rules={[...rules.required, ...rules.text, ...rules.length(250)]}
            >
              <Input placeholder="Tên khoản thu" />
            </Form.Item>
          </Col>
          {/* <Col span={24}>
            <Form.Item name="nguonThu" label="Nguồn thu" rules={[...rules.required]}>
              <SelectNguonThu hasCreate={false} />
            </Form.Item>
          </Col> */}
          <Col xs={12}>
            <Form.Item
              name="ma"
              label="Mã khoản thu"
              rules={[...rules.required, ...rules.text, ...rules.length(20)]}
            >
              <Input placeholder="Mã khoản thu" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item name="nguonThu" label="Nguồn thu" rules={[...rules.required]}>
              <Select
                placeholder="Chọn nguồn thu"
                options={danhSachNguonThu?.map((item) => ({
                  key: item?._id,
                  value: item?._id,
                  label: item?.name,
                }))}
                showSearch
                optionFilterProp="label"
              />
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
              name="donViKhoanThu"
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

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button
            loading={formSubmiting}
            style={{ marginRight: 8 }}
            htmlType="submit"
            type="primary"
          >
            {!edit ? 'Thêm mới ' + title.toLocaleLowerCase() : 'Lưu lại'}
          </Button>
          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormKhoanThu;
