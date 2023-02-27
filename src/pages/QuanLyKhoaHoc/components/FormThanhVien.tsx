import type { ELoaiCongTrinhKhoaHoc } from '@/utils/constants';
import { EHocHam, EHocVi } from '@/utils/constants';
import rules from '@/utils/rules';
import { includes, uploadMultiFile } from '@/utils/utils';
import { Button, Card, Col, Form, Input, Row, Select, Spin } from 'antd';
import _ from 'lodash';
import { useState } from 'react';
import { useModel } from 'umi';

const FormThanhVien = (props: { listVaiTro: any; type: ELoaiCongTrinhKhoaHoc }) => {
  const [form] = Form.useForm();

  const {
    danhSachUser,
    recordThanhVien,
    setVisibleFormThanhVien,
    editThanhVien,
    danhSachThanhVien,
    setDanhSachThanhVien,
    setConditionUser,
    conditionUser,
    loading: loadingUser,
  } = useModel('khaibaonckh');
  const { postLyLichKhoaHocModel, loading } = useModel('lylichkhoahoc');
  const [loai, setLoai] = useState<0 | 1>(
    !recordThanhVien || recordThanhVien?.nguoiKhaiBao?.userId ? 1 : 0,
  );

  const [maDonVi, setMaDonVi] = useState<string>(recordThanhVien?.maDonVi ?? '');

  const debouncedSearchUser = _.debounce((value) => {
    setConditionUser({
      ...conditionUser,
      ma_dinh_danh_ten: value,
    });
  }, 1000);

  // useEffect(() => {
  //   return () => {
  //     setDanhSachUser([]);
  //   };
  // }, []);

  return (
    <Card title={editThanhVien ? 'Chỉnh sửa thành viên' : 'Thêm mới thành viên'}>
      <Form
        layout="vertical"
        form={form}
        onFinish={async (values) => {
          values.maDonVi = maDonVi;
          const listThanhVienTemp = [...danhSachThanhVien];
          const response = await postLyLichKhoaHocModel(
            loai === 1
              ? { userId: values?.nguoiKhaiBao }
              : { lyLich: { ...values, loai: undefined, vaiTroKhcn: undefined } },
          );
          const xacNhanChuBienThamGiaViet = await uploadMultiFile(
            values?.xacNhanChuBienThamGiaViet?.fileList ?? [],
          );
          if (!editThanhVien) {
            listThanhVienTemp.push({
              ...values,
              xacNhanChuBienThamGiaViet,
              nguoiKhaiBao: response,
            });
          } else
            listThanhVienTemp.splice(recordThanhVien?.index ? recordThanhVien.index - 1 : 0, 1, {
              ...values,
              xacNhanChuBienThamGiaViet,
              nguoiKhaiBao: response,
            });
          setDanhSachThanhVien(listThanhVienTemp);
          setVisibleFormThanhVien(false);
        }}
      >
        <Form.Item name="loai" initialValue={1} label="Loại" style={{ marginBottom: 10 }}>
          <Select
            onChange={(val) => setLoai(val)}
            options={[
              { value: 1, label: 'Cán bộ / Giảng viên trong Học viện' },
              { value: 0, label: 'Người ngoài Học viện' },
            ]}
          />
        </Form.Item>

        {loai === 1 ? (
          <>
            <Form.Item
              name={['nguoiKhaiBao']}
              label="Họ và tên"
              rules={[...rules.required]}
              style={{ marginBottom: 10 }}
              initialValue={recordThanhVien?.nguoiKhaiBao?.userId}
            >
              <Select
                onChange={(val) => {
                  const user = danhSachUser.find((item) => item.id === val);
                  form.setFieldsValue({
                    soDienThoai:
                      (user?.so_dien_thoai !== 'false' ? user?.so_dien_thoai : '') ||
                      recordThanhVien?.soDienThoai,
                    donViCongTac: user?.ten_don_vi,
                    email:
                      typeof user?.email_to_chuc === 'string'
                        ? user?.email_to_chuc
                        : recordThanhVien?.email ?? '',
                  });
                  setMaDonVi(user?.don_vi_id?.[1]?.toString() ?? '');
                }}
                notFoundContent={loadingUser || loading ? <Spin spinning /> : undefined}
                onSearch={(value) => debouncedSearchUser(value)}
                filterOption={(value, option: any) => {
                  return includes(option?.label, value);
                }}
                showSearch
                placeholder="Tìm kiếm theo Họ tên hoặc Mã định danh"
                options={_.uniqBy(
                  editThanhVien
                    ? [
                        ...danhSachUser,
                        {
                          ...recordThanhVien,
                          id: recordThanhVien?.nguoiKhaiBao?.userId,
                          ma_dinh_danh: recordThanhVien?.nguoiKhaiBao?.maDinhDanh,
                          name: recordThanhVien?.nguoiKhaiBao?.hoVaTen,
                        },
                      ]
                    : danhSachUser,
                  'ma_dinh_danh',
                )
                  ?.filter((item) => !item?.ma_dinh_danh?.includes('TG'))
                  ?.map((item) => ({
                    value: item.id,
                    label: `${item.ma_dinh_danh} - ${item.name}`,
                  }))}
              />
            </Form.Item>
            <Form.Item
              name={['donViCongTac']}
              label="Đơn vị công tác"
              rules={[...rules.required, ...rules.length(200), ...rules.text]}
              style={{ marginBottom: 10 }}
              initialValue={recordThanhVien?.donViCongTac}
            >
              <Input placeholder="Đơn vị công tác" />
            </Form.Item>
          </>
        ) : (
          <>
            <Form.Item
              initialValue={recordThanhVien?.nguoiKhaiBao?.hoVaTen}
              name={['hoVaTen']}
              label="Họ và tên"
              rules={[...rules.required, ...rules.ten]}
              style={{ marginBottom: 10 }}
            >
              <Input placeholder="Nhập họ và tên" />
            </Form.Item>
            <Form.Item
              initialValue={recordThanhVien?.diaChiCongTac}
              rules={[...rules.required, ...rules.text, ...rules.length(200)]}
              style={{ marginBottom: 10 }}
              label="Cơ quan công tác"
              name={'diaChiCongTac'}
            >
              <Input.TextArea rows={3} placeholder="Nhập tên cơ quan, địa chỉ" />
            </Form.Item>
          </>
        )}

        <Row gutter={[10, 0]}>
          <Col xs={24} sm={12}>
            <Form.Item
              name={['soDienThoai']}
              label="Số điện thoại"
              rules={[...rules.soDienThoai]}
              style={{ marginBottom: 10 }}
              initialValue={recordThanhVien?.soDienThoai}
            >
              <Input placeholder="Nhập Số điện thoại" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item
              name={['email']}
              label="Email"
              rules={[...rules.email]}
              style={{ marginBottom: 10 }}
              initialValue={recordThanhVien?.email}
            >
              <Input placeholder="Nhập Email" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item
              name={['hocHam']}
              label="Học hàm"
              style={{ marginBottom: 10 }}
              initialValue={recordThanhVien?.hocHam}
            >
              <Select
                allowClear
                placeholder="Học hàm"
                options={Object.values(EHocHam)?.map((item) => ({
                  value: item,
                  label: item,
                }))}
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item
              name={['hocVi']}
              label="Học vị"
              style={{ marginBottom: 10 }}
              initialValue={recordThanhVien?.hocVi}
            >
              <Select
                allowClear
                placeholder="Học vị"
                options={Object.values(EHocVi)?.map((item) => ({
                  value: item,
                  label: item,
                }))}
              />
            </Form.Item>
          </Col>
        </Row>

        {props.listVaiTro ? (
          <Form.Item
            name={['vaiTroKhcn']}
            label="Vai trò"
            rules={[...rules.required]}
            style={{ marginBottom: 10 }}
            initialValue={recordThanhVien?.vaiTroKhcn}
          >
            <Select
              placeholder="Chọn Vai trò của thành viên"
              options={Object.values(props?.listVaiTro)?.map((item) => ({
                value: item,
                label: item,
              }))}
            />
          </Form.Item>
        ) : null}

        {/* {props.type === ELoaiCongTrinhKhoaHoc.GIAO_TRINH_SACH_CHUONG_SACH && (
          <>
            <Form.Item
              name={['soLuongChuong']}
              label="Số lượng chương/phần tác giả tham gia viết"
              rules={[...rules.required]}
              style={{ marginBottom: 10 }}
              initialValue={recordThanhVien?.soLuongChuong}
            >
              <InputNumber
                style={{ width: '100%' }}
                min={1}
                max={10000}
                placeholder="Nhập số lượng"
              />
            </Form.Item>
            <Form.Item
              name={['xacNhanChuBienThamGiaViet']}
              label="Xác nhận của chủ biên về số lượng chương/phần tác giả tham gia viết"
              rules={[...rules.required]}
              style={{ marginBottom: 10 }}
              initialValue={renderFileList(recordThanhVien?.xacNhanChuBienThamGiaViet ?? [])}
            >
              <Upload
                otherProps={{
                  maxCount: 5,
                  accept: '.pdf, .doc, .docx, image/png, .jpg',
                  multiple: false,
                  showUploadList: { showDownloadIcon: false },
                }}
              />
            </Form.Item>
          </>
        )} */}

        <Form.Item style={{ textAlign: 'center', marginBottom: 0, marginTop: 20 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>

          <Button
            onClick={() => {
              setVisibleFormThanhVien(false);
            }}
          >
            Đóng
          </Button>
        </Form.Item>
      </Form>{' '}
    </Card>
  );
};

export default FormThanhVien;
