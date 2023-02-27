const HuongDanKeKhai = () => {
  return (
    <div style={{ maxWidth: 400 }}>
      <u>
        <b>Hướng dẫn khai báo</b>
      </u>
      <div>
        <b>Bước 1:</b> Xác nhận thông tin đã được khai báo tại loại <b>{'Được khai báo'}</b> Trường
        hợp đã được người khác khai báo - có thông tin tại loại <b>{'Được khai báo'}</b>:
      </div>
      <div>
        - Thông tin khai báo sẽ hiện thị ở trạng thái {'Duyệt/Chưa duyệt'}. Vui lòng không khai báo
        lại các thông tin này.
      </div>
      <div>
        Trường hợp không được người khác khai báo - không có thông tin tại loại{' '}
        <b>{'Được khai báo'}</b>:
      </div>
      <div>- Vui lòng chuyển sang bước 2 - tự kê khai thông tin</div>
      <div>
        <b>Bước 2:</b> Tự kê khai thông tin
      </div>
      <div>
        - Người kê khai chỉ tự kê khai thông tin cho những công trình chưa xuất hiện tại loại{' '}
        <b>{'Được khai báo'}</b>
      </div>
      <div>- Đối với đề tài/nhiệm vụ KHCN:</div>
      <div>
        + Trường hợp người kê khai là chủ nhiệm đề tài, vui lòng kê khai đầy đủ danh sách của tất cả
        các thành viên. Thành viên thuộc PTIT bắt buộc phải được khai báo là{' '}
        <b>{'Đã có trong hệ thống'}</b>. Liên lạc với p.QLKH nếu không tìm được thông tin thành
        viên.
      </div>
      <div>
        + Trường hợp người kê khai là thành viên chính/thành viên của đề tài, vui lòng chỉ kê khai
        danh sách thành viên cho người kê khai (01 người)
      </div>
    </div>
  );
};

export default HuongDanKeKhai;
