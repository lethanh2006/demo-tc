import {
  EDinhKy,
  EMaDoiTuongApDung,
  EDoiTuongApDung,
  EPhamViKhoanChi,
  EMaDoiTuongApDungCanBo,
  EDoiTuongApDungCanBo,
} from '@/services/TaiChinh/constant';
import type { KhoanChi } from '@/services/TaiChinh/Chi/KhoanChi/typings';
import rules from '@/utils/rules';
import { Button, Card, Checkbox, Col, Form, Input, Row, Select } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const FormKhoanChi = () => {
  const [form] = Form.useForm();
  const { postModel, putModel, getModel, record, edit, setVisibleForm } = useModel('khoanchi');
  const [chiTheoDot, setChiTheoDot] = useState<boolean>(record?.chiTheoDot ?? false);
  const [phamVi, setPhamVi] = useState<EPhamViKhoanChi>(
    record?.phamVi ?? EPhamViKhoanChi.SINH_VIEN,
  );
  const { danhSach: danhSachNguonChi, getModel: getModelNguonChi } = useModel('nguonchi');
  const [formSubmiting, setFormSubmiting] = useState(false);

  useEffect(() => {
    getModelNguonChi();
  }, []);

  const onFinish = async (values: KhoanChi.Record) => {
    if (formSubmiting) return;
    setFormSubmiting(true);

    const payload = {
      ...record,
      ...values,
      chiTheoDot,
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
          <Col xs={24}>
            <Form.Item
              name="ten"
              label="Tên khoản chi"
              rules={[...rules.required, ...rules.text, ...rules.length(250)]}
              initialValue={record?.ten}
            >
              <Input placeholder="Tên khoản chi" />
            </Form.Item>
          </Col>
          <Col xs={12}>
            <Form.Item
              name="ma"
              label="Mã khoản chi"
              rules={[...rules.required, ...rules.text, ...rules.length(20)]}
              initialValue={record?.ma}
            >
              <Input placeholder="Mã khoản chi" />
            </Form.Item>
          </Col>
          <Col xs={12}>
            <Form.Item name="chiTheoDot" label=" " initialValue={record?.chiTheoDot}>
              <Checkbox onChange={(e) => setChiTheoDot(e.target.checked)} checked={chiTheoDot}>
                Chi theo đợt
              </Checkbox>
            </Form.Item>
          </Col>
          <Col xs={24}>
            <Form.Item
              name="nguonChi"
              label="Nguồn chi"
              rules={[...rules.required]}
              initialValue={record?.nguonChi?._id ?? record?.nguonChi}
            >
              <Select
                placeholder="Chọn nguồn chi"
                options={danhSachNguonChi?.map((item) => ({
                  key: item?._id,
                  value: item?._id,
                  label: item?.name,
                }))}
              />
            </Form.Item>
          </Col>
          <Col span={12}>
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
          <Col span={12}>
            <Form.Item
              initialValue={record?.phamVi ?? EPhamViKhoanChi.SINH_VIEN}
              name="phamVi"
              label="Phạm vi"
              rules={[...rules.required]}
            >
              <Select
                placeholder="Phạm vi"
                options={Object.values(EPhamViKhoanChi)?.map((item) => ({
                  key: item,
                  value: item,
                  label: item,
                }))}
                onChange={(val) => {
                  setPhamVi(val as EPhamViKhoanChi);
                  form.setFieldsValue({ thuocTinhLoc: [] });
                }}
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
                options={
                  phamVi === EPhamViKhoanChi.SINH_VIEN
                    ? Object.values(EMaDoiTuongApDung)?.map((item) => ({
                        key: item,
                        value: item,
                        label: EDoiTuongApDung[item],
                      }))
                    : Object.values(EMaDoiTuongApDungCanBo)?.map((item) => ({
                        key: item,
                        value: item,
                        label: EDoiTuongApDungCanBo[item],
                      }))
                }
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
            {!edit ? 'Thêm khoản chi' : 'Lưu lại'}
          </Button>
          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormKhoanChi;
