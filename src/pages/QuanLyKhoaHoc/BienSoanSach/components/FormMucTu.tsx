import rules from '@/utils/rules';
import { includes } from '@/utils/utils';
import { Button, Card, Form, InputNumber, Select } from 'antd';
import { useModel } from 'umi';

const FormMucTu = () => {
  const [form] = Form.useForm();

  const {
    danhSachUser,
    recordMucTu,
    setVisibleFormMucTu,
    editMucTu,
    danhSachMucTu,
    setDanhSachMucTu,
  } = useModel('khaibaonckh');
  const { postLyLichKhoaHocModel } = useModel('lylichkhoahoc');

  return (
    <Card title={editMucTu ? 'Chỉnh sửa thành viên' : 'Thêm mới thành viên'}>
      <Form
        labelCol={{ span: 24 }}
        form={form}
        onFinish={async (values) => {
          const listMucTuTemp = [...danhSachMucTu];
          const response = await postLyLichKhoaHocModel({ userId: values?.idTacGia });
          if (!editMucTu) {
            listMucTuTemp.push({ ...values, idTacGia: response });
          } else
            listMucTuTemp.splice(recordMucTu?.index ? recordMucTu.index - 1 : 0, 1, {
              ...values,
              idTacGia: response,
            });
          setDanhSachMucTu(listMucTuTemp);
          setVisibleFormMucTu(false);
        }}
      >
        <Form.Item
          name={['idTacGia']}
          label="Thành viên"
          rules={[...rules.required]}
          style={{ marginBottom: 6 }}
          initialValue={recordMucTu?.nguoiKhaiBao?.userId}
        >
          <Select
            filterOption={(value, option: any) => {
              return includes(option?.label, value);
            }}
            showSearch
            placeholder="Tìm kiếm thành viên theo họ và tên"
            options={danhSachUser?.map((item) => ({
              value: item._id,
              label: `${item.maSv}-${item.hoTen}`,
            }))}
          />
        </Form.Item>
        <Form.Item
          labelCol={{ span: 8 }}
          name={['mucTu']}
          label="Mục từ"
          rules={[...rules.required]}
          style={{ marginBottom: 6 }}
        >
          <InputNumber min={0} max={1000000000} placeholder="Mục từ" />
        </Form.Item>
        <Form.Item style={{ textAlign: 'center', marginBottom: 0, marginTop: 20 }}>
          <Button style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Lưu
          </Button>

          <Button
            onClick={() => {
              setVisibleFormMucTu(false);
            }}
          >
            Đóng
          </Button>
        </Form.Item>
      </Form>{' '}
    </Card>
  );
};

export default FormMucTu;
