import TableBase from '@/components/Table';
import { Role } from '@/utils/constants';
import data from '@/utils/data';
import type { IColumn } from '@/utils/interfaces';
import { useCheckAccess } from '@/utils/utils';
import { EditOutlined, ReloadOutlined } from '@ant-design/icons';
import { Button, Divider, Modal, Select, Tooltip } from 'antd';
import { useModel } from 'umi';
import FormUser from './components/Form';
import FormCapLaiMatKhau from './components/FormCapLaiMatKhau';

const QuanLyTaiKhoan = () => {
  const {
    getUserModel,
    page,
    limit,
    condition,
    loading,
    setVisibleForm,
    visibleFormCapLaiMatKhau,
    setVisibleFormCapLaiMatKhau,
    setRecord,
    vaiTro,
    setVaiTro,
  } = useModel('user');

  const canUpdate = useCheckAccess('tai-khoan:update');
  const canResetPassword = useCheckAccess('tai-khoan:reset-password');

  const columns: IColumn<Login.Profile>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Họ tên',
      dataIndex: 'name',
      width: 200,
      align: 'center',
      search: 'search',
      notRegex: true,
    },
    {
      title: 'Mã định danh',
      dataIndex: 'ma_dinh_danh',
      width: 200,
      align: 'center',
      search: 'search',
      notRegex: true,
    },
    {
      title: 'Ngày sinh',
      dataIndex: 'ngay_sinh',
      width: 200,
      align: 'center',
      render: (val: string) => <div>{val ? val?.split('-')?.reverse()?.join('-') : ''}</div>,
    },
    {
      title: 'Giới tính',
      dataIndex: 'gioi_tinh',
      width: 100,
      align: 'center',
      render: (val) => <div>{val ? data?.gioiTinh?.[Number(val)] : ''}</div>,
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 100,
      render: (record) => (
        <>
          <Tooltip title="Cấp lại mật khẩu">
            <Button
              disabled={!canResetPassword}
              onClick={() => {
                setVisibleFormCapLaiMatKhau(true);
                setRecord(record);
              }}
              icon={<ReloadOutlined />}
              shape="circle"
            />
          </Tooltip>
          <Divider type="vertical" />
          <Tooltip title="Chỉnh sửa">
            <Button
              disabled={!canUpdate}
              type="primary"
              onClick={() => {
                setVisibleForm(true);
                setRecord(record);
              }}
              icon={<EditOutlined />}
              shape="circle"
            />
          </Tooltip>
        </>
      ),
    },
  ];

  return (
    <>
      <TableBase
        title="Quản lý tài khoản"
        columns={columns}
        getData={getUserModel}
        dependencies={[page, limit, condition, vaiTro]}
        modelName="user"
        loading={loading}
        Form={FormUser}
      >
        <Select
          onChange={(val) => {
            setVaiTro(val);
          }}
          style={{ width: 200 }}
          value={vaiTro}
        >
          {['sinh_vien', 'nhan_vien']?.map((item) => (
            <Select.Option value={item} key={item}>
              {Role[item]}
            </Select.Option>
          ))}
        </Select>
      </TableBase>
      <Modal
        destroyOnClose
        footer={false}
        bodyStyle={{ padding: 0 }}
        visible={visibleFormCapLaiMatKhau}
        onCancel={() => {
          setVisibleFormCapLaiMatKhau(false);
        }}
      >
        <FormCapLaiMatKhau />
      </Modal>
    </>
  );
};

export default QuanLyTaiKhoan;
