import Table from '@/components/Table/Table';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Popconfirm, Tooltip } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';

const TableMuc14 = (props: { isView?: boolean; type: 'thamGia' | 'chuTri' }) => {
  const {
    recordLyLich,
    setVisibleFormMuc14,
    setEdit,
    setRecordLyLich,
    setTypeRecordMuc14,
    setRecordMuc14,
  } = useModel('lylichkhoahoc');

  const columns: IColumn<LyLichKhoaHoc.CongTrinhMuc14>[] = [
    {
      title: `Tên đề tài/đề án, dự án, nhiệm vụ khác đã ${
        props.type === 'chuTri' ? 'chủ trì' : 'tham gia'
      }`,
      dataIndex: 'tenCongTrinh',
    },

    {
      title: 'Thời gian (bắt đầu - kết thúc)',
      align: 'center',
      width: 200,
      render: (record: LyLichKhoaHoc.CongTrinhMuc14) => (
        <div>
          {moment(record.thoiGianBatDau).format('DD/MM/YYYY')} -{' '}
          {moment(record.thoiGianKetThuc).format('DD/MM/YYYY')}
        </div>
      ),
    },

    {
      title: 'Thuộc chương trình (nếu có)',
      dataIndex: 'thuocChuongTrinh',
      align: 'center',
    },

    {
      title: 'Tình trạng đề tài (đã nghiệm thu, chưa nghiệm thu)',
      dataIndex: 'daNghiemThu',
      align: 'center',
      render: (val) => (val ? 'Đã nghiệm thu' : 'Chưa nghiệm thu'),
    },

    {
      title: 'Tác vụ',
      align: 'center',
      width: 120,
      hide: props?.isView,
      render: (record: LyLichKhoaHoc.CongTrinhMuc14) => {
        const data = recordLyLich?.muc14?.[props.type]
          ?.map((item, index) => ({ ...item, index }))
          ?.filter((item) => item.index !== record.index);
        return (
          <>
            <Tooltip title="Chỉnh sửa">
              <Button
                onClick={() => {
                  setTypeRecordMuc14(props.type);
                  setVisibleFormMuc14(true);
                  setEdit(true);
                  setRecordMuc14(record);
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
                    muc14: {
                      chuTri: props.type === 'chuTri' ? data : recordLyLich?.muc14?.chuTri ?? [],
                      thamGia: props.type === 'thamGia' ? data : recordLyLich?.muc14?.thamGia ?? [],
                    },
                  } as LyLichKhoaHoc.Record);
                }}
              >
                <Button style={{ marginLeft: 5 }} type="primary" size="small">
                  <DeleteOutlined />
                </Button>
              </Popconfirm>
            </Tooltip>
          </>
        );
      },
    },
  ];

  return (
    <>
      <Table
        columns={columns?.filter((item) => item?.hide !== true)}
        otherProps={{ pagination: false, size: 'small' }}
        loading={false}
        data={recordLyLich?.muc14?.[props.type]?.map((item, index) => ({ ...item, index }))}
      >
        {!props?.isView && (
          <Button
            size="small"
            onClick={() => {
              setTypeRecordMuc14(props.type);
              setVisibleFormMuc14(true);
              setEdit(false);
              setRecordMuc14(undefined);
            }}
            style={{ marginBottom: 8 }}
            type="primary"
            icon={<PlusOutlined />}
          >
            Thêm mới
          </Button>
        )}
      </Table>
    </>
  );
};

export default TableMuc14;
