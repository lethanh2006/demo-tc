import Table from '@/components/Table/Table';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Modal, Popconfirm, Tooltip } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import Form from './components/Form';

const QuaTrinhCongTac = (props: { isView?: boolean }) => {
  const {
    recordLyLich,
    setVisibleFormQuaTrinhCongTac,
    visibleFormQuaTrinhCongTac,
    setEdit,
    setRecordLyLich,
  } = useModel('lylichkhoahoc');
  const [recordQuaTrinh, setRecordQuaTrinh] = useState<LyLichKhoaHoc.QuaTrinhCongTac>();

  const columns: IColumn<LyLichKhoaHoc.QuaTrinhCongTac>[] = [
    {
      title: 'Thời gian công tác',
      render: (record: LyLichKhoaHoc.QuaTrinhCongTac) => (
        <div>
          {record?.tuNam} đến {record?.denNam}
        </div>
      ),
      align: 'center',
      width: 150,
    },
    {
      title: 'Vị trí công tác',
      dataIndex: 'viTriCongTac',
      align: 'center',
      width: 150,
    },
    {
      title: 'Tổ chức công tác',
      dataIndex: 'toChucCongTac',
      align: 'center',
      width: 150,
    },
    {
      title: 'Địa chỉ tổ chức',
      dataIndex: 'diaChiToChuc',
      align: 'center',
      width: '150px',
    },
    {
      title: 'Tác vụ',
      align: 'center',
      width: 120,
      hide: props?.isView,
      render: (record: LyLichKhoaHoc.QuaTrinhCongTac) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button
              onClick={() => {
                setVisibleFormQuaTrinhCongTac(true);
                setEdit(true);
                setRecordQuaTrinh(record);
              }}
              type="default"
              size="small"
              style={{ marginLeft: 5, marginBottom: 5 }}
            >
              <EditOutlined />
            </Button>
          </Tooltip>
          <Tooltip title="Xóa">
            <Popconfirm
              title="Bạn có chắc chắn muốn xóa ?"
              onConfirm={() => {
                setRecordLyLich({
                  ...recordLyLich,
                  quaTrinhCongTac: recordLyLich?.quaTrinhCongTac
                    ?.map((item, index) => ({ ...item, index }))
                    ?.filter((item) => item.index !== record.index),
                } as LyLichKhoaHoc.Record);
              }}
            >
              <Button style={{ marginLeft: 5 }} type="primary" size="small">
                <DeleteOutlined />
              </Button>
            </Popconfirm>
          </Tooltip>
        </>
      ),
    },
  ];

  return (
    <>
      <Table
        columns={columns?.filter((item) => item?.hide !== true)}
        otherProps={{ pagination: false, size: 'small' }}
        loading={false}
        data={recordLyLich?.quaTrinhCongTac?.map((item, index) => ({ ...item, index }))}
      >
        {!props?.isView && (
          <Button
            size="small"
            onClick={() => {
              setVisibleFormQuaTrinhCongTac(true);
              setEdit(false);
              setRecordQuaTrinh(undefined);
            }}
            style={{ marginBottom: 8 }}
            type="primary"
            icon={<PlusOutlined />}
          >
            Thêm mới
          </Button>
        )}
      </Table>
      <Modal
        destroyOnClose
        visible={visibleFormQuaTrinhCongTac}
        onCancel={() => {
          setVisibleFormQuaTrinhCongTac(false);
        }}
        footer={false}
        bodyStyle={{ padding: 0 }}
      >
        <Form recordQuaTrinh={recordQuaTrinh} />
      </Modal>
    </>
  );
};

export default QuaTrinhCongTac;
