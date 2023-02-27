import TableBase from '@/components/Table';
import type { IColumn } from '@/utils/interfaces';
import { useCheckAccess } from '@/utils/utils';
import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import {
  Button,
  DatePicker,
  Divider,
  message,
  Modal,
  Popconfirm,
  Select,
  Switch,
  Tooltip,
} from 'antd';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import { changeActive, deleteBanner } from '../../../services/BannerPCoffee/bannercoffee';
import Form from './components/Form';
import ViewBanner from './components/ViewBanner';

const Banner = () => {
  const {
    page,
    limit,
    loading,
    condition,
    setCondition,
    setEdit,
    setVisibleForm,
    setRecord,
    getBannerPCoffee,
    setPage
  } = useModel('bannerpcoffee');
  const [visible, setVisible] = useState<boolean>(false);
  const canCreate = useCheckAccess('thong-bao:create');
  const canUpdate = useCheckAccess('thong-bao:update');
  const canDelete = useCheckAccess('thong-bao:delete');
  const { getAllDonViModel } = useModel('donvi');
  const { getLopHanhChinhAdminModel, getAllHinhThucDaoTaoModel } = useModel('lophanhchinh');
  const { getAllNganhModel } = useModel('nganh');
  const { getUserMetaDataFilterModel, conditionNguoiDungCuThe } = useModel('user');
  const { adminGetLopTinChi } = useModel('loptinchi');
  const { getKhoaHocModel } = useModel('khoahoc');
  const onCell = (recordMember: IBanner.Record) => ({
    onClick: () => {
      setVisible(true);
      setRecord(recordMember);
    },
    style: { cursor: 'pointer' },
  });
  const handleDelete = async (id: string) => {
    const res = await deleteBanner(id);
    if (res) {
      message.success('Xóa thành công');
      getBannerPCoffee();
    }
  };
  useEffect(() => {
    getAllHinhThucDaoTaoModel();
    getUserMetaDataFilterModel(1, 100);
    getKhoaHocModel({ pageParam: 1, limitParam: 100 });
    getAllDonViModel();
    getAllNganhModel();
    getLopHanhChinhAdminModel();
    adminGetLopTinChi();
  }, []);
  useEffect(() => {
    getUserMetaDataFilterModel(1, 100);
  }, [conditionNguoiDungCuThe]);
  const onChangeActiveBanner = async (id: string, val: boolean) => {
    try {
      const res = await changeActive(id, val);
      if (res) {
        message.success('Đổi trạng thái thành công');
        getBannerPCoffee();
      }
    } catch (e) {
      console.log(e);
    }
  };
  const columns: IColumn<IBanner.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
      onCell,
    },
    {
      title: 'Tên banner',
      dataIndex: 'tenBanner',
      align: 'center',
      width: 150,
      search: 'search',
      onCell,
    },
    {
      title: 'Mô tả',
      dataIndex: 'moTa',
      align: 'center',
      width: 200,
      search: 'search',
      onCell,
    },
    {
      title: 'Thời gian',
      dataIndex: 'thoiGianBatDau',
      align: 'center',
      width: 200,
      onCell,
      render: (val, recordVal) => {
        return (
          <>
            {val ? (
              <p>
                {moment(val).format('DD/MM/YYYY')}-
                {moment(recordVal?.thoiGianKetThuc).format('DD/MM/YYYY')}
              </p>
            ) : (
              'Không có'
            )}
          </>
        );
      },
    },
    {
      title: 'Đối tượng',
      dataIndex: 'loaiDoiTuong',
      align: 'center',
      width: 200,
      onCell,
      render: (val) => {
        return (
          <>
            {val?.map((item: any) => {
              return <>{item}</>;
            })}
          </>
        );
      },
    },
    {
      title: 'Ảnh đính kèm',
      dataIndex: 'listUrlAnhBanner',
      align: 'center',
      width: 200,
      render: (val) => {
        return (
          <>
            {val?.map((item: any, i: any) => {
              return (
                <a key={item} href={item} target={'_blank'} rel="noreferrer">
                  <Button type={'primary'} style={{ marginBottom: '6px' }}>
                    Xem ảnh đính kèm {i + 1}
                  </Button>
                </a>
              );
            })}
          </>
        );
      },
    },
    // {
    //   title: 'Chi tiết',
    //   dataIndex: 'chiTiet',
    //   align: 'center',
    //   width: 130,
    //   onCell,
    //   render: (val) => (
    //     <div
    //       dangerouslySetInnerHTML={{ __html: val?.text || val }}
    //       style={{ width: '100%', overflowX: 'auto', maxHeight: '100px', overflowY: 'scroll' }}
    //     />
    //   ),
    // },
    // {
    //   title: 'Ảnh đính kèm',
    //   dataIndex: 'maTheCung',
    //   align: 'center',
    //   width: 200,
    //   search: 'search',
    //   onCell,
    //   render: (val: any) => {
    //     return <>{val ? val : 'Không có'}</>;
    //   },
    // },
    {
      title: 'Trạng thái',
      dataIndex: 'active',
      align: 'center',
      width: 200,
      render: (val: any, recordVal) => {
        return (
          <>
            <Switch
              checked={!!val ?? false}
              onChange={(val) => onChangeActiveBanner(recordVal?._id ?? '', val)}
            />
          </>
        );
      },
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 170,
      fixed: 'right',
      render: (recordBanner: IBanner.Record) => (
        <>
          <Tooltip title="Xem chi tiết">
            <Button
              onClick={() => {
                setRecord(recordBanner);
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
                console.log('record', recordBanner);
                setRecord(recordBanner);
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
                handleDelete(recordBanner?._id);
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
  const handleChangeRoles = (val: any) => {
    setPage(1)
    if (val === 'ALL') {
      delete condition.vaiTro;
      setCondition({ ...condition });
    } else {
      setCondition({ ...condition, roles: val });
    }
  };
  const handleChangeTime = (val: any) => {
    setPage(1)
    if (val) {
      const ngayBatDau = val?.[0];
      const ngayKetThuc = val?.[1];
      const timeStartString = moment(ngayBatDau).startOf('date').toISOString();
      const timeEndString = moment(ngayKetThuc).startOf('date').toISOString();
      setCondition({
        ...condition,
        thoiGianBatDau: { $lte: timeEndString },
        thoiGianKetThuc: { $gte: timeStartString },
      });
    } else {
      delete condition.thoiGianBatDau;
      delete condition.thoiGianKetThuc;
      setCondition({ ...condition });
    }
  };
  return (
    <>
      <TableBase
        scroll={{ x: 1400 }}
        title="Quản lý banner"
        columns={columns}
        modelName="bannerpcoffee"
        loading={loading}
        hascreate={canCreate}
        Form={Form}
        widthDrawer="60%"
        formType="Drawer"
        getData={getBannerPCoffee}
        dependencies={[page, limit, condition]}
      >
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
        Chọn khoảng thời gian:{' '}
        <DatePicker.RangePicker
          format="DD-MM-YYYY"
          style={{ marginRight: '16px' }}
          placeholder={['Thời gian bắt đầu', 'Thời gian kết thúc']}
          // showTime
          onChange={handleChangeTime}
        />
      </TableBase>
      <Modal
        width="80%"
        bodyStyle={{ padding: 20 }}
        destroyOnClose
        footer={
          <Button type="primary" onClick={() => setVisible(false)}>
            OK
          </Button>
        }
        visible={visible}
        onCancel={() => setVisible(false)}
        title="Chi tiết thông báo"
      >
        <ViewBanner />
      </Modal>
    </>
  );
};

export default Banner;
