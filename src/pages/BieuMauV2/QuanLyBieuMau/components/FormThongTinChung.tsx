/* eslint-disable no-underscore-dangle */
/* eslint-disable no-param-reassign */
import { ELoaiBieuMau } from '@/utils/constants';
import rules from '@/utils/rules';
import { ArrowRightOutlined } from '@ant-design/icons';
import { Button, Card, Col, Form, Input, InputNumber, Radio, Row } from 'antd';
import mm from 'moment-timezone';
import {useEffect, useState} from 'react';
import { useModel } from 'umi';
import {BieuMau} from "@/services/BieuMau/typings";

mm.tz.setDefault('Asia/Ho_Chi_Minh');

const FormThongTinChung = (props: { loaiBieuMau: ELoaiBieuMau; setLoaiBieuMau: any }) => {
  const [form] = Form.useForm();
  const { loaiBieuMau, setLoaiBieuMau } = props;
  const { loading, record, edit, setCurrent, setRecord } = useModel('bieumau');
  const [camKet, setCamKet] = useState<boolean>(record?.coCamKet ?? true);
  const [loaiBieuMauClone,setLoaiBieuMauClone]=useState<string>()
useEffect(()=>{
  if (!loaiBieuMauClone){
    setLoaiBieuMauClone(loaiBieuMau)
  }
},[loaiBieuMau])
  return (
    <>
      <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
        <Form
          labelCol={{ span: 24 }}
          onFinish={async (values) => {
            if (values?.loai !== loaiBieuMauClone) {
              setRecord({...values} as BieuMau.Record);
            } else {
              setRecord({
                ...record,
                ...values,
              });
            }

            setCurrent(1);
          }}
          form={form}
        >
          <Form.Item
            name="tieuDe"
            label="Tiêu đề"
            rules={[...rules.required, ...rules.text, ...rules.length(255)]}
            initialValue={record?.tieuDe}
            style={{ marginBottom: 8 }}
          >
            <Input placeholder="Tiêu đề" />
          </Form.Item>
          <Form.Item
            name="moTa"
            label="Mô tả"
            rules={[...rules.text, ...rules.length(1000)]}
            initialValue={record?.moTa}
            style={{ marginBottom: 8 }}
          >
            <Input.TextArea rows={3} placeholder="Mô tả" />
          </Form.Item>

          <Row gutter={[8, 0]}>
            <Col span={24}>
              <Form.Item
                style={{ marginBottom: 8 }}
                name="loai"
                label="Loại biểu mẫu"
                initialValue={record?.loai ?? ELoaiBieuMau.KHAO_SAT}
              >
                <Radio.Group
                  onChange={(e) => setLoaiBieuMau(e.target.value)}
                  style={{ display: 'flex' }}
                  options={[ELoaiBieuMau.KHAO_SAT, ELoaiBieuMau.TRAC_NGHIEM].map((item) => ({
                    value: item,
                    label: item,
                  }))}
                />
              </Form.Item>
            </Col>
            {loaiBieuMau === ELoaiBieuMau.KHAO_SAT && (
              <Col span={24}>
                <Form.Item
                  style={{ marginBottom: 8 }}
                  name="coCamKet"
                  label="Có cam kết"
                  initialValue={record?.coCamKet ?? true}
                >
                  <Radio.Group
                    onChange={(val) => {
                      setCamKet(val.target.value);
                    }}
                  >
                    <Radio value={true}>Có</Radio>
                    <Radio value={false}>Không</Radio>
                  </Radio.Group>
                </Form.Item>
              </Col>
            )}
            {loaiBieuMau === ELoaiBieuMau.TRAC_NGHIEM && (
              <>
                <Col span={12}>
                  <Form.Item
                    style={{ marginBottom: 8 }}
                    name="soPhutThucHien"
                    label="Thời gian thực hiện (phút)"
                    initialValue={record?.soPhutThucHien}
                    rules={[...rules.required, ...rules.number(99999999, 1, false)]}
                  >
                    <InputNumber
                      style={{ width: '100%' }}
                      min={1}
                      max={9999999999}
                      placeholder="Thời gian thực hiện"
                    />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    style={{ marginBottom: 8 }}
                    name="soLuotTraLoiToiDa"
                    label="Số lượt trả lời tối đa"
                    initialValue={record?.soLuotTraLoiToiDa}
                    rules={[...rules.required, ...rules.number(99999999, 1, false)]}
                  >
                    <InputNumber
                      style={{ width: '100%' }}
                      min={1}
                      max={9999999999}
                      placeholder="Số lượt trả lời tôi đa"
                    />
                  </Form.Item>
                </Col>
              </>
            )}
          </Row>

          {camKet && loaiBieuMau === ELoaiBieuMau.KHAO_SAT && (
            <Form.Item
              style={{ marginBottom: 8 }}
              rules={[...rules.required, ...rules.text, ...rules.length(255)]}
              name="noiDungCamKet"
              label="Nội dung cam kết"
              initialValue={record?.noiDungCamKet}
            >
              <Input.TextArea placeholder="Nội dung cam kết" />
            </Form.Item>
          )}

          <Form.Item
            style={{ textAlign: 'center', marginBottom: 0, position: 'fixed', top: 14, right: 48 }}
          >
            <Button
              icon={<ArrowRightOutlined />}
              loading={loading}
              style={{ marginRight: 8 }}
              htmlType="submit"
              type="primary"
            >
              Tiếp theo
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </>
  );
};

export default FormThongTinChung;
