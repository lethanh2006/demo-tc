/* eslint-disable no-underscore-dangle */
import TableBase from '@/components/Table';
import type { ThacMacDiem } from '@/services/ThacMacDiem/typings';
import type { IColumn } from '@/utils/interfaces';
import { EyeOutlined } from '@ant-design/icons';
import { Button, Modal, Tag, Tooltip, Typography } from 'antd';
import Form from './components/FormGuiThacMac';
import React, { useEffect, useState } from 'react';
import { useModel } from 'umi';
import DetailThacMac from './components/DetailThacMac';

const ThacMacDiemComponent = () => {
  const { getAllKyHocSinhVienModel, danhSach } = useModel('kyhoc');
  const { loading, page, limit, condition, setRecord, sinhVienGetPageableModel } =
    useModel('thacmacdiem');
  const [visibleDetail, setVisibleDetail] = useState<boolean>(false);
  const { Text } = Typography;
  useEffect(() => {
    if (!danhSach || !danhSach.length) getAllKyHocSinhVienModel(false);
  }, []);

  const columns: IColumn<ThacMacDiem.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 60,
    },
    {
      title: 'Trạng thái',
      dataIndex: ['daDuyet'],
      align: 'center',
      width: 100,
      render: (val) => (
        <Tag color={val ? '#28a745' : '#dc3545'}>{val ? 'Đã trả lời' : 'Chưa trả lời'}</Tag>
      ),
      search: 'filter',
    },
    {
      title: 'Kỳ học',
      dataIndex: 'maKyHoc',
      align: 'center',
      width: 80,
    },
    {
      title: 'Học phần',
      dataIndex: 'tenHocPhan',
      align: 'center',
      width: 120,
      render: (val, record) => (
        <div>
          {record?.maHocPhan} - {val}
        </div>
      ),
    },
    {
      title: 'Nội dung',
      dataIndex: 'noiDung',
      render: (s) => <Typography.Paragraph ellipsis={{ rows: 3 }}>{s}</Typography.Paragraph>,
      width: 200,
    },
    {
      title: 'File đính kèm',
      dataIndex: 'urlDinhKem',
      align: 'center',
      width: 120,
      render: (val: string[]) =>
        val?.length ? (
          <>
            {val?.map((item) => (
              <>
                <a href={item} key={item} target="_blank" rel="noreferrer">
                  File đính kèm
                </a>
                <br />
              </>
            ))}
          </>
        ) : (
          ''
        ),
    },

    {
      title: 'Thao tác',
      align: 'center',
      width: 60,
      fixed: 'right',
      render: (record: ThacMacDiem.Record) => (
        <>
          <Tooltip title="Chi tiết">
            <Button
              onClick={() => {
                setRecord(record);
                setVisibleDetail(true);
              }}
              type="primary"
              shape="circle"
            >
              <EyeOutlined />
            </Button>
          </Tooltip>
        </>
      ),
    },
  ];

  return (
    <>
      <div style={{ marginBottom: '16px' }}>
        <Text italic>
          * Lưu ý: Khi phát hiện có sự khác biệt giữa điểm thi đã công bố và điểm được nhập, sinh
          viên có trách nhiệm thông báo cho Trung tâm Khảo thí để được xem xét, giải quyết. Thời hạn
          thắc mắc chậm nhất là 07 ngày kể từ ngày công bố điểm.
          <br />
          Để phúc khảo vui lòng đăng ký "ĐƠN ĐỀ NGHỊ XEM XÉT ĐIỂM THI KẾT THÚC HỌC PHẦN" tại chức
          năng Dịch vụ một cửa.
        </Text>
      </div>
      <TableBase
        columns={columns}
        getData={sinhVienGetPageableModel}
        loading={loading}
        hascreate
        dependencies={[page, limit, condition]}
        modelName="thacmacdiem"
        Form={Form}
        hideCard
      />
      <Modal
        footer={
          <Button
            onClick={() => {
              setVisibleDetail(false);
            }}
          >
            Đóng
          </Button>
        }
        title="Chi tiết thắc mắc"
        width={800}
        visible={visibleDetail}
        onCancel={() => setVisibleDetail(false)}
      >
        <DetailThacMac />
      </Modal>
    </>
  );
};

export default ThacMacDiemComponent;
