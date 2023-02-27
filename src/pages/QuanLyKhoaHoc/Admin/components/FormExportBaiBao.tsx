import rules from '@/utils/rules';
import { includes } from '@antv/util';
import { Button, Card, Col, Form, Input, Row, Select } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';

const FormExportBaiBao = (props: { onCancel: any }) => {
  const [form] = Form.useForm();
  const { danhSach } = useModel('danhmuc');
  const { exportBaiBaoKhoaHocModel, loading, danhSachAllGV, getAllDSGVDaKhaiBaoModel } =
    useModel('quanlykhoahoc');
  const { danhSach: danhSachDonVi } = useModel('donvi');
  const [phanLoai, setPhanLoai] = useState<string>();
  const [loaiBaiBao, setLoaiBaiBao] = useState<string>();

  return (
    <Card title="Xuất danh sách bài báo khoa học">
      <Form
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          const loaiTapChi: DanhMucQuanLyKhoaHoc.Record | undefined = danhSach?.find(
            (item) => item._id === values?.tapChiThuocLoai,
          );
          if (loaiTapChi?.tenDanhMuc === 'ISI') values.tapChiThuocLoai = undefined;
          exportBaiBaoKhoaHocModel(values);
        }}
        form={form}
      >
        <Row style={{ marginBottom: 6 }} gutter={[20, 0]}>
          <Col xs={24} lg={12}>
            <Form.Item
              name="namKhaiBao"
              label="Năm"
              initialValue={new Date().getFullYear()}
              rules={[...rules.number(2025, 2010)]}
              style={{ marginBottom: 6 }}
            >
              <Input placeholder="Năm" />
            </Form.Item>
          </Col>
          <Col xs={24} lg={12}>
            <Form.Item name="loaiBaiBao" label="Loại bài báo" style={{ marginBottom: 6 }}>
              <Select
                onChange={(val: string) => setLoaiBaiBao(val)}
                allowClear
                placeholder="---Chọn loại bài báo---"
              >
                {['Tạp chí', 'Hội nghị']?.map((item: string) => (
                  <Select.Option key={item} value={item}>
                    {item}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>{' '}
          </Col>
          <Col xs={24} lg={12}>
            <Form.Item name="phanLoai" label="Phân loại">
              <Select
                onChange={(val: string) => setPhanLoai(val)}
                allowClear
                placeholder="---Chọn loại---"
              >
                {['Trong nước', 'Quốc tế']?.map((item: string) => (
                  <Select.Option key={item} value={item}>
                    {item}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
          {loaiBaiBao === 'Hội nghị' && (
            <Col xs={24} lg={12}>
              <Form.Item
                style={{ marginBottom: 6 }}
                name="isBaoCaoTaiHNHT"
                label="Báo cáo tại hội nghị, hội thảo"
              >
                <Select placeholder="Báo cáo tại hội nghị, hội thảo">
                  <Select.Option key="Có" value={1}>
                    Có
                  </Select.Option>
                  <Select.Option key="Không" value={0}>
                    Không
                  </Select.Option>
                </Select>
              </Form.Item>
            </Col>
          )}
          {phanLoai === 'Quốc tế' && loaiBaiBao === 'Tạp chí' && (
            <Col xs={24} lg={12}>
              <Form.Item style={{ marginBottom: 6 }} name="tapChiThuocLoai" label="Loại tạp chí">
                <Select allowClear placeholder="---Chọn loại tạp chí---">
                  {danhSach?.map((item: DanhMucQuanLyKhoaHoc.Record) => (
                    <Select.Option key={item._id} value={item._id}>
                      {item.tenDanhMuc}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          )}
          <Col xs={24} lg={loaiBaiBao === 'Hội nghị' ? 24 : 12}>
            <Form.Item style={{ marginBottom: 6 }} name="maDonVi" label="Đơn vị">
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
          </Col>
          <Col xs={24}>
            <Form.Item style={{ marginBottom: 6 }} name="maDinhDanh" label="Cán bộ/Giảng viên">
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
          </Col>
        </Row>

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

export default FormExportBaiBao;
