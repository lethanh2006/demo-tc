import TableBase from '@/components/Table';
import type { IColumn } from '@/utils/interfaces';
import { EyeOutlined } from '@ant-design/icons';
import { Button, Tooltip, Modal, Typography } from 'antd';
import moment from 'moment';
import { useEffect } from 'react';
import { useModel } from 'umi';
import DonDangKy from './DonDangKy';

const DangKySach = () => {
  useEffect(() => {
    getDotDangKyEdPageableModel();
  }, []);

  const {
    getDotDangKyEdPageableModel,
    condition,
    setRecordDot,
    page,
    limit,
    loading,
    setRecord,
    setVisible,
    visible,
  } = useModel('dotdangkyed');

  const columns: IColumn<DangKySachEd.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Tên đợt',
      dataIndex: 'tenDot',
      align: 'center',
      width: 300,
      search: 'search',
      render: (val) => (
        <Typography.Paragraph
          style={{ marginBottom: 0 }}
          ellipsis={{ rows: 2, expandable: true, symbol: <span>Xem thêm</span> }}
        >
          {val}
        </Typography.Paragraph>
      ),
    },
    {
      title: 'Ngày bắt đầu',
      dataIndex: 'ngayBatDau',
      align: 'center',
      render: (val) => <p>{moment(val).format('HH:mm DD-MM-YYYY')}</p>,
    },
    {
      title: 'Ngày kết thúc',
      dataIndex: 'ngayKetThuc',
      align: 'center',
      render: (val) => <p>{moment(val).format('HH:mm DD-MM-YYYY')}</p>,
    },
    {
      title: 'Hình thức đào tạo',
      dataIndex: 'hinhThucDaoTaoId',
      align: 'center',
      render: (val) => (
        <p>
          {val === 8
            ? 'Đại học chính quy'
            : val === 7
            ? 'Đại học từ xa'
            : val === 6
            ? 'Vừa học vừa làm'
            : ' Bồi dưỡng ngắn hạn'}
        </p>
      ),
    },

    {
      title: 'Thao tác',
      align: 'center',
      width: 120,
      render: (record: DotDangKyEd.Record) => (
        <>
          <Tooltip title="Xem đơn">
            <Button
              type="primary"
              disabled={record?.active ? false : true}
              onClick={() => {
                setRecord(record);
                setRecordDot(record);
                setVisible(true);
              }}
              shape="circle"
              icon={<EyeOutlined />}
            />
          </Tooltip>
        </>
      ),
    },
  ];

  return (
    <div>
      <TableBase
        title="Đợt đăng ký sách ED"
        columns={columns}
        getData={() => getDotDangKyEdPageableModel()}
        dependencies={[page, limit, condition]}
        modelName="dotdangkyed"
        loading={loading}
        hascreate={false}
        formType="Drawer"
        widthDrawer="50%"
      />

      <Modal
        width="1200px"
        bodyStyle={{ padding: 0 }}
        destroyOnClose
        footer={<Button onClick={() => setVisible(false)}>Đóng</Button>}
        visible={visible}
        onCancel={() => setVisible(false)}
      >
        <DonDangKy />
      </Modal>
    </div>
  );
};

export default DangKySach;
