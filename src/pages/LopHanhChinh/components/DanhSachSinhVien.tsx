import studentIcon from '@/assets/student.png';
import TableBaseStatic from '@/components/Table/Table';
import type { APILopHanhChinh } from '@/services/LopHanhChinh';
import type { IColumn } from '@/utils/interfaces';
import { Avatar, Col, Descriptions, Modal, Row, Tabs } from 'antd';
import moment from 'moment';
import { useState } from 'react';
import KetQuaHocTapSinhVien from './KetQuaHocTap';

const DanhSachSinhVien = (props: {
  data: APILopHanhChinh.ISinhVienDiemHanhChinh[];
  isGiangVien: boolean;
}) => {
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [record, setRecord] = useState<APILopHanhChinh.ISinhVienDiemHanhChinh>();
  const { data, isGiangVien } = props;

  const onCell = (rec: APILopHanhChinh.ISinhVienDiemHanhChinh) => ({
    onClick: () => {
      setRecord(rec);
      setModalVisible(true);
    },
    style: { cursor: 'pointer' },
  });

  let columns: IColumn<APILopHanhChinh.ISinhVienDiemHanhChinh>[] = [
    {
      dataIndex: 'index',
      title: 'STT',
      width: 60,
      align: 'center',
      onCell,
    },
    {
      dataIndex: 'avatar_path',
      title: 'Ảnh',
      width: 60,
      align: 'center',
      render: (path) => <Avatar src={path || studentIcon} />,
      onCell,
    },
    {
      dataIndex: 'name',
      title: 'Họ tên',
      width: 120,
      onCell,
      search: 'search',
    },
    {
      dataIndex: 'ma_dinh_danh',
      title: 'Mã sinh viên',
      width: 80,
      align: 'center',
      onCell,
      search: 'search',
    },
  ];

  if (isGiangVien)
    columns = columns.concat([
      {
        dataIndex: ['diemTongKet', 'diem_tich_luy_thang_4'],
        title: 'Điểm TB tích lũy (hệ 4)',
        align: 'center',
        width: 60,
        render: (val) => val ?? '--',
        onCell,
      },
      {
        dataIndex: ['diemTongKet', 'tong_so_tin_chi_tich_luy'],
        title: 'Tổng số tín chỉ tích lũy',
        align: 'center',
        width: 60,
        onCell,
      },
      {
        dataIndex: 'tong_so_tin_chi_truot',
        title: 'Tổng số tín chỉ trượt',
        align: 'center',
        width: 60,
        onCell,
      },
    ]);

  return (
    <>
      <TableBaseStatic
        data={data.map((item, index) => ({
          ...item,
          index: index + 1,
          tong_so_tin_chi_truot:
            item.diemTongKet?.tong_so_tin_chi_da_hoc - item.diemTongKet?.tong_so_tin_chi_tich_luy,
        }))}
        columns={columns}
      />

      <Modal
        title="Thông tin sinh viên"
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        okButtonProps={{ hidden: true }}
        cancelText="Đóng"
        width={900}
        bodyStyle={{ paddingTop: 0 }}
      >
        <Tabs>
          <Tabs.TabPane tab="Thông tin chung" key="1">
            <Row align="middle" gutter={[0, 12]}>
              <Col span={24} md={8} style={{ textAlign: 'center' }}>
                <Avatar
                  src={record?.avatar_path || studentIcon}
                  size={{ xs: 80, sm: 128, md: 128, lg: 160, xl: 160, xxl: 160 }}
                />
              </Col>
              <Col span={24} md={16}>
                <Descriptions bordered column={1}>
                  <Descriptions.Item label="Họ và tên">{record?.name}</Descriptions.Item>
                  <Descriptions.Item label="Mã sinh viên">{record?.ma_dinh_danh}</Descriptions.Item>
                  <Descriptions.Item label="Email">{record?.email}</Descriptions.Item>
                  <Descriptions.Item label="Giới tính">
                    {record?.gioi_tinh === '0' ? 'Nam' : 'Nữ'}
                  </Descriptions.Item>
                  {isGiangVien && (
                    <>
                      <Descriptions.Item label="Ngày sinh">
                        {record?.ngay_sinh &&
                          moment(record.ngay_sinh, 'YYYY-MM-DD').format('DD/MM/YYYY')}
                      </Descriptions.Item>

                      <Descriptions.Item label="Số điện thoại">
                        {record?.so_dien_thoai}
                      </Descriptions.Item>
                    </>
                  )}
                </Descriptions>
              </Col>
            </Row>
          </Tabs.TabPane>

          {isGiangVien && (
            <Tabs.TabPane tab="Kết quả học tập" key="2">
              <KetQuaHocTapSinhVien sinhVien={record} />
            </Tabs.TabPane>
          )}
        </Tabs>
      </Modal>
    </>
  );
};

export default DanhSachSinhVien;
