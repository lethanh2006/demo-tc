/* eslint-disable no-underscore-dangle */
import TableBase from '@/components/Table';
import type { IColumn } from '@/utils/interfaces';
import { ArrowLeftOutlined, DeleteOutlined, EditOutlined, LinkOutlined } from '@ant-design/icons';
import { Breadcrumb, Button, Divider, Popconfirm, Tooltip } from 'antd';
import queryString from 'query-string';
import { history, useModel } from 'umi';
import FormHoiDongPheDuyet from './components/Form';

const HoiDongPheDuyet = () => {
  const parsed = queryString.parse(window.location.search);
  const {
    page,
    limit,
    getHoiDongPheDuyetModel,
    condition,
    loading,
    deleteHoiDongPheDuyetModel,
    setRecord,
    setEdit,
    setVisibleForm,
  } = useModel('hoidongpheduyet');
  const columns: IColumn<QuanLyKhoaHoc.HoiDongPheDuyet>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Tên tài liệu',
      dataIndex: ['taiLieuDinhKem', 'tenTaiLieu'],
      align: 'center',
      // width: 300,
    },
    {
      title: 'File đính kèm',
      dataIndex: ['taiLieuDinhKem', 'url'],
      align: 'center',
      render: (val: string[]) => {
        return val?.map((item, index) => (
          <>
            <LinkOutlined style={{ marginRight: 8 }} />
            <a href={item} target="_blank" rel="noreferrer">
              File đính kèm {index + 1}
            </a>
            <br />
          </>
        ));
      },
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 200,
      render: (record: QuanLyKhoaHoc.HoiDongPheDuyet) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button
              onClick={() => {
                setRecord(record);
                setEdit(true);
                setVisibleForm(true);
              }}
              type="primary"
              shape="circle"
              icon={<EditOutlined />}
            />
          </Tooltip>
          <Divider type="vertical" />
          <Tooltip title="Xóa">
            <Popconfirm
              onConfirm={() => {
                if (!parsed?.year) return;
                deleteHoiDongPheDuyetModel(record?._id, Number(parsed?.year));
              }}
              title="Bạn có chắc chắn xóa?"
            >
              <Button icon={<DeleteOutlined />} shape="circle" />
            </Popconfirm>
          </Tooltip>
        </>
      ),
    },
  ];
  return (
    <TableBase
      title={
        <Breadcrumb style={{ cursor: 'pointer' }}>
          <Breadcrumb.Item
            onClick={() => {
              history.push('/phongqlkh/quanlydetai');
            }}
          >
            <ArrowLeftOutlined /> Phòng QLKH & HTQT
          </Breadcrumb.Item>
          <Breadcrumb.Item>3. Hội đồng phê duyệt năm {parsed?.year ?? ''}</Breadcrumb.Item>
        </Breadcrumb>
      }
      hascreate
      Form={FormHoiDongPheDuyet}
      columns={columns}
      modelName="hoidongpheduyet"
      getData={() => {
        if (!parsed?.year) return;
        getHoiDongPheDuyetModel(Number(parsed?.year));
      }}
      dependencies={[page, limit, condition]}
      loading={loading}
    />
  );
};

export default HoiDongPheDuyet;
