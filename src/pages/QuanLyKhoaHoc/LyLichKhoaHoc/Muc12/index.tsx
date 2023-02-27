import Table from '@/components/Table/Table';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Modal, Popconfirm, Tooltip } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import Form from './Form';

const Muc12 = (props: { isView?: boolean }) => {
  const { recordLyLich, setVisibleFormMuc12, visibleFormMuc12, setEdit, setRecordLyLich } =
    useModel('lylichkhoahoc');
  const [recordMuc12, setRecordMuc12] = useState<LyLichKhoaHoc.Muc12>();

  const columns: IColumn<LyLichKhoaHoc.Muc12>[] = [
    {
      title: 'TT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
      render: (val) => val + 1,
    },
    {
      title: 'Tên và nội dung văn bằng',
      dataIndex: 'tenVaNoiDung',
      // align: 'center',
      // width: 150,
    },
    {
      title: 'Năm cấp',
      dataIndex: 'namCap',
      align: 'center',
      width: 150,
    },

    {
      title: 'Tác vụ',
      align: 'center',
      width: 120,
      hide: props?.isView,
      render: (record: LyLichKhoaHoc.Muc12) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button
              onClick={() => {
                setVisibleFormMuc12(true);
                setEdit(true);
                setRecordMuc12(record);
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
                  muc12: recordLyLich?.muc12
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
        data={recordLyLich?.muc12?.map((item, index) => ({ ...item, index }))}
      >
        {!props?.isView && (
          <Button
            size="small"
            onClick={() => {
              setVisibleFormMuc12(true);
              setEdit(false);
              setRecordMuc12(undefined);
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
        visible={visibleFormMuc12}
        onCancel={() => {
          setVisibleFormMuc12(false);
        }}
        footer={false}
        bodyStyle={{ padding: 0 }}
      >
        <Form record={recordMuc12} />
      </Modal>
    </>
  );
};

export default Muc12;
