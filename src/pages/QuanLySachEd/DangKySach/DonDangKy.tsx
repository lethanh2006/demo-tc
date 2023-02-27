import { EditOutlined } from '@ant-design/icons';
import { Button, Card, Descriptions, Drawer, Table } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';
import FormComponent from './components/Form';
import moment from 'moment';
import './components/style.less';

const DonDangKy = () => {
  const { getMyDangKySachEdModel, donDangKy, setVisibleForm, visibleForm } =
    useModel('dangkysached');
  const { record } = useModel('dotdangkyed');

  useEffect(() => {
    getMyDangKySachEdModel(record?._id);
  }, []);

  const columns = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Tên học phần',
      dataIndex: 'tenHocPhan',
      align: 'center',
    },
    {
      title: 'Nhóm học phần',
      dataIndex: 'nhomHocPhan',
      align: 'center',
    },
    {
      title: 'Tên giảng viên',
      dataIndex: 'tenGiangVien',
      align: 'center',
    },
    {
      title: 'Mã giảng viên',
      dataIndex: 'maGiangVien',
      align: 'center',
    },
  ];

  return (
    <>
      <Card title="Đơn đăng ký sách ED">
        <Descriptions
          bordered
          size="middle"
          colon={true}
          extra={
            <Button
              type="primary"
              onClick={() => {
                setVisibleForm(true);
              }}
              icon={<EditOutlined />}
              disabled={
                JSON.stringify(donDangKy) !== '{}' ||
                Number(moment(new Date()).diff(moment(record?.ngayKetThuc), 'minutes')) >= 0
                  ? true
                  : false
              }
            >
              Tạo đơn
            </Button>
          }
        >
          {JSON.stringify(donDangKy) !== '{}' ? (
            <>
              <Descriptions.Item label="Họ tên">{donDangKy?.hoTen}</Descriptions.Item>
              <Descriptions.Item label="Email">{donDangKy?.email}</Descriptions.Item>
              <Descriptions.Item label="Mã sinh viên">{donDangKy?.maSv}</Descriptions.Item>
              <Descriptions.Item label="Mã lớp">{donDangKy?.maLopHanhChinh}</Descriptions.Item>
              <Descriptions.Item label="Trạng thái thanh toán">
                {donDangKy?.trangThaiThanhToan}
              </Descriptions.Item>
              <Descriptions.Item label="Loại tài khoản">
                {donDangKy?.loaiTaiKhoanEd == '6Thang'
                  ? '6 Tháng'
                  : donDangKy?.loaiTaiKhoanEd == '12Thang'
                  ? '12 Tháng'
                  : 'Không có'}
              </Descriptions.Item>
              <Descriptions.Item label="IdentityCode">{donDangKy?.identityCode}</Descriptions.Item>
            </>
          ) : (
            <h1 style={{ display: 'flex', justifyContent: 'center' }}>Hiện tại chưa đăng ký!</h1>
          )}
        </Descriptions>
        <br />
        <h3>Học phần đăng ký</h3>
        <Table
          dataSource={donDangKy?.hocPhanDangKy?.map((values, i) => {
            return { ...values, index: i + 1 };
          })}
          columns={columns}
          pagination={false}
        />
        <div className="text--guide">
          <p>
            Hướng dẫn thanh toán: - Nếu sinh viên, phụ huynh sử dụng tài khoản BIDV thì mã thanh
            toán là: <b>{donDangKy?.identityCode}</b>
          </p>
          <p>- Sinh viên, phụ huynh có thể tham khảo hướng dẫn thanh toán chi tiết tại đây</p>
          <p>
            <b>
              Lưu ý: Sinh viên, phụ huynh vui lòng thanh toán chính xác số tiền yêu cầu (không làm
              tròn) để hệ thống ghi nhận giao dịch là hợp lệ
            </b>
          </p>
        </div>
      </Card>
      <Drawer width="800px" bodyStyle={{ padding: 0 }} placement="right" visible={visibleForm}>
        <FormComponent />
      </Drawer>
    </>
  );
};

export default DonDangKy;
