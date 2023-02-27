/* eslint-disable no-param-reassign */
import { getAllBieuMau } from '@/services/BieuMau/bieumau';
import rules from '@/utils/rules';
import { Button, Card, Col, DatePicker, Form, Input, Row, Select } from 'antd';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const FormChuDe = () => {
  const [form] = Form.useForm();
  const { loading, record, setVisibleForm, edit, postDotDanhGiaModel, putDotDanhGiaModel } =
    useModel('quanlydotdanhgia');
  const { danhSach: danhSachHocKy, getAllKyHocByIdHinhThucModel } = useModel('kyhoc');
  const { danhSach: danhSachBieuBau } = useModel('bieumau');
  console.log('🚀 ~ file: Form.tsx:14 ~ FormChuDe ~ danhSachBieuBau', danhSachBieuBau);
  const { initialState } = useModel('@@initialState');
  const [allBieuMau, setAllBieuMau] = useState<BieuMau.Record[]>([]);
  const fetch = async () => {
    getAllKyHocByIdHinhThucModel(initialState?.currentUser?.hinh_thuc_dao_tao_id);
    getAllBieuMau({ loai: 'Đánh giá giảng viên' })
      .then((res) => {
        setAllBieuMau(res.data?.data);
      })
      .catch(console.error);
  };
  useEffect(() => {
    fetch();
  }, []);

  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Form
        labelCol={{ span: 24 }}
        onFinish={async (values: QuanLyDotDanhGia.Record) => {
          const thoiGianBatDau = values?.thoiGian?.[0] ?? values.thoiGianBatDau;
          const thoiGianKetThuc = values?.thoiGian?.[1] ?? values.thoiGianKetThuc;
          delete values.thoiGian;
          // eslint-disable-next-line no-underscore-dangle
          if (edit) {
            putDotDanhGiaModel({
              data: { ...values, thoiGianBatDau, thoiGianKetThuc },
              // eslint-disable-next-line no-underscore-dangle
              idDotDanhGia: record?._id,
            });
          } else
            postDotDanhGiaModel({
              ...values,
              noiDung: values.noiDung && values.noiDung.length > 0 ? values.noiDung : ' ',
              thoiGianBatDau,
              thoiGianKetThuc,
            });
        }}
        form={form}
      >
        <Row gutter={[16, 0]}>
          <Col xs={24}>
            <Form.Item
              name="idKyHoc"
              label="Kỳ học"
              rules={[...rules.required]}
              initialValue={record?.idKyHoc}
              style={{ marginBottom: 0 }}
            >
              <Select
                placeholder="Chọn kỳ học"
                showSearch
                filterOption={(input, option) => {
                  return (option?.children ?? '')
                    .toString()
                    .toLowerCase()
                    .includes(input.toLowerCase());
                }}
              >
                {danhSachHocKy?.map((item: any) => (
                  <Select.Option value={item?.id} key={item?.id}>
                    Kỳ {item?.ten_ky_nam_hoc} Năm học {item?.nam_hoc_id?.[1]}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
          <Col xs={24}>
            <Form.Item
              name="tieuDe"
              label="Tiêu đề"
              rules={[...rules.required]}
              initialValue={record?.tieuDe}
              style={{ marginBottom: 0 }}
            >
              <Input placeholder="Nhập tiêu đề" />
            </Form.Item>
          </Col>
          <Col xs={24}>
            <Form.Item
              name="noiDung"
              label="Nội dung"
              // rules={[...rules.required]}
              initialValue={record?.noiDung}
              style={{ marginBottom: 0 }}
            >
              <Input.TextArea rows={3} placeholder="Nhập nội dung" />
            </Form.Item>
          </Col>
          {/* <Col xs={24}>
            <Form.Item
              name="thoiGian"
              label="Thời gian bắt đầu - Thời gian kết thúc"
              rules={[...rules.required]}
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
          <Col xs={24}>
            <Form.Item
              name="idBieuMau"
              label="Biểu mẫu"
              rules={[...rules.required]}
              initialValue={record?.idBieuMau}
            >
              <Select
                placeholder="Chọn biểu mẫu"
                showSearch
                filterOption={(input, option) => {
                  return (option?.children ?? '')
                    .toString()
                    .toLowerCase()
                    .includes(input.toLowerCase());
                }}
              >
                {allBieuMau?.map((item: any) => (
                  // eslint-disable-next-line no-underscore-dangle
                  <Select.Option value={item?._id} key={item?._id}>
                    {item?.tieuDe}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            {!edit ? 'Thêm mới' : 'Lưu'}
          </Button>
          <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormChuDe;
