import TableBase from '@/components/Table';
import { useModel } from 'umi';
import {
  Button,
  Card,
  DatePicker,
  Descriptions,
  Divider,
  message,
  Modal,
  Select,
  Table,
  Tag,
} from 'antd';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import {
  CheckOutlined,
  CloseOutlined,
  EyeOutlined,
  FileDoneOutlined,
  ExportOutlined,
} from '@ant-design/icons';
import { getAllNganh } from '@/services/NganhHoc/nganh';
import { exportDanhSach } from '@/services/QuanLyThuVien/quanlythuvien';
import fileDownload from 'js-file-download';

const QuanLyThuVien = () => {
  const { page, limit, condition, getThuVienModel, loading, setPage, setCondition } =
    useModel('quanlythuvien');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [dataView, setDataView] = useState<any>();
  const [typeSoft, setTypeSoft] = useState<string>();
  const [dateSelect, setDateSelect] = useState<any>();
  const [dateSelectRanger, setDateSelectRanger] = useState<any>();
  const { RangePicker } = DatePicker;

  const renderLast1 = (recordVal: any) => {
    return (
      <React.Fragment>
        {/*<Divider type="vertical" />*/}
        {/*<Button*/}
        {/*  type="default"*/}
        {/*  shape="circle"*/}
        {/*  disabled={*/}
        {/*    record.trangThaiDon === 'Hoàn tất' ||*/}
        {/*    record.trangThaiDon === 'Từ chối' ||*/}
        {/*    record.trangThaiDon === 'Đã xác nhận' ||*/}
        {/*    record.trangThaiDon === 'Hủy'*/}
        {/*  }*/}
        {/*  // onClick={() => {*/}
        {/*  //   setIdOrder(record?._id);*/}
        {/*  //   setIsModalReject(true);*/}
        {/*  // }}*/}
        {/*  title="Từ chối đơn"*/}
        {/*>*/}
        {/*  <CloseOutlined />*/}
        {/*</Button>*/}
        {/*<Divider type="vertical" />*/}
      </React.Fragment>
    );
  };
  const onCell = (recordVal: any) => ({
    onClick: () => {
      setIsModalOpen(true);
      setDataView(recordVal);
    },
    style: { cursor: 'pointer' },
  });
  const columns: any[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      fixed: 'left',
      onCell,
      width: 80,
    },
    {
      title: 'Mã sinh viên',
      dataIndex: ['maSv'],
      align: 'center',
      width: 150,
      search: 'search',
      fixed: 'left',
      onCell,
      render: (val: any) => val ?? 'Không có',
    },
    {
      title: 'Họ và tên',
      dataIndex: ['thongTinSinhVien', 'hoTen'],
      align: 'center',
      width: 150,
      search: 'search',
      fixed: 'left',
      onCell,
      render: (val: any) => val ?? 'Không có',
    },
    {
      title: 'Ngày sinh',
      dataIndex: ['thongTinSinhVien', 'ngaySinh'],
      align: 'center',
      onCell,
      width: 120,
      render: (val: moment.MomentInput) => {
        return val ? moment(val).format('DD/MM/YYYY') : 'Không có';
      },
    },
    {
      title: 'Khóa',
      dataIndex: ['thongTinSinhVien', 'khoa'],
      align: 'center',
      onCell,
      width: 100,
      render: (val: any) => val ?? 'Không có',
    },
    {
      title: 'Số điện thoại',
      dataIndex: ['thongTinSinhVien', 'soDienThoai'],
      align: 'center',
      onCell,
      width: 150,
      render: (val: any) => val ?? 'Không có',
    },
    {
      title: 'Thời gian',
      dataIndex: 'thang',
      align: 'center',
      width: 150,
      onCell,
      render: (val: any, recordVal: IThuVien.Record) => {
        return recordVal
          ? moment()
              .set('date', recordVal.ngay)
              .set('month', recordVal.thang)
              .set('year', recordVal.nam)
              .format('DD/MM/YYYY')
          : 'Không có';
      },
    },
    {
      title: 'Thời gian vào',
      dataIndex: 'thoiGianCheckIn',
      align: 'center',
      onCell,
      width: 150,
      render: (val: moment.MomentInput) => {
        return val ? moment(val).format('HH:mm DD/MM/YYYY') : 'Không có';
      },
    },
    {
      title: 'Thời gian ra',
      dataIndex: 'thoiGianCheckOut',
      align: 'center',
      onCell,
      width: 150,
      render: (val: moment.MomentInput) => {
        return val ? moment(val).format('HH:mm DD/MM/YYYY') : 'Không có';
      },
    },
    {
      title: 'Trạng thái vào',
      dataIndex: 'trangThaiCheckIn',
      align: 'center',
      onCell,
      width: 150,
      render: (val: any) => {
        return val ? <Tag color={'green'}>Đã vào</Tag> : <Tag color={'red'}>Chưa vào</Tag>;
      },
    },
    {
      title: 'Trạng thái ra',
      dataIndex: 'trangThaiCheckOut',
      align: 'center',
      onCell,
      width: 150,
      render: (val: any) => {
        return val ? <Tag color={'green'}>Đã ra</Tag> : <Tag color={'red'}>Chưa ra</Tag>;
      },
    },
    {
      title: 'Thao tác',
      align: 'center',
      fixed: 'right',
      width: 100,
      render: (record: IThuVien.Record) => (
        <Button
          type="primary"
          shape="circle"
          title="Xem chi tiết"
          onClick={() => {
            console.log('record', record);
            setDataView(record);
            setIsModalOpen(true);
          }}
        >
          <EyeOutlined />
        </Button>
      ),
    },
  ];
  const handleChange = (value: string) => {
    setPage(1);
    setTypeSoft(value);
    if (value) {
      switch (value) {
        case 'ALL':
          delete condition.$or;
          setCondition({ ...condition });
          break;
        case 'week':
          setCondition({
            ...condition,
            $or: [
              {
                createdAt: {
                  $lte: moment().endOf('day').toDate(),
                  $gte: moment().subtract(7, 'days').startOf('day').toDate(),
                },
              },
              {
                'chiTietCheckIn.thoiGianCheckIn': {
                  $lte: moment().endOf('day').toDate(),
                  $gte: moment().subtract(7, 'days').startOf('day').toDate(),
                },
              },
            ],
          });
          break;
        case 'month':
          setCondition({
            ...condition,

            $or: [
              {
                createdAt: {
                  $lte: moment().endOf('day').toDate(),
                  $gte: moment()
                    .set('month', moment().month() - 1)
                    .startOf('month')
                    .toDate(),
                },
              },
              {
                'chiTietCheckIn.thoiGianCheckIn': {
                  $lte: moment().endOf('day').toDate(),
                  $gte: moment()
                    .set('month', moment().month() - 1)
                    .startOf('month')
                    .toDate(),
                },
              },
            ],
          });
          break;
        case 'precious':
          setCondition({
            ...condition,
            $or: [
              {
                createdAt: {
                  $lte: moment().endOf('day').toDate(),
                  $gte: moment()
                    .set('month', moment().month() - 6)
                    .startOf('month')
                    .toDate(),
                },
              },
              {
                'chiTietCheckIn.thoiGianCheckIn': {
                  $lte: moment().endOf('day').toDate(),
                  $gte: moment()
                    .set('month', moment().month() - 6)
                    .startOf('month')
                    .toDate(),
                },
              },
            ],
          });
          break;
        case 'year':
          setCondition({
            ...condition,
            $or: [
              {
                createdAt: {
                  $lte: moment().endOf('day').toDate(),
                  $gte: moment()
                    .set('year', moment().year() - 1)
                    .startOf('year')
                    .toDate(),
                },
              },
              {
                'chiTietCheckIn.thoiGianCheckIn': {
                  $lte: moment().endOf('day').toDate(),
                  $gte: moment()
                    .set('year', moment().year() - 1)
                    .startOf('year')
                    .toDate(),
                },
              },
            ],
          });
          break;
        case 'detail':
          break;
        case 'about':
          break;
      }
    } else {
      delete condition.$or;
      setCondition({ ...condition });
    }
  };
  const handleChangeTime = (value: any) => {
    setDateSelectRanger(value);
    setPage(1);
    if (value) {
      setCondition({
        ...condition,
        $or: [
          {
            createdAt: {
              $lte: moment(value[1]).endOf('day').toDate(),
              $gte: moment(value[0]).startOf('day').toDate(),
            },
          },
          {
            'chiTietCheckIn.thoiGianCheckIn': {
              $lte: moment(value[1]).endOf('day').toDate(),
              $gte: moment(value[0]).startOf('day').toDate(),
            },
          },
        ],
      });
    } else {
      delete condition.$or;
      setCondition({ ...condition });
      setTypeSoft(undefined);
    }
  };
  const handleChangeTimeDate = (value: any) => {
    setDateSelect(value);
    setPage(1);
    if (value) {
      setCondition({
        ...condition,
        $or: [
          {
            createdAt: {
              $lte: moment(value).endOf('day').toDate(),
              $gte: moment(value).startOf('day').toDate(),
            },
          },
          {
            'chiTietCheckIn.thoiGianCheckIn': {
              $lte: moment(value).endOf('day').toDate(),
              $gte: moment(value).startOf('day').toDate(),
            },
          },
        ],
      });
    } else {
      delete condition.$or;
      setCondition({ ...condition });
      setTypeSoft(undefined);
    }
  };

  const handleExport = async () => {
    if (typeSoft === 'about') {
      if (!dateSelectRanger) {
        message.warn('Vui lòng chọn khoảng thời gian');
        return false;
      }
    }
    if (typeSoft === 'detail') {
      if (!dateSelect) {
        message.warn('Vui lòng chọn thời gian');
        return false;
      }
    }
    const timeStart = condition.$or?.[0]?.createdAt?.$gte??undefined;
    const timeEnd = condition.$or?.[0]?.createdAt?.$lte??undefined;
    await exportDanhSach(timeStart, timeEnd).then((response) => {
      if (response?.data) {
        fileDownload(response?.data, `${'Danh sách vào ra thư viện'}.docx`);
      }
    });
    return true;
  };
  return (
    <>
      <TableBase
        otherProps={{size:'small'}}
        title={'Ra vào thư viện'}
        modelName={'quanlythuvien'}
        columns={columns}
        getData={getThuVienModel}
        loading={loading}
        dependencies={[page, limit, condition]}
      >
        Chọn thời gian:{' '}
        <Select
          // defaultValue="ALL"
          size={'small'}
          allowClear={true}
          placeholder={'Tất cả'}
          style={{ width: 200, marginRight: '16px' }}
          onChange={handleChange}
          value={typeSoft}
          options={[
            // {
            //   value: 'ALL',
            //   label: 'Tất cả',
            // },
            {
              value: 'week',
              label: 'Tuần trước',
            },
            {
              value: 'month',
              label: 'Tháng trước',
            },
            {
              value: 'precious',
              label: '6 tháng trước',
            },
            {
              value: 'year',
              label: '1 Năm trước',
            },
            {
              value: 'detail',
              label: 'Thời gian cụ thể',
            },
            {
              value: 'about',
              label: 'Khoảng thời gian cụ thể',
            },
          ]}
        />
        {typeSoft === 'detail' && (
          <DatePicker
            size={'small'}
            style={{ marginRight: '16px' }}
            onChange={handleChangeTimeDate}
            disabledDate={(cur) => moment(cur).isAfter(moment())}
          />
        )}
        {typeSoft === 'about' && (
          <RangePicker
            size={'small'}
            style={{ marginRight: '16px' }}
            onChange={handleChangeTime}
            disabledDate={(cur) => moment(cur).isAfter(moment())}
          />
        )}
        <Button   size={'small'} icon={<ExportOutlined />} onClick={handleExport}>
          Export
        </Button>
      </TableBase>
      <Modal
        title="Xem chi tiết"
        visible={isModalOpen}
        onOk={() => {}}
        width={'60%'}
        footer={
          <>
            <Button
              onClick={() => {
                setIsModalOpen(false);
              }}
            >
              Đóng
            </Button>
          </>
        }
        onCancel={() => {
          setIsModalOpen(false);
        }}
      >
        <Descriptions
          bordered
          column={{ xxl: 2, xl: 2, lg: 2, md: 2, sm: 2, xs: 1 }}
          labelStyle={{ fontWeight: '600' }}
        >
          <Descriptions.Item label="Mã sinh viên">{dataView?.maSv}</Descriptions.Item>
          <Descriptions.Item label="Họ và tên">
            {dataView?.thongTinSinhVien?.hoTen}
          </Descriptions.Item>
          <Descriptions.Item label="Ngày sinh">
            {dataView?.thongTinSinhVien?.ngaySinh &&
              moment(dataView?.thongTinSinhVien?.ngaySinh).format('DD/MM/YYYY')}
          </Descriptions.Item>
          <Descriptions.Item label="Khóa">{dataView?.thongTinSinhVien?.khoa}</Descriptions.Item>
          <Descriptions.Item label="Số điện thoại">
            {dataView?.thongTinSinhVien?.soDienThoai
              ? dataView?.thongTinSinhVien?.soDienThoai
              : 'Không có'}
          </Descriptions.Item>
          <Descriptions.Item label="Ngành">{dataView?.thongTinSinhVien?.nganh}</Descriptions.Item>
          <Descriptions.Item label="Thời gian">
            {dataView
              ? moment()
                  .set('date', dataView.ngay)
                  .set('month', dataView.thang)
                  .set('year', dataView.nam)
                  .format('DD/MM/YYYY')
              : 'Không có'}
          </Descriptions.Item>
          <Descriptions.Item label="Thời gian buổi">Buổi {dataView?.buoi}</Descriptions.Item>
          <Descriptions.Item label="Thời gian vào">
            {dataView?.thoiGianCheckIn
              ? moment(dataView?.thoiGianCheckIn).format('HH:mm DD/MM/YYYY')
              : 'Chưa cập nhập'}
          </Descriptions.Item>
          <Descriptions.Item label="Thời gian ra">
            {dataView?.thoiGianCheckOut
              ? moment(dataView?.thoiGianCheckOut).format('HH:mm DD/MM/YYYY')
              : 'Chưa cập nhập'}
          </Descriptions.Item>
          <Descriptions.Item label="Trạng thái vào">
            {dataView?.trangThaiCheckIn ? (
              <Tag color="green">Đã vào</Tag>
            ) : (
              <Tag color="red">Chưa vào</Tag>
            )}
          </Descriptions.Item>
          <Descriptions.Item label="Trạng thái ra">
            {dataView?.trangThaiCheckOut ? (
              <Tag color="green">Đã ra</Tag>
            ) : (
              <Tag color="red">Chưa ra</Tag>
            )}
          </Descriptions.Item>
        </Descriptions>
        {/*<Card title={'Chi tiết check in'}>*/}
        {/*  <Table*/}
        {/*    dataSource={dataView?.chiTietCheckIn ?? []}*/}
        {/*    columns={[*/}
        {/*      {*/}
        {/*        title: 'Thời gian check in',*/}
        {/*        dataIndex: 'thoiGianCheckIn',*/}
        {/*        align: 'center',*/}
        {/*        render: (val) => {*/}
        {/*          return moment(val).format('HH:mm DD/MM/YYYY');*/}
        {/*        },*/}
        {/*      },*/}
        {/*      {*/}
        {/*        title: 'Trạng thái check in',*/}
        {/*        dataIndex: 'trangThaiCheckIn',*/}
        {/*        align: 'center',*/}
        {/*        render: (val) => {*/}
        {/*          return val ? (*/}
        {/*            <Tag color={'green'}>Đã check in</Tag>*/}
        {/*          ) : (*/}
        {/*            <Tag color={'red'}>Đã có lỗi xảy ra</Tag>*/}
        {/*          );*/}
        {/*        },*/}
        {/*      },*/}
        {/*      {*/}
        {/*        title: 'Thời gian check out',*/}
        {/*        dataIndex: 'maSv',*/}
        {/*        align: 'center',*/}
        {/*        render: (val) => {*/}
        {/*          return moment(val).format('HH:mm DD/MM/YYYY');*/}
        {/*        },*/}
        {/*      },*/}
        {/*      {*/}
        {/*        title: 'Trạng thái check out',*/}
        {/*        dataIndex: 'trangThaiCheckOut',*/}
        {/*        align: 'center',*/}
        {/*        render: (val) => {*/}
        {/*          return val ? (*/}
        {/*            <Tag color={'green'}>Đã check in</Tag>*/}
        {/*          ) : (*/}
        {/*            <Tag color={'red'}>Đã có lỗi xảy ra</Tag>*/}
        {/*          );*/}
        {/*        },*/}
        {/*      },*/}
        {/*    ]}*/}
        {/*  />*/}
        {/*</Card>*/}
      </Modal>
    </>
  );
};
export default QuanLyThuVien;
