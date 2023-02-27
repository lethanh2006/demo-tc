import Paragraph from '@/components/Paragraph';
import TagUrl from '@/components/TagUrl';
import Upload from '@/components/Upload/UploadMultiFile';
import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import type { IColumn } from '@/utils/interfaces';
import { currencyFormat, renderFileList } from '@/utils/utils';
import { DeleteOutlined, EditOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { Button, Divider, Form, Modal, Popconfirm, Table, Tooltip } from 'antd';
import moment from 'moment';
import { useState } from 'react';
import { useModel } from 'umi';
import FormTimelineDeCuong from './FormTimeline';
import ViewDeTailTimelineDeCuong from './ViewDetailTimelineDeCuong';

const TableTimelineDeCuong = (props: {
  mode: 'view' | 'edit' | 'upload';
  phase: 'DeCuong' | 'ThucHien';
  type: 'NoiDungNghienCuu' | 'TimelineDeCuong';
}) => {
  const model = useModel('detaikhcn');

  const setRecord = model?.[`setRecord${props.type}`];
  const setEdit = model?.[`setEdit${props.type}`];
  const setVisibleForm = model?.[`setVisibleForm${props.type}`];
  const setDanhSach = model?.[`setDanhSach${props.type}`];
  const danhSach = model?.[`danhSach${props.type}`];
  const record = model?.[`record${props.type}`];
  const visibleForm = model?.[`visibleForm${props.type}`];

  const [visibleViewDetail, setVisibleViewDetail] = useState<boolean>(false);

  const isNoiDungNghienCuu = props.type === 'NoiDungNghienCuu';

  const viewRecord = (recordTemp: DeTaiKHCN.TimeLine) => {
    setRecord(recordTemp);
    setVisibleViewDetail(true);
  };

  const onCell = (recordTemp: DeTaiKHCN.TimeLine) => ({
    onClick: () => viewRecord(recordTemp),
    style: { cursor: 'pointer' },
  });

  const onCancelForm = () => {
    setVisibleForm(false);
  };

  const onCancelViewDetail = () => {
    setVisibleViewDetail(false);
  };

  const columns: IColumn<DeTaiKHCN.TimeLine>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 60,
      align: 'center',
      render: (val) => <div>{val + 1}</div>,
      onCell,
    },
    {
      title: isNoiDungNghienCuu ? 'Nội dung nghiên cứu' : 'Nội dung từng bước',
      dataIndex: 'noiDungTimeline',
      width: 200,
      onCell,
      render: (val: string) => Paragraph(val, 3),
    },
    {
      title: 'Thời gian thực hiện',
      width: 120,
      align: 'center',
      render: (val: DeTaiKHCN.TimeLine) => (
        <div>
          {moment(val.startDate).format('DD/MM/YYYY')} - {moment(val.endDate).format('DD/MM/YYYY')}
        </div>
      ),
      onCell,
    },
    {
      title: isNoiDungNghienCuu ? 'Kết quả dự kiến' : 'Kết quả cần đạt',
      dataIndex: 'ketQuaDuKien',
      width: 150,
      onCell,
      render: (val: string) => Paragraph(val, 3),
    },
    {
      title: 'Kinh phí dự kiến (VNĐ)',
      dataIndex: 'kinhPhiDuKien',
      width: 120,
      align: 'center',
      render: (val) => currencyFormat(val),
      onCell,
    },
    {
      title: 'Minh chứng',
      dataIndex: 'sanPhamUrl',
      width: 120,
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
      render: (recordTemp) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button
              onClick={() => {
                setRecord(record);
                setEdit(true);
                setVisibleForm(true);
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
                const listTemp = [...danhSach];
                listTemp.splice(recordTemp.index, 1);
                setDanhSach(listTemp);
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
    //   render: (recordTemp) => (
    //     <Tooltip title="Xem chi tiết">
    //       <Button
    //         size="small"
    //         type="primary"
    //         shape="circle"
    //         icon={<EyeOutlined />}
    //         onClick={() => {
    //           viewRecord(recordTemp);
    //         }}
    //       />
    //     </Tooltip>
    //   ),
    // },
    {
      title: 'Minh chứng',
      dataIndex: 'sanPhamUrl',
      width: 120,
      align: 'center',
      fixed: 'right',
      hide: props.mode !== 'upload',
      render: (val, recordTemp) => (
        <Form.Item
          style={{ marginBottom: 0 }}
          initialValue={renderFileList(val)}
          name={['timelineUrl', recordTemp.index]}
        >
          <Upload
            otherProps={{
              accept: 'application/pdf, image/png, .jpg, doc, docx',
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
            setVisibleForm(true);
            setRecord(undefined);
            setEdit(false);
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
        scroll={{ x: 1200 }}
        size="small"
        pagination={false}
        columns={columns.filter((item) => item.hide !== true)}
        dataSource={danhSach.map((item: any, index: number) => ({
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
        {record && <ViewDeTailTimelineDeCuong record={record} />}
      </Modal>
      <Modal
        destroyOnClose
        bodyStyle={{ padding: 0 }}
        width={700}
        footer={false}
        onCancel={onCancelForm}
        visible={visibleForm}
      >
        <FormTimelineDeCuong type={props.type} />
      </Modal>
    </div>
  );
};

export default TableTimelineDeCuong;
