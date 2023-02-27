/* eslint-disable no-underscore-dangle */
/* eslint-disable no-param-reassign */
import rules from '@/utils/rules';
import { ArrowRightOutlined } from '@ant-design/icons';
import { Button, Card, Col, DatePicker, Form, Input, Radio, Row } from 'antd';
import moment from 'moment';
import mm from 'moment-timezone';
import { useState } from 'react';
import { useModel } from 'umi';

mm.tz.setDefault('Asia/Ho_Chi_Minh');

const FormThongTinChungKhaoSatAdminHe = () => {
  const [form] = Form.useForm();
  const { loading, record, edit, setCurrent, setRecord } = useModel('bieumau');
  const [camKet, setCamKet] = useState<boolean>(record?.coCamKet ?? true);
  const { initialState } = useModel('@@initialState');

  return (
    <>
      <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
        <Form
          labelCol={{ span: 24 }}
          onFinish={async (values) => {
            const thoiGianBatDau = values?.thoiGian?.[0] ?? values.thoiGianBatDau;
            const thoiGianKetThuc = values?.thoiGian?.[1] ?? values.thoiGianKetThuc;
            delete values.thoiGian;

            setRecord({
              ...record,
              ...values,
              thoiGianBatDau,
              thoiGianKetThuc,
              loai: 'Đánh giá giảng viên',
              danhSachVaiTro: ['sinh_vien'],
              phamVi: 'Hình thức đào tạo',
              loaiDoiTuongSuDung: [],
              hinhThucDaoTaoId: initialState?.currentUser?.hinh_thuc_dao_tao_id,
            });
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
            {/* <Col xs={24} sm={8} md={8}>
              <Form.Item
                name="thoiGian"
                label="Thời gian bắt đầu - Thời gian kết thúc"
                initialValue={[
                  record?.thoiGianBatDau ? moment(record?.thoiGianBatDau) : undefined,
                  record?.thoiGianKetThuc ? moment(record?.thoiGianKetThuc) : undefined,
                ]}
                style={{ marginBottom: 8 }}
              >
                <DatePicker.RangePicker
                  format="HH:mm DD-MM-YYYY"
                  // disabledDate={(cur) => moment(cur).isBefore(moment())}
                  style={{ width: '100%' }}
                  placeholder={['Thời gian bắt đầu', 'Thời gian kết thúc']}
                  showTime
                />
              </Form.Item>
            </Col> */}
            <Col xs={24} sm={12} md={6}>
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
          </Row>

          {camKet && (
            <Form.Item
              style={{ marginBottom: 8 }}
              rules={[...rules.required, ...rules.text, ...rules.length(255)]}
              name="noiDungCamKet"
              label="Nội dung cam kết"
              initialValue={record?.noiDungCamKet}
            >
              <Input placeholder="Nội dung cam kết" />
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

export default FormThongTinChungKhaoSatAdminHe;
