import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { EChucVuHoiDong } from '@/utils/constants';
import rules from '@/utils/rules';
import { includes } from '@/utils/utils';
import { Button, Card, Col, Form, Input, Row, Select, Spin } from 'antd';
import _ from 'lodash';
import { useState } from 'react';
import { useModel } from 'umi';

const FormCongTacVien = (props: {
  modelName: any;
  fieldName: 'CongTacVien' | 'ThanhVienHoiDong' | 'ThanhVienThamDu';
}) => {
  const [form] = Form.useForm();

  const { fieldName } = props;
  const model = useModel(props.modelName);
  const danhSach = model[`danhSach${fieldName}`];
  const setDanhSach = model[`setDanhSach${fieldName}`];
  const setVisibleForm = model[`setVisibleForm${fieldName}`];
  const edit = model[`edit${fieldName}`];
  const record = model[`record${fieldName}`];
  const [loaiChuTri, setLoaiChuTri] = useState<0 | 1>(edit ? (record?.userId ? 1 : 0) : 1);
  const { danhSach: danhSachUser, condition, setCondition, loading } = useModel('user');
  const [recordUser, setRecordUser] = useState<Login.Profile | undefined>(
    danhSachUser.find((item) => item?.id?.toString() === record?.userId),
  );

  const danhSachUserId =
    danhSach
      ?.filter((item: DeTaiKHCN.ThanhVienKHCN) => item?.userId)
      ?.map((item: DeTaiKHCN.ThanhVienKHCN) => item?.userId) ?? [];

  const danhSachUserFinal: any[] = danhSachUser?.filter(
    (item) => !danhSachUserId.includes(item.id.toString()),
  );
  const debouncedSearchUser = _.debounce((value) => {
    setCondition({ ...condition, ma_dinh_danh_ten: value?.trim() });
  }, 1000);
  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Form
        labelCol={{ span: 24 }}
        form={form}
        onFinish={(values) => {
          const listCtvTemp = [...danhSach];
          const payload = {
            ...values,
            maDinhDanh: loaiChuTri === 0 ? values?.maDinhDanh : recordUser?.ma_dinh_danh,
            ten: loaiChuTri === 0 ? values?.ten : recordUser?.name,
            userId: loaiChuTri === 0 ? undefined : values?.userId?.toString(),
            maDonVi: loaiChuTri === 0 ? values?.maDonVi : recordUser?.don_vi_id?.[1],
          };
          if (!edit) {
            listCtvTemp.push(payload);
          } else
            listCtvTemp.splice(record?.index ? record.index : 0, 1, {
              ...record,
              ...payload,
            });
          setDanhSach(listCtvTemp);
          setVisibleForm(false);
        }}
      >
        <Row gutter={[10, 0]}>
          <Col md={8}>
            <Form.Item label="Loại" initialValue={loaiChuTri} name="loai">
              <Select
                onChange={(val) => {
                  setLoaiChuTri(val);
                }}
                options={[
                  { label: 'Đã có trong hệ thống', value: 1 },
                  {
                    label: 'Chưa có trong hệ thống',
                    value: 0,
                  },
                ]}
              />
            </Form.Item>
          </Col>
          {loaiChuTri === 1 ? (
            <Col md={16}>
              <Form.Item
                label="Thành viên"
                initialValue={record?.userId ? Number(record?.userId) : undefined}
                rules={[...rules.required]}
                name={['userId']}
              >
                <Select
                  notFoundContent={loading ? <Spin spinning /> : undefined}
                  onChange={(val) => {
                    const user = danhSachUserFinal.find((item) => item.id === val);
                    form.setFieldsValue({
                      soDienThoai:
                        (user?.so_dien_thoai !== 'false' ? user?.so_dien_thoai : '') ||
                        record?.soDienThoai,
                      diaChi: user?.don_vi_id?.[1] || record?.diaChi,
                      chucVu: user?.chuc_danh || record?.chucVu,
                      tenDonVi: user?.ten_don_vi || record?.tenDonVi,
                      email:
                        (user?.email_to_chuc !== 'false' ? user?.email_to_chuc : '') ||
                        record?.email,
                    });
                    setRecordUser(user);
                  }}
                  onSearch={(value) => {
                    debouncedSearchUser(value);
                  }}
                  filterOption={(value, option) => includes(option?.label ?? '', value)}
                  showSearch
                  placeholder="Chọn thành viên"
                  options={_.uniqBy(
                    record?.userId
                      ? [
                          {
                            id: Number(record?.userId),
                            ma_dinh_danh: record?.maDinhDanh,
                            name: record?.ten,
                          },
                          ...danhSachUserFinal,
                        ]
                      : danhSachUserFinal,
                    'id',
                  ).map((item) => ({
                    value: item.id,
                    label: `${item.ma_dinh_danh} - ${item.name} (${
                      item.don_vi_id?.[1] ?? 'Chưa có đơn vị'
                    })`,
                  }))}
                />
              </Form.Item>
            </Col>
          ) : (
            <>
              <Col md={16}>
                <Form.Item
                  initialValue={record?.ten}
                  label="Họ tên"
                  labelCol={{ span: 24 }}
                  name={['ten']}
                  rules={[...rules.required, ...rules.ten]}
                >
                  <Input placeholder="Nhập họ và tên" />
                </Form.Item>
              </Col>
              <Col md={12}>
                <Form.Item
                  rules={[...rules.text, ...rules.length(30)]}
                  initialValue={record?.maDinhDanh}
                  label="Mã định danh"
                  name={['maDinhDanh']}
                >
                  <Input placeholder="Nhập mã định danh" />
                </Form.Item>
              </Col>
              <Col md={12}>
                <Form.Item
                  rules={[...rules.text, ...rules.length(30)]}
                  initialValue={record?.maDonVi}
                  label="Mã đơn vị công tác"
                  name={['maDonVi']}
                >
                  <Input placeholder="Nhập mã đơn vị" />
                </Form.Item>
              </Col>
            </>
          )}
          <Col md={12}>
            <Form.Item
              rules={[...rules.text, ...rules.length(100)]}
              initialValue={record?.tenDonVi}
              label="Tên đơn vị công tác"
              name={['tenDonVi']}
            >
              <Input placeholder="Nhập tên đơn vị" />
            </Form.Item>
          </Col>
          <Col md={12}>
            <Form.Item
              rules={[...rules.text, ...rules.length(50)]}
              initialValue={record?.chucVu !== 'false' ? record?.chucVu : undefined}
              label="Chức vụ"
              name={['chucVu']}
            >
              <Input placeholder="Nhập chức vụ" />
            </Form.Item>
          </Col>
          <Col md={12}>
            <Form.Item
              rules={[...rules.soDienThoai]}
              initialValue={record?.soDienThoai}
              label="Số điện thoại"
              name={['soDienThoai']}
            >
              <Input placeholder="Nhập SĐT" />
            </Form.Item>
          </Col>
          <Col md={12}>
            <Form.Item
              rules={[...rules.text, ...rules.length(200)]}
              initialValue={record?.diaChi}
              label="Địa chỉ công tác"
              name={['diaChi']}
            >
              <Input placeholder="Nhập địa chỉ công tác" />
            </Form.Item>
          </Col>
          {props.fieldName === 'ThanhVienHoiDong' && (
            <Col md={12}>
              <Form.Item
                rules={[...rules.required]}
                initialValue={record?.chucVuHoiDong}
                label="Chức vụ hội đồng"
                name={['chucVuHoiDong']}
              >
                <Select
                  placeholder="Chọn chức vụ"
                  options={Object.values(EChucVuHoiDong).map((item) => ({
                    label: item,
                    value: item,
                  }))}
                />
              </Form.Item>
            </Col>
          )}
          <Col md={12}>
            <Form.Item
              rules={
                props.fieldName === 'ThanhVienHoiDong'
                  ? [...rules.email, ...rules.required]
                  : [...rules.email]
              }
              initialValue={record?.email !== 'false' ? record?.email : undefined}
              label="Email"
              name={['email']}
            >
              <Input placeholder="Nhập email" />
            </Form.Item>
          </Col>
          <Col md={12}>
            <Form.Item
              rules={[...rules.text, ...rules.length(30)]}
              initialValue={record?.hocHam}
              label="Học hàm"
              name={['hocHam']}
            >
              <Input placeholder="Học hàm" />
            </Form.Item>
          </Col>
          <Col md={12}>
            <Form.Item
              rules={[...rules.text, ...rules.length(30)]}
              initialValue={record?.hocVi}
              label="Học vị"
              name={['hocVi']}
            >
              <Input placeholder="Học vị" />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>

          <Button
            onClick={() => {
              setVisibleForm(false);
            }}
          >
            Đóng
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormCongTacVien;
