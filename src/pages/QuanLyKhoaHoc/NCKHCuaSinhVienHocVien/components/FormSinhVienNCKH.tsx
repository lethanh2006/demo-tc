import rules from '@/utils/rules';
import { includes } from '@/utils/utils';
import { Button, Card, Form, Input, Select } from 'antd';
import _ from 'lodash';
import { useState } from 'react';
import { useModel } from 'umi';

const FormSinhVienNCKH = () => {
  const [form] = Form.useForm();
  const {
    danhSachSinhVien,
    recordSinhVienNCKH,
    setVisibleFormSinhVienNCKH,
    editSinhVienNCKH,
    danhSachSinhVienNCKH,
    setDanhSachSinhVienNCKH,
    setConditionUser,
    conditionUser,
    loading,
  } = useModel('khaibaonckh');
  const { postLyLichKhoaHocModel } = useModel('lylichkhoahoc');
  const { danhSach } = useModel('donvi');
  const [loai, setLoai] = useState<0 | 1>(
    !recordSinhVienNCKH || recordSinhVienNCKH?.nguoiKhaiBao?.userId ? 1 : 0,
  );
  const debouncedSearchUser = _.debounce((value) => {
    setConditionUser({
      ...conditionUser,
      ma_dinh_danh_ten: value,
    });
  }, 1000);

  return (
    <Card title={editSinhVienNCKH ? 'Chỉnh sửa sinh viên' : 'Thêm mới sinh viên'}>
      <Form
        labelCol={{ span: 24 }}
        form={form}
        onFinish={async (values) => {
          const listSinhVienNCKHTemp = [...danhSachSinhVienNCKH];
          const response = await postLyLichKhoaHocModel(
            loai === 1
              ? { userId: values?.nguoiKhaiBao }
              : { lyLich: { ...values, loai: undefined, vaiTroKhcn: undefined } },
          );
          if (!editSinhVienNCKH) {
            listSinhVienNCKHTemp.push({ ...values, nguoiKhaiBao: response });
          } else
            listSinhVienNCKHTemp.splice(
              recordSinhVienNCKH?.index ? recordSinhVienNCKH.index - 1 : 0,
              1,
              {
                ...values,
                nguoiKhaiBao: response,
              },
            );
          setDanhSachSinhVienNCKH(listSinhVienNCKHTemp);
          setVisibleFormSinhVienNCKH(false);
        }}
      >
        <Form.Item name="loai" initialValue={loai} label="Loại">
          <Select
            onChange={(val) => setLoai(val)}
            options={[
              { value: 0, label: 'Chưa có tài khoản trong hệ thống' },
              { value: 1, label: 'Đã có tài khoản trong hệ thống' },
            ]}
          />
        </Form.Item>

        {loai === 1 ? (
          <Form.Item
            extra="Tìm kiếm sinh viên theo họ và tên hoặc mã định danh"
            name={['nguoiKhaiBao']}
            label="Sinh viên"
            rules={[...rules.required]}
            style={{ marginBottom: 6 }}
            initialValue={recordSinhVienNCKH?.nguoiKhaiBao?.userId}
          >
            <Select
              onChange={(val) => {
                const user = danhSachSinhVien?.find((item) => item.id === val);
                const khoa = danhSach?.find((item) => item.ma_don_vi === user?.don_vi_id?.[1]);
                form.setFieldsValue({
                  khoaVien: khoa?.ten_don_vi,
                });
              }}
              loading={loading}
              onSearch={(value) => {
                debouncedSearchUser(value);
              }}
              filterOption={(value, option: any) => {
                return includes(option?.label, value);
              }}
              showSearch
              placeholder="Sinh viên"
              options={_.uniqBy(
                editSinhVienNCKH
                  ? [
                      ...danhSachSinhVien,
                      {
                        ...recordSinhVienNCKH,
                        id: recordSinhVienNCKH?.nguoiKhaiBao?.userId,
                        ma_dinh_danh: recordSinhVienNCKH?.nguoiKhaiBao?.maDinhDanh,
                        name: recordSinhVienNCKH?.nguoiKhaiBao?.hoVaTen,
                      },
                    ]
                  : danhSachSinhVien,
                'ma_dinh_danh',
              )?.map((item) => ({
                value: item.id,
                label: `${item.ma_dinh_danh} - ${item.name}`,
              }))}
            />
          </Form.Item>
        ) : (
          <>
            <Form.Item
              initialValue={recordSinhVienNCKH?.nguoiKhaiBao?.hoVaTen}
              name={['hoVaTen']}
              label="Họ và tên"
              rules={[...rules.required, ...rules.ten]}
              style={{ marginBottom: 6 }}
            >
              <Input placeholder="Nhập họ và tên" />
            </Form.Item>
            <Form.Item
              initialValue={recordSinhVienNCKH?.nguoiKhaiBao?.maDinhDanh}
              name={['maDinhDanh']}
              label="Mã định danh"
              rules={[...rules.required, ...rules.length(30)]}
              style={{ marginBottom: 6 }}
            >
              <Input placeholder="Mã định danh" />
            </Form.Item>
          </>
        )}

        <Form.Item
          name={['khoaVien']}
          label="Khoa/viện"
          rules={[...rules.required, ...rules.text, ...rules.length(200)]}
          style={{ marginBottom: 6 }}
          initialValue={recordSinhVienNCKH?.khoaVien}
        >
          <Input placeholder="Khoa/viện" />
        </Form.Item>
        <Form.Item
          name={['lop']}
          label="Lớp - khóa"
          rules={[...rules.required, ...rules.text, ...rules.length(200)]}
          style={{ marginBottom: 6 }}
          initialValue={recordSinhVienNCKH?.lop}
        >
          <Input placeholder="Lớp - khóa" />
        </Form.Item>

        <Form.Item style={{ textAlign: 'center', marginBottom: 0, marginTop: 20 }}>
          <Button style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>

          <Button
            onClick={() => {
              setVisibleFormSinhVienNCKH(false);
            }}
          >
            Đóng
          </Button>
        </Form.Item>
      </Form>{' '}
    </Card>
  );
};

export default FormSinhVienNCKH;
