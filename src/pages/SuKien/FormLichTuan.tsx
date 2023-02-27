/* eslint-disable no-param-reassign */
/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable no-underscore-dangle */
import rules from '@/utils/rules';
import { includes } from '@/utils/utils';
import { Button, Card, DatePicker, Form, Input, Select, Spin, Row, Col, message } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';
import { useState } from 'react';
import './style.less';

const FormLichTuan = (props: { onCancel: any }) => {
  const { addModel, updModel, edit, record, loading } = useModel('lichtuan');
  const { danhSach, loading: loadingUser } = useModel('tochuccanbo');
  const { danhSach: danhSachDonVi } = useModel('donvi');
  const [form] = Form.useForm();
  const [danhSachChuTri, setDanhSachChuTri] = useState<LichTuan.User[]>(record?.chuTri ?? []);
  const [danhSachThanhPhan, setDanhSachThanhPhan] = useState<LichTuan.User[]>(
    record?.thanhPhanThamDu ?? [],
  );

  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Form
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          const weekStartNumber = moment(values?.thoiGianBatDau, 'DD-MM-YYYY').week();
          const weekEndNumber = moment(values?.thoiGianKetThuc, 'DD-MM-YYYY').week();
          if (weekStartNumber !== weekEndNumber) {
            message.info('Chỉ được phép tạo lịch trong tuần, vui lòng thử lại!');
          } else if (
            Number(moment(values.thoiGianKetThuc).diff(moment(values.thoiGianBatDau), 'minutes')) <=
            0
          ) {
            message.info('Thời gian kết thúc phải sau thời gian bắt đầu!');
          } else {
            ['donViChuanBi', 'donViPhoiHop'].map((item) => {
              values[item] = values[item]
                ?.map((val: string) => {
                  if (val.includes('||')) return val.split('||')?.[1];
                  return val;
                })
                ?.join(', ');
            });
            values.chuTri = danhSachChuTri;
            values.thanhPhanThamDu = danhSachThanhPhan;
            if (!edit) {
              await addModel(values);
            } else {
              await updModel(record?._id, values);
            }
            props?.onCancel();
          }
        }}
        form={form}
      >
        <Form.Item
          className="form-item-them-moi-lich-tuan"
          rules={[...rules.required, ...rules.text, ...rules.length(5000)]}
          initialValue={record?.noiDungCongViec}
          name="noiDungCongViec"
          label="Nội dung công việc"
          style={{ marginBottom: 0 }}
        >
          <Input.TextArea placeholder="Nội dung công việc" rows={3} />
        </Form.Item>
        <Row gutter={[12, 12]}>
          <Col xs={24} md={24} lg={12} xl={12}>
            <Form.Item
              className="form-item-them-moi-lich-tuan"
              initialValue={record?.thoiGianBatDau ? moment(record?.thoiGianBatDau) : undefined}
              rules={[...rules.required]}
              name="thoiGianBatDau"
              label="Thời gian bắt đầu"
              style={{ marginBottom: 0 }}
            >
              <DatePicker
                style={{ width: '100%' }}
                showTime
                minuteStep={15}
                format="HH:mm DD/MM/YYYY"
              />
            </Form.Item>
          </Col>
          <Col xs={24} md={24} lg={12} xl={12}>
            <Form.Item
              className="form-item-them-moi-lich-tuan"
              initialValue={record?.thoiGianKetThuc ? moment(record?.thoiGianKetThuc) : undefined}
              rules={[...rules.required]}
              name="thoiGianKetThuc"
              label="Thời gian kết thúc"
              style={{ marginBottom: 0 }}
            >
              <DatePicker
                style={{ width: '100%' }}
                showTime
                minuteStep={15}
                format="HH:mm DD/MM/YYYY"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={[12, 12]}>
          <Col xs={24} md={24} lg={12} xl={12}>
            <Form.Item
              className="form-item-them-moi-lich-tuan"
              initialValue={record?.diaDiem}
              rules={[...rules.required, ...rules.text, ...rules.length(500)]}
              name="diaDiem"
              label="Địa điểm"
              style={{ marginBottom: 0 }}
            >
              <Input placeholder="Địa điểm" />
            </Form.Item>
          </Col>
          <Col xs={24} md={24} lg={12} xl={12}>
            <Form.Item
              className="form-item-them-moi-lich-tuan"
              initialValue={record?.thanhPhanThamDu ?? []}
              rules={[...rules.required]}
              name="chuTri"
              label="Chủ trì"
              style={{ marginBottom: 0 }}
            >
              <Select
                allowClear
                tokenSeparators={[',']}
                mode="tags"
                showSearch
                filterOption={(value, option) => includes(option?.label ?? '', value)}
                placeholder="Chủ trì"
                options={danhSach.map((item: Login.Profile) => ({
                  label: item.name,
                  value: item.ma_dinh_danh,
                }))}
                notFoundContent={loadingUser ? <Spin size="small" /> : null}
                onChange={(value, options: any) => {
                  setDanhSachChuTri(
                    options?.map((item: { label: string; value: string }) => ({
                      ten: item.label,
                      maDinhDanh: item.value,
                    })),
                  );
                }}
              />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          className="form-item-them-moi-lich-tuan"
          initialValue={record?.thanhPhanThamDu ?? []}
          rules={[...rules.required]}
          name="thanhPhanThamDu"
          label="Thành phần tham dự"
          style={{ marginBottom: 0 }}
        >
          <Select
            allowClear
            tokenSeparators={[',']}
            mode="tags"
            showSearch
            filterOption={(value, option) => includes(option?.label ?? '', value)}
            placeholder="Thành phần tham dự"
            options={danhSach.map((item: Login.Profile) => ({
              label: item.name,
              value: item.ma_dinh_danh,
            }))}
            notFoundContent={loadingUser ? <Spin size="small" /> : null}
            onChange={(value, options: any) => {
              setDanhSachThanhPhan(
                options?.map((item: { label: string; value: string }) => ({
                  ten: item.label,
                  maDinhDanh: item.value,
                })),
              );
            }}
          />
        </Form.Item>

        <Row gutter={[12, 12]}>
          <Col xs={24} md={24} lg={12} xl={12}>
            <Form.Item
              className="form-item-them-moi-lich-tuan"
              name="donViChuanBi"
              label="Đơn vị chuẩn bị"
              style={{ marginBottom: 0 }}
              initialValue={record?.donViChuanBi?.split(', ')}
            >
              <Select
                allowClear
                tokenSeparators={[',']}
                mode="tags"
                showSearch
                filterOption={(value, option) => includes(option?.label ?? '', value)}
                placeholder="Đơn vị chuẩn bị"
                options={danhSachDonVi.map((item: DonVi.Record) => ({
                  label: item.ten_don_vi,
                  value: `${item.id}||${item.ten_don_vi}`,
                }))}
              />
            </Form.Item>
          </Col>
          <Col xs={24} md={24} lg={12} xl={12}>
            <Form.Item
              className="form-item-them-moi-lich-tuan"
              name="donViPhoiHop"
              label="Đơn vị phối hợp"
              style={{ marginBottom: 0 }}
              initialValue={record?.donViPhoiHop?.split(', ')}
            >
              <Select
                allowClear
                tokenSeparators={[',']}
                mode="tags"
                showSearch
                filterOption={(value, option) => includes(option?.label ?? '', value)}
                placeholder="Đơn vị phối hợp"
                options={danhSachDonVi.map((item: DonVi.Record) => ({
                  label: item.ten_don_vi,
                  value: `${item.id}||${item.ten_don_vi}`,
                }))}
              />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item
          className="form-item-them-moi-lich-tuan"
          name="ghiChu"
          label="Ghi chú"
          initialValue={record?.ghiChu}
          rules={[...rules.text, ...rules.length(5000)]}
        >
          <Input.TextArea placeholder="Ghi chú (nếu có)" rows={3} />
        </Form.Item>
        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            {edit ? 'Lưu' : 'Thêm mới'}
          </Button>
          <Button
            onClick={() => {
              props?.onCancel();
            }}
          >
            Đóng
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormLichTuan;
