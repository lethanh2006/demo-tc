import { Form, Input } from 'antd';

const NhanXetDanhGia = () => {
  return (
    <>
      <h3 style={{ textAlign: 'center' }}>NHẬN XÉT, ĐÁNH GIÁ CỦA ĐƠN VỊ SỬ DỤNG VIÊN CHỨC</h3>
      <Form.Item label="" name="nhan_xet_cua_co_quan">
        <Input.TextArea rows={7} disabled />
      </Form.Item>
    </>
  );
};

export default NhanXetDanhGia;
