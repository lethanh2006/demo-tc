import rules from '@/utils/rules';
import { includes } from '@/utils/utils';

import { Button, Card, Col, Form, Input, Row, Select } from 'antd';
import { useModel } from 'umi';

const FormExportDeTai = (props: { onCancel: any }) => {
  const [form] = Form.useForm();
  const { danhSach } = useModel('danhmuc');
  const { exportDeTaiNCKHModel, loading, danhSachAllGV, getAllDSGVDaKhaiBaoModel } =
    useModel('quanlykhoahoc');
  const { danhSach: danhSachDonVi } = useModel('donvi');

  return (
    <Card title="Xuất danh sách đề tài NCKH">
      <Form
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          values.namKhaiBao = values?.namKhaiBao ? Number(values.namKhaiBao) : undefined;
          values.thoiGianNghiemThu = values?.thoiGianNghiemThu
            ? Number(values.thoiGianNghiemThu)
            : undefined;
          exportDeTaiNCKHModel(values);
        }}
        form={form}
      >
        <Row gutter={[20, 0]}>
          <Col xs={24} lg={8}>
            <Form.Item
              name="namKhaiBao"
              label="Năm khai báo"
              initialValue={new Date().getFullYear()}
              rules={[...rules.number(2025, 2010)]}
              style={{ marginBottom: 6 }}
            >
              <Input placeholder="Năm khai báo" />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8}>
            <Form.Item
              name="thoiGianNghiemThu"
              label="Năm nghiệm thu"
              initialValue={new Date().getFullYear()}
              rules={[...rules.number(2025, 2010)]}
              style={{ marginBottom: 6 }}
            >
              <Input placeholder="Năm nghiệm thu" />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8}>
            <Form.Item name="capQuanLy" label="Cấp quản lý">
              <Select allowClear placeholder="---Chọn cấp---">
                {danhSach?.map((item: DanhMucQuanLyKhoaHoc.Record) => (
                  <Select.Option key={item._id} value={item._id}>
                    {item.tenDanhMuc}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
        </Row>
        <Form.Item name="maDonVi" label="Đơn vị">
          <Select
            onChange={(val: string) => {
              getAllDSGVDaKhaiBaoModel(val);
              form.setFieldsValue({
                maDinhDanh: undefined,
              });
            }}
            filterOption={(value, option) => includes(option?.props.children, value)}
            showSearch
            allowClear
            placeholder="---Chọn đơn vị---"
          >
            {danhSachDonVi?.map((item: DonVi.Record) => (
              <Select.Option key={item.ma_don_vi} value={item.ma_don_vi}>
                {item.ten_don_vi}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item name="maDinhDanh" label="Cán bộ/Giảng viên">
          <Select
            showSearch
            filterOption={(value, option) => includes(option?.props.children, value)}
            allowClear
            placeholder="---Chọn Cán bộ/Giảng viên---"
          >
            {danhSachAllGV?.map((item: QuanLyKhoaHoc.GiangVienKhaiBao) => (
              <Select.Option key={item.maDinhDanh} value={item.maDinhDanh}>
                {item.hoTenNguoiKhaiBao} - {item.tenDonVi}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Xuất Excel
          </Button>
          <Button onClick={() => props?.onCancel()}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormExportDeTai;
