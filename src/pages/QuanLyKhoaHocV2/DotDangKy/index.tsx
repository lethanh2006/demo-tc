import TableBase from '@/components/Table';
import CellFileNameTable from '@/pages/account/center/components/CellFileNameTable';
import type { DotDangKy } from '@/services/QuanLyKhoaHocV2/DotDangKy/typings';
import { MapKeyColorTrangThaiDotDangKyDeTaiQLKH } from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Divider, Modal, Popconfirm, Tag, Tooltip } from 'antd';
import moment from 'moment';
import { useCallback, useState } from 'react';
import { useModel } from 'umi';
import FormDotDangKy from './components/Form';
import ViewDetail from './components/ViewDetail';

const DotDangKyComponent = () => {
  const {
    getModel,
    loading,
    condition,
    page,
    limit,
    setRecord,
    setEdit,
    setVisibleForm,
    deleteModel,
    record,
  } = useModel('dotdangkydetaikhoahoc');

  const [visible, setVisible] = useState<boolean>(false);

  const renderDateTime = (date: string) => <div>{moment(date).format('HH:mm DD/MM/YYYY')}</div>;

  const getData = useCallback(() => {
    getModel(undefined, 'pageable');
  }, [condition, page, limit]);

  const onCancel = useCallback(() => {
    setVisible(false);
  }, []);
  const onCell = (recordDot: DotDangKy.Record) => ({
    onClick: () => {
      setVisible(true);
      setRecord(recordDot);
    },
    style: { cursor: 'pointer' },
  });

  const columns: IColumn<DotDangKy.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
      onCell,
    },
    {
      title: 'Mã đợt',
      dataIndex: 'ma',
      align: 'center',
      width: 120,

      onCell,
    },
    {
      title: 'Tên đợt',
      dataIndex: 'ten',
      align: 'center',
      width: 200,
      search: 'search',
      onCell,
    },
    {
      title: 'Ngày bắt đầu',
      dataIndex: 'ngayBatDau',
      align: 'center',
      width: 120,
      render: (val) => renderDateTime(val),
      onCell,
    },
    {
      title: 'Ngày kết thúc',
      dataIndex: 'ngayKetThuc',
      align: 'center',
      width: 120,
      render: (val) => renderDateTime(val),
      onCell,
    },
    {
      title: 'Văn bản kèm theo',
      dataIndex: 'vanBanKemTheoUrl',
      align: 'center',
      width: 250,
      render: (val) => <CellFileNameTable data={val} />,
    },
    {
      title: 'Số lượng đăng ký',
      dataIndex: 'soLuongDangKy',
      align: 'center',
      width: 100,
      onCell,
    },
    {
      title: 'Trạng thái diễn ra',
      dataIndex: 'hetHan',
      align: 'center',
      width: 200,
      search: 'filterString',
      notRegex: true,
      render: (val) => <Tag color={MapKeyColorTrangThaiDotDangKyDeTaiQLKH[val]}>{val}</Tag>,
      onCell,
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 120,
      fixed: 'right',
      render: (recordDot: DotDangKy.Record) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button
              type="primary"
              onClick={() => {
                setEdit(true);
                setVisibleForm(true);
                setRecord(recordDot);
              }}
              shape="circle"
              icon={<EditOutlined />}
            />
          </Tooltip>
          <Divider type="vertical" />
          <Tooltip title="Xóa">
            <Popconfirm
              title="Bạn có chắc chắn muốn xóa?"
              onConfirm={() => {
                deleteModel(recordDot._id, getData);
              }}
            >
              <Button shape="circle" icon={<DeleteOutlined />} />
            </Popconfirm>
          </Tooltip>
        </>
      ),
    },
  ];

  return (
    <>
      <TableBase
        hascreate
        widthDrawer={700}
        loading={loading}
        dependencies={[page, limit, condition]}
        Form={FormDotDangKy}
        title="Đợt đăng ký"
        columns={columns}
        modelName="dotdangkydetaikhoahoc"
        getData={getData}
      />
      <Modal
        footer={
          <Button type="primary" onClick={onCancel}>
            OK
          </Button>
        }
        width={800}
        onCancel={onCancel}
        visible={visible}
        title="Chi tiết"
      >
        <ViewDetail record={record} />
      </Modal>
    </>
  );
};

export default DotDangKyComponent;
