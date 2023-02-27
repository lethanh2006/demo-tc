import Table from '@/components/Table/Table';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Modal, Popconfirm, Tooltip } from 'antd';
import moment from 'moment';
import { useState } from 'react';
import { useModel } from 'umi';
import Form from './Form';

const Muc13 = (props: { isView?: boolean }) => {
  const { recordLyLich, setVisibleFormMuc13, visibleFormMuc13, setEdit, setRecordLyLich } =
    useModel('lylichkhoahoc');
  const [recordMuc13, setRecordMuc13] = useState<LyLichKhoaHoc.Muc13>();

  const columns: IColumn<LyLichKhoaHoc.Muc13>[] = [
    {
      title: 'TT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
      render: (val) => val + 1,
    },
    {
      title: 'Tên công trình',
      dataIndex: 'tenCongTrinh',
    },
    {
      title: 'Hình thức, quy mô, địa chỉ áp dụng',
      dataIndex: 'hinhThucQuyMo',
      align: 'center',
    },
    {
      title: 'Thời gian (bắt đầu - kết thúc)',
      align: 'center',
      width: 200,
      render: (record: LyLichKhoaHoc.Muc13) => (
        <div>
          {moment(record.thoiGianBatDau).format('DD/MM/YYYY')} -{' '}
          {moment(record.thoiGianKetThuc).format('DD/MM/YYYY')}
        </div>
      ),
    },

    {
      title: 'Tác vụ',
      align: 'center',
      width: 120,
      hide: props?.isView,
      render: (record: LyLichKhoaHoc.Muc13) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button
              onClick={() => {
                setVisibleFormMuc13(true);
                setEdit(true);
                setRecordMuc13(record);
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
                  muc13: recordLyLich?.muc13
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
        data={recordLyLich?.muc13?.map((item, index) => ({ ...item, index }))}
      >
        {!props?.isView && (
          <Button
            size="small"
            onClick={() => {
              setVisibleFormMuc13(true);
              setEdit(false);
              setRecordMuc13(undefined);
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
        visible={visibleFormMuc13}
        onCancel={() => {
          setVisibleFormMuc13(false);
        }}
        footer={false}
        bodyStyle={{ padding: 0 }}
      >
        <Form record={recordMuc13} />
      </Modal>
    </>
  );
};

export default Muc13;
