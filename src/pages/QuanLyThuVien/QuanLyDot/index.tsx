import { useModel } from '@@/plugin-model/useModel';
import React, { useEffect, useState } from 'react';
import {
  Button,
  DatePicker,
  Descriptions,
  Divider,
  message,
  Modal,
  Popconfirm,
  Select,
  Switch,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import {
  DeleteOutlined,
  DownloadOutlined,
  EditOutlined,
  EyeOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import type { IColumn } from '@/utils/interfaces';
import TableBase from '@/components/Table';
import FormThemMoi from './components/formThemMoi';
import { activeDot, deleteDot, unActiveDot } from '@/services/QuanLyThuVien/quanlythuvien';
import moment from 'moment';
import { useAccess } from '@@/plugin-access/access';
import FormThemMoiDanhSach from '@/pages/QuanLyThuVien/QuanLyDot/components/formThemMoiDanhSach';

const QuanLyDot = () => {
  const {
    getDotModel,
    condition,
    setCondition,
    page,
    limit,
    loading,
    setRecord,
    setEdit,
    setVisibleForm,
    setPage,
    getAllChuyenNganhModel,
    getDotSinhVienModel,
  } = useModel('quanlydot');
  const {
    getDanhSachDotModel,
    loading: loadingDSDot,
    page: pageDot,
    limit: limitDot,
    condition: conditionDot,
  } = useModel('danhsachdot');
  const { conditionNguoiDungCuThe, getUserMetaDataFilterModel, setConditionNguoiDungCuThe } =
    useModel('user');
  const access = useAccess();
  const [isOpenModalView, setIsOpenModalView] = useState<boolean>(false);
  const [isOpenModalViewDS, setIsOpenModalViewDS] = useState<boolean>(false);
  const [dataView, setDataView] = useState<any>();
  const [dataViewDS, setDataViewDS] = useState<any>();
  const { RangePicker } = DatePicker;
  const onCell = (recordLuanAn: IThuVien.RecordDot) => ({
    onClick: () => {
      setDataView(recordLuanAn);
      setIsOpenModalView(true);
    },
    style: { cursor: 'pointer' },
  });
  const handleView = (recordVal: any) => {
    setDataView(recordVal);
    setIsOpenModalView(true);
  };
  const handleEdit = (recordVal: any) => {
    setRecord(recordVal);
    setEdit(true);
    setVisibleForm(true);
  };
  useEffect(() => {
    getAllChuyenNganhModel();
    return () => {
      setConditionNguoiDungCuThe({});
    };
  }, []);
  useEffect(() => {
    if (!access?.sinhVien) {
      getUserMetaDataFilterModel(1, 10);
    }
  }, [conditionNguoiDungCuThe]);
  const handleDel = async (id: string) => {
    try {
      const res = await deleteDot(id);
      if (res) {
        message.success('Xóa đợt thành công');
        setPage(1);
        getDotModel();
      }
    } catch (e) {
      console.log(e);
    }
  };
  const renderLast = (recordVal: any) => {
    return (
      <React.Fragment>
        <Tooltip title="Xem chi tiết">
          <Button
            // disabled={!canEdit || !checkAllow('THAO_TAC_SUA_KHAO_SAT')}
            type="primary"
            shape="circle"
            icon={<EyeOutlined />}
            onClick={() => handleView(recordVal)}
            title="Xem chi tiết"
          />
        </Tooltip>
        <Divider type="vertical" />
        {!access?.sinhVien && (
          <>
            <Tooltip title="Sửa">
              <Button
                // disabled={!canEdit || !checkAllow('THAO_TAC_SUA_KHAO_SAT')}
                type="default"
                shape="circle"
                icon={<EditOutlined />}
                onClick={() => handleEdit(recordVal)}
                title="Chỉnh sửa"
              />
            </Tooltip>
            <Divider type="vertical" />

            <Popconfirm
              // disabled={!checkAllow('THAO_TAC_XOA_KHAO_SAT')}
              title="Bạn có chắc muốn xóa?"
              onConfirm={() => handleDel(recordVal._id)}
            >
              <Tooltip title="Xóa">
                <Button
                  // disabled={!checkAllow('THAO_TAC_XOA_KHAO_SAT')}
                  type="primary"
                  danger
                  shape="circle"
                  icon={<DeleteOutlined />}
                  title="Xóa"
                />
              </Tooltip>
            </Popconfirm>
          </>
        )}
      </React.Fragment>
    );
  };
  const handleChangeStatus = async (check: boolean, id: string) => {
    if (check) {
      try {
        const res = await activeDot(id);
        if (res) {
          message.success('Kích hoạt thành công');
          getDotModel();
        }
      } catch (e) {
        console.log(e);
      }
    } else {
      try {
        const res = await unActiveDot(id);
        if (res) {
          message.success('Bỏ kích hoạt thành công');
          getDotModel();
        }
      } catch (e) {
        console.log(e);
      }
    }
  };
  const renderHinhThuDaoTao = (id: number) => {
    switch (id) {
      case 6:
        return 'Đại học vừa làm vừa học';
        break;
      case 7:
        return 'Đại học chính quy';
        break;
      case 8:
        return 'Đại học từ xa';
        break;
      default:
        return '___';
        break;
    }
  };
  const columns: IColumn<IThuVien.RecordDot>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
      onCell,
    },
    {
      title: 'Tên đợt',
      dataIndex: 'tenDot',
      align: 'center',
      width: 150,
      search: 'search',
      onCell,
    },
    {
      title: 'Thời gian',
      dataIndex: 'thoiGianBatDau',
      align: 'center',
      width: 200,
      onCell,
      render: (value, recordVal) => {
        return (
          <>
            {moment(value).format('DD/MM/YYYY')} -{' '}
            {moment(recordVal?.thoiGianKetThuc).format('DD/MM/YYYY')}
          </>
        );
      },
    },
    {
      title: 'Loại',
      dataIndex: 'loai',
      align: 'center',
      width: 150,
      onCell,
    },
    // {
    //   title: 'Phạm vi',
    //   dataIndex: 'phamVi',
    //   align: 'center',
    //   width: 150,
    //   onCell,
    // },
    // {
    //   title: 'Hình thức đào tạo',
    //   dataIndex: 'hinhThucDaoTaoId',
    //   align: 'center',
    //   width: 150,
    //   onCell,
    //   render: (value) => renderHinhThuDaoTao(value),
    // },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      align: 'center',
      width: 150,
      render: (value, recordVal) => {
        return (
          <>
            <Switch
              disabled={access?.sinhVien}
              checked={value}
              onChange={(e) => handleChangeStatus(e, recordVal?._id ?? '')}
            />
          </>
        );
      },
    },
    {
      title: 'Ghi chú',
      dataIndex: 'ghiChu',
      align: 'center',
      width: 150,
      onCell,
      render: (val) => {
        return (
          <Typography.Paragraph
            ellipsis={{ rows: 2, expandable: true, symbol: <span>Xem tiếp</span> }}
          >
            {val}
          </Typography.Paragraph>
        );
      },
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 170,
      fixed: 'right',
      render: renderLast,
    },
  ];
  const columnsViewDS = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
    },
    {
      title: 'Mã học viên',
      dataIndex: 'maDinhDanh',
      align: 'center',
      search: 'search',
      width: 180,
    },
    {
      title: 'Họ và tên',
      dataIndex: 'hoTenTacGia',
      align: 'center',
      search: 'search',
      width: 180,
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'soDienThoai',
      align: 'center',
      width: 180,
    },
    {
      title: 'Tên đề tài',
      dataIndex: 'ten',
      align: 'center',
      width: 250,
      render: (val: any) => {
        return (
          <Typography.Paragraph
            ellipsis={{ rows: 2, expandable: true, symbol: <span>Xem tiếp</span> }}
          >
            {val}
          </Typography.Paragraph>
        );
      },
    },
    {
      title: 'Người hướng dẫn',
      dataIndex: 'nguoiHuongDan',
      align: 'center',
      width: 180,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      align: 'center',
      width: 130,
      render: (val: any) => {
        const color =
          val === 'Đã duyệt'
            ? 'green'
            : val === 'Từ chối'
            ? 'red'
            : val === 'Chưa nộp'
            ? 'yellow'
            : 'blue';
        return <Tag color={color}>{val}</Tag>;
      },
    },
    {
      title: 'Thao tác',
      align: 'center',
      fixed: 'right',
      width: 180,
      render: (val: any) => {
        return (
          <>
            <Tooltip title="Xem chi tiết">
              <Button
                type="primary"
                shape="circle"
                icon={<EyeOutlined />}
                onClick={() => {
                  setDataViewDS(val);
                  setIsOpenModalViewDS(true);
                }}
              />
            </Tooltip>
          </>
        );
      },
    },
  ];
  const onChangeDate = (val: any) => {
    setPage(1);
    if (val) {
      setCondition({
        ...condition,

        // createdAt: {
        //   $lte: moment(val[1]).endOf('day').toDate(),
        //   $gte: moment(val[0]).startOf('day').toDate(),
        // },
        $and: [
          { thoiGianBatDau: { $lte: moment(val[1]).endOf('day').toDate() } },
          { thoiGianKetThuc: { $gte: moment(val[0]).startOf('day').toDate() } },
        ],
      });
    } else {
      delete condition.$and;
      setCondition({ ...condition });
    }
  };
  const handleChangeLoai = (val: any) => {
    setPage(1);
    if (val) {
      setCondition({ ...condition, loai: val });
    } else {
      delete condition.loai;
      setCondition({ ...condition });
    }
  };
  const handleChangeTrangThai = (val: any) => {
    setPage(1);
    if (val) {
      setCondition({ ...condition, trangThai: val === 'active' });
    } else {
      delete condition.trangThai;
      setCondition({ ...condition });
    }
  };
  const renderStatus = (val: any) => {
    const color =
      val === 'Đã duyệt'
        ? 'green'
        : val === 'Từ chối'
        ? 'red'
        : val === 'Chưa nộp'
        ? 'yellow'
        : 'blue';
    return <Tag color={color}>{val}</Tag>;
  };
  return (
    <>
      <TableBase
        otherProps={{ size: 'small' }}
        modelName={'quanlydot'}
        columns={columns}
        // getData={getDotModel}
        getData={access?.sinhVien ? getDotSinhVienModel : getDotModel}
        loading={loading}
        dependencies={[page, limit, condition]}
        hascreate={access?.sinhVien ? false : true}
        Form={FormThemMoi}
        title={'Quản lý đợt'}
        formType={'Drawer'}
        widthDrawer={'60%'}
      >
        {!access?.sinhVien && (
          <>
            Thời gian nộp:{' '}
            <RangePicker
              size="small"
              onChange={onChangeDate}
              allowClear
              // defaultValue={[moment(), moment()]}
              style={{ marginRight: '16px', width: 230 }}
            />
            Loại:{' '}
            <Select
              size="small"
              style={{ width: 150, marginRight: '16px' }}
              onChange={handleChangeLoai}
              placeholder={'Tất cả'}
              allowClear={true}
              options={[
                {
                  value: 'Luận văn',
                  label: 'Luận văn',
                },
                // {
                //   value: 'Luận án',
                //   label: 'Luận án',
                // },
                {
                  value: 'Khoá luận/Đồ án',
                  label: 'Khoá luận/Đồ án',
                },
              ]}
            />
            Trạng thái:{' '}
            <Select
              size="small"
              placeholder={'Tất cả'}
              allowClear={true}
              style={{ width: 150, marginRight: '16px' }}
              onChange={handleChangeTrangThai}
              options={[
                {
                  value: 'active',
                  label: 'Kích hoạt',
                },
                {
                  value: 'unActive',
                  label: 'Chưa kích hoạt',
                },
              ]}
            />
          </>
        )}
      </TableBase>
      <Modal
        title="Xem chi tiết"
        visible={isOpenModalView}
        width={'60%'}
        onOk={() => {
          setIsOpenModalView(false);
        }}
        onCancel={() => {
          setIsOpenModalView(false);
        }}
        destroyOnClose
      >
        <Descriptions
          bordered
          column={{ xxl: 2, xl: 2, lg: 2, md: 2, sm: 2, xs: 1 }}
          labelStyle={{ fontWeight: 600 }}
        >
          {/*<Descriptions.Item label="Mã lưu chiểu">{dataView?.maLuuChieu}</Descriptions.Item>*/}
          <Descriptions.Item label="Tên đợt" span={24}>
            {dataView?.tenDot}
          </Descriptions.Item>
          <Descriptions.Item label="Ghi chú" span={24}>
            {dataView?.ghiChu}
          </Descriptions.Item>
          <Descriptions.Item label="Loại">{dataView?.loai}</Descriptions.Item>
          <Descriptions.Item label="Trạng thái">
            {dataView?.trangThai ? (
              <Tag color={'green'}>Kích hoạt</Tag>
            ) : (
              <Tag color={'red'}>Chưa kích hoạt</Tag>
            )}
          </Descriptions.Item>
          <Descriptions.Item label="Thời gian bắt đầu">
            {moment(dataView?.thoiGianBatDau).format('DD/MM/YYYY')}
          </Descriptions.Item>
          <Descriptions.Item label="Thời gian kết thúc">
            {moment(dataView?.thoiGianKetThuc).format('DD/MM/YYYY')}
          </Descriptions.Item>
        </Descriptions>

        <TableBase
          modelName={'danhsachdot'}
          columns={columnsViewDS}
          getData={() => {
            getDanhSachDotModel(dataView?._id ?? '');
          }}
          loading={loadingDSDot}
          dependencies={[pageDot, limitDot, conditionDot]}
          hideCard={false}
          title={'Danh sách nộp'}
        />
        <Modal
          title="Xem chi tiết"
          visible={isOpenModalViewDS}
          width={'60%'}
          onOk={() => {
            setIsOpenModalViewDS(false);
          }}
          onCancel={() => {
            setIsOpenModalViewDS(false);
          }}
        >
          <Descriptions
            bordered
            column={{ xxl: 2, xl: 2, lg: 2, md: 2, sm: 2, xs: 1 }}
            labelStyle={{ fontWeight: 600 }}
          >
            <Descriptions.Item label="Tên đề tài" span={24}>
              {dataViewDS?.ten ?? ''}
            </Descriptions.Item>
            <Descriptions.Item label="Nơi công tác" span={24}>
              {dataViewDS?.noiCongTac ?? ''}
            </Descriptions.Item>
            <Descriptions.Item label="Họ tên tác giả">
              {dataViewDS?.hoTenTacGia ?? ''}
            </Descriptions.Item>
            <Descriptions.Item label="Người hướng dẫn">
              {dataViewDS?.nguoiHuongDan ?? ''}
            </Descriptions.Item>
            <Descriptions.Item label="Mã học viên">
              {dataViewDS?.maDinhDanh ?? ''}
            </Descriptions.Item>
            <Descriptions.Item label="Ngày sinh">
              {dataViewDS?.ngaySinh
                ? moment(dataViewDS?.ngaySinh).format('DD/MM/YYYY')
                : 'Không có'}
            </Descriptions.Item>
            <Descriptions.Item label="Số điện thoại">
              {dataViewDS?.soDienThoai ?? ''}
            </Descriptions.Item>
            <Descriptions.Item label="Tên đợt">{dataViewDS?.idDot?.tenDot ?? ''}</Descriptions.Item>
            <Descriptions.Item label="Trạng thái">
              {renderStatus(dataViewDS?.trangThai)}
            </Descriptions.Item>
            <Descriptions.Item label="Thời gian nộp">
              {moment(dataViewDS?.thoiGianNop).format('DD/MM/YYYY')}
            </Descriptions.Item>
            <Descriptions.Item label="Chức danh">{dataViewDS?.chucDanh ?? ''}</Descriptions.Item>
            <Descriptions.Item label="Học vị">{dataViewDS?.hocVi ?? ''}</Descriptions.Item>
            <Descriptions.Item label="Chuyên ngành">
              {dataViewDS?.chuyenNganh ?? ''}
            </Descriptions.Item>
            <Descriptions.Item label="Mã chuyên ngành">
              {dataViewDS?.maChuyenNganh ?? ''}
            </Descriptions.Item>
          </Descriptions>
        </Modal>
      </Modal>
    </>
  );
};
export default QuanLyDot;
