import {
  EDinhKy,
  EMaDoiTuongApDung,
  EDoiTuongApDung,
  LoaiDichVuKhoanThu,
  EMaLoaiDichVuKhoanThu,
  ELoaiXuatHoaDon,
  LoaiXuatHoaDon,
} from '@/services/TaiChinh/constant';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import rules from '@/utils/rules';
import { Button, Card, Checkbox, Col, Form, Input, InputNumber, Row, Select } from 'antd';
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
  const [loaiDichVu, setLoaiDichVu] = useState<EMaLoaiDichVuKhoanThu>(
    record?.loaiDichVu ?? EMaLoaiDichVuKhoanThu.KHONG_TINH_THUE,
  );

  useEffect(() => {
    getModelNguonThu();
  }, []);

  const onFinish = async (values: KhoanThu.Record) => {
    if (formSubmiting) return;
    setFormSubmiting(true);

    const payload = {
      ...values,
      thuTheoDot,
      dinhKy: values.dinhKy ?? null,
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
        <Row gutter={[12, 12]}>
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
          <Col xs={24} md={12}>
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
                showSearch
                optionFilterProp="label"
              />
            </Form.Item>
          </Col>

          <Col span={24} md={12}>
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
          <Col xs={12}>
            <Form.Item name="thuTheoDot" label=" " initialValue={record?.thuTheoDot}>
              <Checkbox onChange={(e) => setThuTheoDot(e.target.checked)} checked={thuTheoDot}>
                Thu theo đợt
              </Checkbox>
            </Form.Item>
          </Col>

          <Col xs={12}>
            <Form.Item
              name="loaiDichVu"
              label="Loại dịch vụ"
              rules={[...rules.required]}
              initialValue={record?.loaiDichVu ?? EMaLoaiDichVuKhoanThu.KHONG_TINH_THUE}
            >
              <Select
                options={Object.entries(EMaLoaiDichVuKhoanThu).map(([item, value]) => ({
                  key: value,
                  value,
                  label: LoaiDichVuKhoanThu[value],
                }))}
                onChange={(val) => setLoaiDichVu(val as EMaLoaiDichVuKhoanThu)}
              />
            </Form.Item>
          </Col>
          {loaiDichVu === EMaLoaiDichVuKhoanThu.TINH_THUE ? (
            <Col xs={12}>
              <Form.Item
                name="mucThue"
                label="Mức thuế GTGT"
                rules={[...rules.required]}
                initialValue={record?.mucThue}
              >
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
              initialValue={record?.donViKhoanThu}
            >
              <Input placeholder="Đơn vị tính" />
            </Form.Item>
          </Col>
          <Col span={24} md={12}>
            <Form.Item
              label="Xuất hóa đơn"
              name="xuatHoaDon"
              initialValue={record?.xuatHoaDon ?? ELoaiXuatHoaDon.TRUC_TIEP}
            >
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
            <Form.Item
              name="thuocTinhLoc"
              label="Đối tượng áp dụng"
              rules={[...rules.required]}
              initialValue={edit ? record?.thuocTinhLoc : []}
            >
              <Select
                mode="multiple"
                placeholder="Đối tượng áp dụng"
                options={Object.keys(EMaDoiTuongApDung)?.map((item) => ({
                  key: item,
                  value: EMaDoiTuongApDung[item],
                  label: EDoiTuongApDung[EMaDoiTuongApDung[item]],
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
            {!edit ? 'Thêm khoản thu' : 'Lưu lại'}
          </Button>
          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormKhoanThu;
