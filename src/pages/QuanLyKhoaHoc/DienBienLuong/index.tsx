import Table from '@/components/Table/Table';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Modal, Popconfirm, Tooltip } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import Form from './components/Form';

const DienBienLuong = (props: { isView?: boolean }) => {
  const {
    recordLyLich,
    setVisibleFormDienBienLuong,
    visibleFormDienBienLuong,
    setEdit,
    setRecordLyLich,
  } = useModel('lylichkhoahoc');

  const [recordDienBienLuong, setRecordDienBienLuong] = useState<LyLichKhoaHoc.DienBienLuong>();

  const columns: IColumn<LyLichKhoaHoc.DienBienLuong>[] = [
    {
      title: 'Thời gian tính lương',
      render: (record: LyLichKhoaHoc.DienBienLuong) => (
        <div>
          {record?.thang} - {record?.nam}
        </div>
      ),
      align: 'center',
      width: 150,
    },
    {
      title: 'Mã ngành',
      dataIndex: 'maNgach',
      align: 'center',
      width: 150,
    },
    {
      title: 'Hệ số lương',
      dataIndex: 'heSoLuong',
      align: 'center',
      width: 150,
    },
    {
      title: 'Tác vụ',
      align: 'center',
      width: 120,
      hide: props?.isView,
      render: (record: LyLichKhoaHoc.DienBienLuong) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button
              onClick={() => {
                setVisibleFormDienBienLuong(true);
                setEdit(true);
                setRecordDienBienLuong(record);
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
                  dienBienLuong: recordLyLich?.dienBienLuong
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
        data={recordLyLich?.dienBienLuong?.map((item, index) => ({ ...item, index }))}
      >
        {!props?.isView && (
          <Button
            size="small"
            onClick={() => {
              setVisibleFormDienBienLuong(true);
              setEdit(false);
              setRecordDienBienLuong(undefined);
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
        visible={visibleFormDienBienLuong}
        onCancel={() => {
          setVisibleFormDienBienLuong(false);
        }}
        footer={false}
        bodyStyle={{ padding: 0 }}
      >
        <Form recordDienBienLuong={recordDienBienLuong} />
      </Modal>
    </>
  );
};

export default DienBienLuong;
