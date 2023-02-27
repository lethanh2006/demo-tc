import rules from '@/utils/rules';
import { includes } from '@/utils/utils';
import { Button, Card, Form, Select } from 'antd';
import { useModel } from 'umi';

const FormGiangVienHD = () => {
  const [form] = Form.useForm();

  const {
    danhSachUser,
    recordThanhVien,
    setVisibleFormThanhVien,
    editThanhVien,
    danhSachThanhVien,
    setDanhSachThanhVien,
  } = useModel('khaibaonckh');
  const { postLyLichKhoaHocModel } = useModel('lylichkhoahoc');

  return (
    <Card title={editThanhVien ? 'Chỉnh sửa giảng viên HD' : 'Thêm mới giảng viên HD'}>
      <Form
        labelCol={{ span: 24 }}
        form={form}
        onFinish={async (values) => {
          const listThanhVienTemp = [...danhSachThanhVien];
          const response = await postLyLichKhoaHocModel({ userId: values?.nguoiKhaiBao });
          if (!editThanhVien) {
            listThanhVienTemp.push({ ...values, nguoiKhaiBao: response });
          } else
            listThanhVienTemp.splice(recordThanhVien?.index ? recordThanhVien.index - 1 : 0, 1, {
              ...values,
              nguoiKhaiBao: response,
            });
          setDanhSachThanhVien(listThanhVienTemp);
          setVisibleFormThanhVien(false);
        }}
      >
        <Form.Item
          name={['nguoiKhaiBao']}
          label="Thành viên"
          rules={[...rules.required]}
          style={{ marginBottom: 6 }}
          initialValue={recordThanhVien?.nguoiKhaiBao?.userId}
        >
          <Select
            filterOption={(value, option: any) => {
              return includes(option?.label, value);
            }}
            showSearch
            placeholder="Tìm kiếm giảng viên theo họ và tên"
            options={danhSachUser?.map((item) => ({
              value: item._id,
              label: `${item.maSv} - ${item.hoTen}`,
            }))}
          />
        </Form.Item>

        <Form.Item style={{ textAlign: 'center', marginBottom: 0, marginTop: 20 }}>
          <Button style={{ marginRight: 8 }} htmlType="submit" type="primary">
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

export default FormGiangVienHD;
