import TableBase from '@/components/Table';
import type { IColumn } from '@/utils/interfaces';
import { useCheckAccess } from '@/utils/utils';
import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import { Button, Divider, message, Modal, Popconfirm, Select, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import Form from './components/Form';
import ViewMember from '@/pages/CoffeeManager/Member/components/ViewMember';
import { deleteMember } from '../../../services/Member/member';

const Member = () => {
  const {
    page,
    limit,
    loading,
    condition,
    setCondition,
    setEdit,
    setVisibleForm,
    setRecord,
    record,
    getDataMemberModel,
    setPage:setPageMember
  } = useModel('member');
  const { setPage } = useModel('lichSuDiemMemberPCoffee');
  const { conditionNguoiDungCuThe, getUserMetaDataFilterModel } = useModel('user');

  useEffect(() => {
    getUserMetaDataFilterModel(1, 100);
  }, [conditionNguoiDungCuThe]);

  const [visible, setVisible] = useState<boolean>(false);
  const canCreate = useCheckAccess('thong-bao:create');
  const canUpdate = useCheckAccess('thong-bao:update');
  const canDelete = useCheckAccess('thong-bao:delete');

  const onCell = (recordMember: IMember.Record) => ({
    onClick: () => {
      setVisible(true);
      setRecord(recordMember);
    },
    style: { cursor: 'pointer' },
  });
  const handleDelete = async (id: string) => {
    const res = await deleteMember(id);
    if (res) {
      message.success('Xóa thành công');
      getDataMemberModel();
    }
  };
  const columns: IColumn<IMember.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
      onCell,
    },
    {
      title: 'Họ và tên',
      dataIndex: 'hoTen',
      align: 'center',
      width: 150,
      search: 'search',
      onCell,
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'soDienThoai',
      align: 'center',
      width: 200,
      search: 'search',
      onCell,
    },
    {
      title: 'Mã SV/GV',
      dataIndex: 'maSv',
      align: 'center',
      width: 200,
      search: 'search',
      onCell,
    },
    {
      title: 'Hạng thành viên',
      dataIndex: 'hangThe',
      align: 'center',
      width: 200,
      onCell,
    },
    {
      title: 'Điểm',
      dataIndex: 'tongDiemHienCo',
      align: 'center',
      width: 130,
      onCell,
      render: (val) => <div>{val}</div>,
    },
    {
      title: 'Điểm tích lũy',
      dataIndex: 'tongDiemTichLuy',
      align: 'center',
      width: 130,
      onCell,
      render: (val) => <div>{val}</div>,
    },
    {
      title: 'Mã thẻ cứng',
      dataIndex: 'maTheCung',
      align: 'center',
      width: 200,
      search: 'search',
      onCell,
      render: (val: any) => {
        return <>{val ? val : 'Không có'}</>;
      },
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 170,
      fixed: 'right',
      render: (recordMember: IMember.Record) => (
        <>
          <Tooltip title="Xem chi tiết">
            <Button
              onClick={() => {
                setRecord(recordMember);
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
                setEdit(true);
                setVisibleForm(true);
              }}
              shape="circle"
              icon={<EditOutlined />}
            />
          </Tooltip>
          <Divider type="vertical" />
          <Tooltip title="Xóa">
            <Popconfirm
              disabled={!canDelete}
              onConfirm={() => {
                handleDelete(recordMember?._id);
              }}
              title="Bạn có chắc chắn muốn xóa?"
            >
              <Button
                disabled={!canDelete}
                shape="circle"
                type="primary"
                icon={<DeleteOutlined />}
              />
            </Popconfirm>
          </Tooltip>
        </>
      ),
    },
  ];
  const handleChangeRank = (val: any) => {
    setPageMember(1);
    if (val === 'ALL') {
      delete condition.hangThe;
      setCondition({ ...condition });
    } else {
      setCondition({ ...condition, hangThe: val });
    }
  };
  const handleChangeRoles = (val: any) => {
    setPageMember(1);
    if (val === 'ALL') {
      delete condition.vaiTro;
      setCondition({ ...condition });
    } else {
      setCondition({ ...condition, vaiTro: val });
    }
  };
  return (
    <>
      <TableBase
        scroll={{ x: 1400 }}
        title="Quản lý thành viên"
        columns={columns}
        modelName="member"
        loading={loading}
        hascreate={canCreate}
        Form={Form}
        widthDrawer="60%"
        formType="Drawer"
        getData={getDataMemberModel}
        dependencies={[page, limit, condition]}
      >
        Hạng thẻ:{' '}
        <Select
          defaultValue={'Tất cả'}
          style={{ width: 120, marginRight: '16px' }}
          onChange={handleChangeRank}
        >
          <Select.Option value={'ALL'}>Tất cả</Select.Option>
          {['Platinum', 'Gold', 'Silver', 'Bronze'].map((val) => {
            return <Select.Option value={val}>{val}</Select.Option>;
          })}
        </Select>
        Vai trò:{' '}
        <Select
          defaultValue={'Tất cả'}
          style={{ width: 120, marginRight: '16px' }}
          onChange={handleChangeRoles}
        >
          <Select.Option value={'ALL'}>Tất cả</Select.Option>
          {[
            // { key: 'quan_tri', name: 'Quản trị' },
            { key: 'sinh_vien', name: 'Sinh viên' },
            { key: 'nhan_vien', name: 'Giảng viên' },
            // { key: 'can_bo_qlkh', name: 'Cán bộ' },
            // { key: 'lanh_dao', name: 'Lãnh đạo' },
            // { key: 'ke_toan', name: 'Kế toán' },
          ].map((val) => {
            return <Select.Option value={val.key}>{val.name}</Select.Option>;
          })}
        </Select>
      </TableBase>
      <Modal
        width="80%"
        bodyStyle={{ padding: 20 }}
        destroyOnClose
        footer={
          <Button
            type="primary"
            onClick={() => {
              setVisible(false);
              setPage(1);
            }}
          >
            OK
          </Button>
        }
        visible={visible}
        onCancel={() => {
          setVisible(false);
          setPage(1);
        }}
        title="Thông tin thẻ"
      >
        <ViewMember record={record} />
      </Modal>
    </>
  );
};

export default Member;
