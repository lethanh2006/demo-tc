/* eslint-disable no-underscore-dangle */
import TableBase from '@/components/Table';
import Table from '@/components/Table/Table';
import type { IColumn } from '@/utils/interfaces';
import { ArrowLeftOutlined, DeleteOutlined, EditOutlined, LinkOutlined } from '@ant-design/icons';
import { Breadcrumb, Button, Divider, Modal, Popconfirm, Tooltip } from 'antd';
import queryString from 'query-string';
import { useEffect, useState } from 'react';
import { history, useModel } from 'umi';
import FormGiaoNhiemVu from './components/Form';

const GiaoNhiemVu = () => {
  const parsed = queryString.parse(window.location.search);
  const {
    page,
    limit,
    getGiaoNhiemVuModel,
    condition,
    loading,
    deleteGiaoNhiemVuModel,
    setRecord,
    setEdit,
    setVisibleForm,
    record,
  } = useModel('giaonhiemvu');

  const { getAllNhomDeTaiModel } = useModel('nhomdetai');
  const { getAllDonViModel } = useModel('donviquanlykhoahoc');
  const [visible, setVisible] = useState<boolean>(false);
  useEffect(() => {
    getAllNhomDeTaiModel();
    getAllDonViModel();
  }, []);

  const columns: IColumn<QuanLyKhoaHoc.GiaoNhiemVu>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Tên đơn vị',
      dataIndex: ['donVi', 'tenDonViDayDu'],
      align: 'center',
      width: 200,
      render: (val, recordGNV) => (
        <div>
          {val} ({recordGNV?.donVi?.tenDonViVietTat ?? ''})
        </div>
      ),
    },
    {
      title: 'Tên nhiệm vụ KHCN',
      dataIndex: 'tenNhiemVuKHCN',
      align: 'center',
      // width: 300,
    },
    {
      title: 'Mã số',
      dataIndex: 'maSo',
      align: 'center',
      // width: 300,
    },
    {
      title: 'Đề tài nhóm',
      dataIndex: ['nhomDeTai', 'nhomDeTai'],
      align: 'center',
      width: 200,
    },
    {
      title: 'Tài liệu đính kèm',
      dataIndex: ['taiLieuDinhKem'],
      align: 'center',
      render: (val: QuanLyKhoaHoc.TaiLieuDinhKem[], recordGNV) =>
        val?.length > 0 ? (
          <Button
            onClick={() => {
              setRecord(recordGNV);
              setVisible(true);
            }}
            type="link"
          >
            {val.length} tài liệu đính kèm
          </Button>
        ) : (
          <div>Chưa có tài liệu đính kèm</div>
        ),
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 200,
      render: (recordGNV: QuanLyKhoaHoc.GiaoNhiemVu) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button
              onClick={() => {
                setRecord(recordGNV);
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
                deleteGiaoNhiemVuModel(recordGNV?._id, Number(parsed?.year));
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
    <>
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
            <Breadcrumb.Item>
              4. Giao nhiệm vụ cho các đơn vị năm {parsed?.year ?? ''}
            </Breadcrumb.Item>
          </Breadcrumb>
        }
        hascreate
        Form={FormGiaoNhiemVu}
        columns={columns}
        modelName="giaonhiemvu"
        getData={() => {
          if (!parsed?.year) return;
          getGiaoNhiemVuModel(Number(parsed?.year));
        }}
        dependencies={[page, limit, condition]}
        loading={loading}
      />
      <Modal
        width="800px"
        onCancel={() => {
          setVisible(false);
        }}
        title="Tài liệu đính kèm"
        visible={visible}
        footer={
          <Button type="primary" onClick={() => setVisible(false)}>
            Đóng
          </Button>
        }
      >
        <Table
          otherProps={{
            pagination: false,
          }}
          data={record?.taiLieuDinhKem?.map((item, index) => ({ ...item, index: index + 1 }))}
          columns={[
            {
              title: 'STT',
              dataIndex: 'index',
              width: 80,
              align: 'center',
            },
            {
              title: 'Tên tài liệu',
              dataIndex: ['tenTaiLieu'],
              align: 'center',
              // width: 300,
            },
            {
              title: 'File đính kèm',
              dataIndex: ['url'],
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
          ]}
        />
      </Modal>
    </>
  );
};

export default GiaoNhiemVu;
