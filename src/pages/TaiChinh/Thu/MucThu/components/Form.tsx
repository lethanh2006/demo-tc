import { EDinhKy, EDoiTuongApDung, EMaDoiTuongApDung } from '@/services/TaiChinh/constant';
import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import rules from '@/utils/rules';
import { inputFormat, inputParse } from '@/utils/utils';
import { Button, Card, Col, Form, Input, InputNumber, Row, Select } from 'antd';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const FormItem = (props: any) => {
  const [form] = Form.useForm();
  const { khoanThu: khoanThuCoDinh } = props;
  const { record, setVisibleForm, edit, postModel, putModel, getModel } = useModel('mucthu');
  // const { getNguonThuKichHoatModel, danhSach: danhSachNguonThu } = useModel('nguonthu');
  const {
    getAllModel: getModelKhoanThu,
    danhSach: danhSachKhoanThu,
    record: recordKhoanThu,
    setRecord: setRecordKhoanThu,
    getByIdModel: getKhoanThuById,
  } = useModel('khoanthu');
  const [formSubmiting, setFormSubmiting] = useState(false);
  const [donViTienTe, setDonViTienTe] = useState<string>();

  // const onChangeNguonThu = (nguonThu: string) => getModelKhoanThu(false, undefined, { nguonThu });

  const onChangeKhoanThu = (value: string) =>
    setRecordKhoanThu(danhSachKhoanThu?.find((item) => item._id === value));

  useEffect(() => {
    // getNguonThuKichHoatModel();
    getModelKhoanThu();
  }, []);

  useEffect(() => {
    setDonViTienTe(record?.donViTienTe ?? 'VNĐ');
    // if (record?.nguonThu?._id) onChangeNguonThu(record.nguonThu._id);
    if (record?.khoanThu?._id) getKhoanThuById(record.khoanThu._id);
    else if (khoanThuCoDinh) getKhoanThuById(khoanThuCoDinh);
    else setRecordKhoanThu(undefined);
  }, [record?._id]);

  const onFinish = async (values: MucThu.Record) => {
    if (formSubmiting) return;
    setFormSubmiting(true);

    const payload = {
      ...record,
      ...values,
      kichHoat: false,
      donViTienTe,
    };

    if (edit) {
      putModel(record?._id ?? '', payload, getModel).finally(() => setFormSubmiting(false));
    } else postModel(payload, getModel).finally(() => setFormSubmiting(false));
  };

  const selectAfter = (
    <Select
      value={donViTienTe}
      onChange={(value) => setDonViTienTe(value)}
      style={{ width: 80 }}
      options={['VNĐ', 'USD'].map((item) => ({ key: item, value: item, label: item }))}
    />
  );

  const selectDoiTuongApDung = (maDoiTuongApDung: EMaDoiTuongApDung) => {
    return (
      <Col md={12} key={maDoiTuongApDung}>
        <Form.Item
          name={`loc.${maDoiTuongApDung}`}
          label={EDoiTuongApDung[maDoiTuongApDung]}
          // rules={[...rules.required]}
        >
          <Select placeholder={`Chọn ${EDoiTuongApDung[maDoiTuongApDung].toLowerCase()}`} />
        </Form.Item>
      </Col>
    );
  };

  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Form onFinish={onFinish} form={form} layout="vertical">
        <Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
          <Col md={12}>
            <Form.Item
              name="ten"
              label="Tên mức thu"
              rules={[...rules.required, ...rules.text, ...rules.length(250)]}
              initialValue={record?.ten}
            >
              <Input placeholder="Tên mức thu" />
            </Form.Item>
          </Col>
          <Col md={12}>
            <Form.Item
              name="ma"
              label="Mã mức thu"
              rules={[...rules.required, ...rules.text, ...rules.length(20)]}
              initialValue={record?.ma}
            >
              <Input placeholder="Mã mức thu" />
            </Form.Item>
          </Col>

          <Col md={12}>
            <Form.Item
              name="donGia"
              label="Mức thu"
              rules={[...rules.required]}
              initialValue={record?.donGia}
            >
              <InputNumber
                placeholder="Mức thu"
                min={0}
                addonAfter={selectAfter}
                style={{ width: '100%' }}
                formatter={inputFormat}
                parser={inputParse}
              />
            </Form.Item>
          </Col>
          {/* <Col md={12}>
            <Form.Item
              name="nguonThu"
              label="Nguồn thu"
              rules={[...rules.required]}
              initialValue={record?.nguonThu?._id}
            >
              <Select
                options={danhSachNguonThu?.map((item) => ({
                  key: item._id,
                  value: item._id,
                  label: item.ma + ' - ' + item.name,
                }))}
                onChange={onChangeNguonThu}
                placeholder="Chọn nguồn thu"
              />
            </Form.Item>
          </Col> */}

          <Col md={12}>
            <Form.Item
              name="khoanThu"
              label="Khoản thu"
              rules={[...rules.required]}
              initialValue={khoanThuCoDinh ?? record?.khoanThu?._id}
            >
              <Select
                options={danhSachKhoanThu?.map((item) => ({
                  key: item._id,
                  value: item._id,
                  label: item.ma + ' - ' + item.ten,
                }))}
                onChange={onChangeKhoanThu}
                placeholder="Chọn khoản thu"
                disabled={!!khoanThuCoDinh}
              />
            </Form.Item>
          </Col>
        </Row>

        {recordKhoanThu?.dinhKy ? (
          <Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
            <Col span={24}>
              <b>Định kỳ</b>
            </Col>
            <Col md={12}>
              {recordKhoanThu?.dinhKy === EDinhKy.NAM ? (
                <Form.Item
                  name="metadata"
                  label={recordKhoanThu.dinhKy}
                  rules={[...rules.required]}
                >
                  <Select
                    options={_.range(2023, 2033).map((item) => ({
                      key: item,
                      value: item,
                      label: item,
                    }))}
                    placeholder={`Chọn ${recordKhoanThu.dinhKy?.toLowerCase()}`}
                  />
                </Form.Item>
              ) : recordKhoanThu?.dinhKy === EDinhKy.QUY ? (
                <Form.Item
                  name="metadata"
                  label={recordKhoanThu.dinhKy}
                  rules={[...rules.required]}
                >
                  <Select
                    options={_.range(1, 5).map((item) => ({
                      key: item,
                      value: item,
                      label: item,
                    }))}
                    placeholder={`Chọn ${recordKhoanThu.dinhKy?.toLowerCase()}`}
                  />
                </Form.Item>
              ) : recordKhoanThu?.dinhKy === EDinhKy.THANG ? (
                <Form.Item
                  name="metadata"
                  label={recordKhoanThu.dinhKy}
                  rules={[...rules.required]}
                >
                  <Select
                    options={_.range(1, 13).map((item) => ({
                      key: item,
                      value: item,
                      label: item,
                    }))}
                    placeholder={`Chọn ${recordKhoanThu.dinhKy?.toLowerCase()}`}
                  />
                </Form.Item>
              ) : null}
            </Col>
          </Row>
        ) : null}

        {recordKhoanThu?.thuocTinhLoc ? (
          <Row gutter={[12, 0]} style={{ marginBottom: 12 }}>
            <Col span={24}>
              <b>Đối tượng áp dụng</b>
            </Col>
            {Object.entries(EMaDoiTuongApDung).map(([val, item]) =>
              recordKhoanThu?.thuocTinhLoc?.includes(item) ? selectDoiTuongApDung(item) : null,
            )}
          </Row>
        ) : null}

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button
            loading={formSubmiting}
            style={{ marginRight: 8 }}
            htmlType="submit"
            type="primary"
          >
            {!edit ? 'Thêm mức thu' : 'Lưu lại'}
          </Button>
          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormItem;
