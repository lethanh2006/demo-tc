import { Form, Input } from 'antd';

const DacDiemLichSu = () => {
  return (
    <>
      <h3 style={{ textAlign: 'center' }}>ĐẶC ĐIỂM LỊCH SỬ BẢN THÂN</h3>
      <p>
        - Khai rõ: bị bắt, bị tù <i>(từ ngày tháng năm nào đến ngày tháng năm nào, ở đâu?)</i>, đã
        khai báo cho ai, những vấn đề gì? Bản thân có làm việc trong chế độ cũ{' '}
        <i>(cơ quan, đơn vị nào, địa điểm, chức danh, chức vụ, thời gian làm việc...)</i>
      </p>
      <Form.Item label="" name="dac_diem_lich_su_ban_than_1">
        <Input.TextArea rows={5} />
      </Form.Item>
      <p>
        - Tham gia hoặc có quan hệ với các tổ chức chính trị, kinh tế, xã hội nào ở nước ngoài{' '}
        <i>(làm gì, tổ chức nào, đặt trụ sở ở đâu...)</i>?
      </p>
      <Form.Item label="" name="dac_diem_lich_su_ban_than_2">
        <Input.TextArea rows={5} />
      </Form.Item>
      <p>
        - Có thân nhân <i>(Cha, Mẹ, Vợ, Chồng, con, anh chị em ruột)</i> ở nước ngoài{' '}
        <i>(làm gì, địa chỉ...)</i>?
      </p>
      <Form.Item label="" name="dac_diem_lich_su_ban_than_3">
        <Input.TextArea rows={5} />
      </Form.Item>
    </>
  );
};

export default DacDiemLichSu;
