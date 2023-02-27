import Table from '@/components/Table/Table';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Modal, Popconfirm, Tooltip } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import Form from './Form';

const Muc15 = (props: { isView?: boolean }) => {
  const { recordLyLich, setVisibleFormMuc15, visibleFormMuc15, setEdit, setRecordLyLich } =
    useModel('lylichkhoahoc');
  const [recordMuc15, setRecordMuc15] = useState<LyLichKhoaHoc.Muc15>();

  const columns: IColumn<LyLichKhoaHoc.Muc15>[] = [
    {
      title: 'TT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
      render: (val) => val + 1,
    },
    {
      title: 'Hình thức và nội dung giải thưởng',
      dataIndex: 'hinhThucVaNoiDung',
      // align: 'center',
      // width: 150,
    },
    {
      title: 'Năm tặng thưởng',
      dataIndex: 'namTangThuong',
      align: 'center',
      width: 150,
    },

    {
      title: 'Tác vụ',
      align: 'center',
      width: 120,
      hide: props?.isView,
      render: (record: LyLichKhoaHoc.Muc15) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button
              onClick={() => {
                setVisibleFormMuc15(true);
                setEdit(true);
                setRecordMuc15(record);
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
                  muc15: recordLyLich?.muc15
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
        data={recordLyLich?.muc15?.map((item, index) => ({ ...item, index }))}
      >
        {!props?.isView && (
          <Button
            size="small"
            onClick={() => {
              setVisibleFormMuc15(true);
              setEdit(false);
              setRecordMuc15(undefined);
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
        visible={visibleFormMuc15}
        onCancel={() => {
          setVisibleFormMuc15(false);
        }}
        footer={false}
        bodyStyle={{ padding: 0 }}
      >
        <Form record={recordMuc15} />
      </Modal>
    </>
  );
};

export default Muc15;
