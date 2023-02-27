import Paragraph from '@/components/Paragraph';
import TagUrl from '@/components/TagUrl';
import Upload from '@/components/Upload/UploadMultiFile';
import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { MapKeyDangSanPham } from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { renderFileList } from '@/utils/utils';
import { DeleteOutlined, EditOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { Button, Divider, Form, Modal, Popconfirm, Table, Tooltip } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import FormSanPhamDeCuong from './FormSanPhamDeCuong';
import ViewDeTailSanPhamDeCuong from './ViewDetailSanPhamDeCuong';

const TableSanPhamDeCuong = (props: {
  mode: 'view' | 'edit' | 'upload';
  phase: 'DeCuong' | 'ThucHien';
}) => {
  const {
    setRecordSanPhamDeCuong,
    danhSachSanPhamDeCuong,
    setDanhSachSanPhamDeCuong,
    visibleFormSanPhamDeCuong,
    setVisibleFormSanPhamDeCuong,
    setEditSanPhamDeCuong,
    recordSanPhamDeCuong,
  } = useModel('detaikhcn');

  const [visibleViewDetail, setVisibleViewDetail] = useState<boolean>(false);

  const viewRecord = (record: DeTaiKHCN.SanPhamDeCuong) => {
    setRecordSanPhamDeCuong(record);
    setVisibleViewDetail(true);
  };

  const onCell = (record: DeTaiKHCN.SanPhamDeCuong) => ({
    onClick: () => viewRecord(record),
    style: { cursor: 'pointer' },
  });

  const onCancelForm = () => {
    setVisibleFormSanPhamDeCuong(false);
  };

  const onCancelViewDetail = () => {
    setVisibleViewDetail(false);
  };

  const columns: IColumn<DeTaiKHCN.SanPhamDeCuong>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 60,
      align: 'center',
      render: (val) => <div>{val + 1}</div>,
      onCell,
    },
    {
      title: 'Tên sản phẩm',
      dataIndex: 'tenSanPham',
      width: 200,
      align: 'left',
      onCell,
      render: (val: string) => Paragraph(val, 3),
    },
    {
      title: 'Dạng sản phẩm',
      dataIndex: 'dangSanPham',
      width: 250,
      render: (val) => MapKeyDangSanPham[val],
      onCell,
    },
    // {
    //   title: 'Đơn vị tính',
    //   dataIndex: 'donViTinh',
    //   width: 100,
    //   align: 'center',
    //   onCell,
    // },
    {
      title: 'Số lượng sản phẩm',
      dataIndex: 'soLuong',
      width: 100,
      align: 'center',
      onCell,
    },

    {
      title: 'Chú thích',
      dataIndex: 'chuThichKetQua',
      width: 200,
      align: 'center',
      render: (val: string) => Paragraph(val, 3),
      onCell,
    },

    {
      title: 'Minh chứng',
      dataIndex: 'sanPhamUrl',
      width: 150,
      align: 'center',
      fixed: 'right',
      hide: props.phase !== 'ThucHien',
      render: (val) => (val.length ? <TagUrl data={val} /> : 'Chưa có minh chứng'),
    },
    {
      title: 'Thao tác',
      width: 120,
      align: 'center',
      hide: props.mode !== 'edit',
      fixed: 'right',
      render: (record) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button
              onClick={() => {
                setRecordSanPhamDeCuong(record);
                setEditSanPhamDeCuong(true);
                setVisibleFormSanPhamDeCuong(true);
              }}
              size="small"
              shape="circle"
              icon={<EditOutlined />}
            />
          </Tooltip>
          <Divider type="vertical" />
          <Tooltip title="Xóa">
            <Popconfirm
              title="Bạn có chắc chắn muốn xóa?"
              onConfirm={() => {
                const listTemp = [...danhSachSanPhamDeCuong];
                listTemp.splice(record.index, 1);
                setDanhSachSanPhamDeCuong(listTemp);
              }}
            >
              <Button size="small" shape="circle" type="primary" icon={<DeleteOutlined />} />
            </Popconfirm>
          </Tooltip>
        </>
      ),
    },
    // {
    //   title: 'Thao tác',
    //   width: 80,
    //   align: 'center',
    //   hide: props.mode !== 'view',
    //   fixed: 'right',
    //   render: (record) => (
    //     <Tooltip title="Xem chi tiết">
    //       <Button
    //         size="small"
    //         type="primary"
    //         shape="circle"
    //         icon={<EyeOutlined />}
    //         onClick={() => {
    //           viewRecord(record);
    //         }}
    //       />
    //     </Tooltip>
    //   ),
    // },
    {
      title: 'Minh chứng',
      dataIndex: 'sanPhamUrl',
      width: 170,
      align: 'center',
      fixed: 'right',
      hide: props.mode !== 'upload',
      render: (val, record) => (
        <Form.Item
          style={{ marginBottom: 0 }}
          initialValue={renderFileList(val)}
          name={['sanPhamUrl', record.index]}
        >
          <Upload
            otherProps={{
              accept: record?.fileType?.join(','),
              multiple: true,
              showUploadList: { showDownloadIcon: false },
            }}
            limit={5}
          />
        </Form.Item>
      ),
    },
  ];

  return (
    <div>
      {props.mode === 'edit' && (
        <Button
          onClick={() => {
            setVisibleFormSanPhamDeCuong(true);
            setRecordSanPhamDeCuong(undefined);
            setEditSanPhamDeCuong(false);
          }}
          size="small"
          style={{ marginBottom: 8 }}
          type="primary"
          icon={<PlusCircleOutlined />}
        >
          Thêm mới
        </Button>
      )}
      <Table
        scroll={{ x: 1100 }}
        size="small"
        pagination={false}
        columns={columns.filter((item) => item.hide !== true)}
        dataSource={danhSachSanPhamDeCuong.map((item, index: number) => ({
          ...item,
          index: index,
        }))}
      />
      <Modal
        width={900}
        title="Thông tin chi tiết"
        footer={
          <Button type="primary" onClick={onCancelViewDetail}>
            OK
          </Button>
        }
        visible={visibleViewDetail}
        onCancel={onCancelViewDetail}
      >
        {recordSanPhamDeCuong && <ViewDeTailSanPhamDeCuong record={recordSanPhamDeCuong} />}
      </Modal>
      <Modal
        destroyOnClose
        bodyStyle={{ padding: 0 }}
        width={700}
        footer={false}
        onCancel={onCancelForm}
        visible={visibleFormSanPhamDeCuong}
      >
        <FormSanPhamDeCuong />
      </Modal>
    </div>
  );
};

export default TableSanPhamDeCuong;
