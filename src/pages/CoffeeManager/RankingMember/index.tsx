import TableBase from '@/components/Table';
import type { IColumn } from '@/utils/interfaces';
import { useCheckAccess } from '@/utils/utils';
import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import { Button, Divider, Modal, Popconfirm, Select, Tooltip, Typography } from 'antd';
import { useEffect, useState } from 'react';
import { useAccess, useModel } from 'umi';
import ViewMember from '@/pages/CoffeeManager/Member/components/ViewMember';
import FormRanking from './components/Form';
import ViewRankingMember from './components/ViewRankingMember';

const RankingMember = () => {
  const {
    page,
    limit,
    loading,
    condition,
    setEdit,
    setVisibleForm,
    setRecord,
    getRankingModel,
    record,
  } = useModel('ranking');
  const [visible, setVisible] = useState<boolean>(false);
  const access = useAccess();
  const canCreate = useCheckAccess('thong-bao:create');
  const canUpdate = useCheckAccess('thong-bao:update');
  const canDelete = useCheckAccess('thong-bao:delete');
  const [dataView, setDataView] = useState<any>();
  const onCell = (recordMember: IRanking.Record) => ({
    onClick: () => {
      setDataView(recordMember);
      setVisible(true);
      setRecord(recordMember);
    },
    style: { cursor: 'pointer' },
  });
  const columns: IColumn<IRanking.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
      onCell,
    },
    {
      title: 'Tên hạng',
      dataIndex: 'hangThe',
      align: 'center',
      width: 150,
      onCell,
    },
    // {
    //   title: 'Mô tả',
    //   dataIndex: 'moTa',
    //   align: 'center',
    //   width: 200,
    //   onCell,
    //   render: (val) => (
    //     <div
    //       dangerouslySetInnerHTML={{ __html: val?.text || '' }}
    //       style={{
    //         width: '100%',
    //         overflowY: 'scroll',
    //         maxHeight: '80px',
    //       }}
    //     />
    //   ),
    // },
    {
      title: 'Khuyến mại',
      dataIndex: 'khuyenMai',
      align: 'center',
      width: 200,
      onCell,
      render: (val: any) => {
        return <>{val}%</>;
      },
    },
    {
      title: 'Khoảng điểm',
      dataIndex: 'diemLonHon',
      align: 'center',
      width: 200,
      onCell,
    },
    {
      title: 'Ghi chú',
      dataIndex: 'ghiChu',
      align: 'center',
      width: 130,
      onCell,
      render: (val) => <div>{val}</div>,
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 170,
      fixed: 'right',
      render: (recordMember: IRanking.Record) => (
        <>
          <Tooltip title="Xem chi tiết">
            <Button
              onClick={() => {
                setRecord(recordMember);
                setDataView(recordMember);
                setVisible(true);
              }}
              shape="circle"
              type="primary"
              icon={<EyeOutlined />}
            />
          </Tooltip>
          <Divider type="vertical" />
          <Tooltip title="Sửa">
            <Button
              disabled={!canUpdate}
              onClick={() => {
                setRecord(recordMember);
                console.log(recordMember);
                setEdit(true);
                setVisibleForm(true);
              }}
              shape="circle"
              icon={<EditOutlined />}
            />
          </Tooltip>
        </>
      ),
    },
  ];
  return (
    <>
      <TableBase
        scroll={{ x: 1400 }}
        title="Quản lý hạng thành viên"
        columns={columns}
        modelName="ranking"
        loading={loading}
        hascreate={false}
        Form={FormRanking}
        widthDrawer="60%"
        formType="Drawer"
        getData={getRankingModel}
        dependencies={[page, limit, condition]}
      ></TableBase>
      <Modal
        width="80%"
        bodyStyle={{ padding: 0 }}
        destroyOnClose
        footer={
          <Button type="primary" onClick={() => setVisible(false)}>
            OK
          </Button>
        }
        visible={visible}
        onCancel={() => setVisible(false)}
      >
        <ViewRankingMember record={dataView} />
      </Modal>
    </>
  );
};

export default RankingMember;
