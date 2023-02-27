import TableBase from '@/components/Table';
import { useModel } from '@@/plugin-model/useModel';
import {
  Button,
  Divider,
  message,
  Modal,
  Select,
  Tag,
  Descriptions,
  Table,
  DatePicker,
  Space,
  Input,
} from 'antd';
import {
  CheckOutlined,
  CloseOutlined,
  EyeOutlined,
  FileDoneOutlined,
  ReloadOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import React, { useEffect, useRef, useState } from 'react';
import moment from 'moment';
import Highlighter from 'react-highlight-words';
import type { ColumnsType, ColumnType } from 'antd/es/table';
import type { InputRef } from 'antd';
import type { FilterConfirmProps } from 'antd/es/table/interface';
const formatter = new Intl.NumberFormat('vi-VN', {
  style: 'currency',
  currency: 'VND',
  minimumFractionDigits: 0,
});
const { TextArea } = Input;
const CoffeeManager = () => {
  const { getCoffeeModel, condition, page, limit, loading, confirm, setCondition, setPage } =
    useModel('coffee');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalReject, setIsModalReject] = useState(false);
  const [idOrder, setIdOrder] = useState<string>('');
  const [textReject, setTextReject] = useState<string>('');
  const [dataView, setDataView] = useState<ICoffee.Record>();
  const { RangePicker } = DatePicker;
  const [cond, setCond] = useState<any>({
    trangThaiDon: { $ne: 'Giỏ hàng' },
    createdAt: {
      $lte: moment().endOf('day').toDate(),
      $gte: moment().startOf('day').toDate(),
    },
  });
  useEffect(() => {
    setCond({
      trangThaiDon: { $ne: 'Giỏ hàng' },
      createdAt: {
        $lte: moment().endOf('day').toDate(),
        $gte: moment().startOf('day').toDate(),
      },
    });
  }, []);
  useEffect(() => {
    setCondition({ ...cond });
  }, [cond]);
  const renderLast1 = (record: ICoffee.Record) => {
    return (
      <React.Fragment>
        <Button
          type="default"
          shape="circle"
          onClick={() => {
            setDataView(record);
            setIsModalOpen(true);
          }}
          title="Xem chi tiết"
        >
          <EyeOutlined />
        </Button>
        <Divider type="vertical" />
        <Button
          type="primary"
          shape="circle"
          disabled={
            record.trangThaiDon === 'Hoàn tất' ||
            record.trangThaiDon === 'Đã xác nhận' ||
            record.trangThaiDon === 'Từ chối' ||
            record.trangThaiDon === 'Hủy'
          }
          onClick={() => {
            confirm(record?._id ?? '', 'Đã xác nhận').then(() => {
              message.success('Xác nhận thành công');
              getCoffeeModel({
                page,
                limit,
              });
            });
          }}
          title="Xác nhận đơn"
        >
          <CheckOutlined />
        </Button>
        <Divider type="vertical" />
        <Button
          type="default"
          shape="circle"
          disabled={
            record.trangThaiDon === 'Hoàn tất' ||
            record.trangThaiDon === 'Từ chối' ||
            record.trangThaiDon === 'Đã xác nhận' ||
            record.trangThaiDon === 'Hủy'
          }
          onClick={() => {
            setIdOrder(record?._id);
            setIsModalReject(true);
          }}
          title="Từ chối đơn"
        >
          <CloseOutlined />
        </Button>
        <Divider type="vertical" />
        <Button
          type="default"
          shape="circle"
          disabled={
            record.trangThaiDon === 'Hoàn tất' ||
            record.trangThaiDon === 'Từ chối' ||
            record.trangThaiDon === 'Hủy'
          }
          onClick={() => {
            confirm(record?._id ?? '', 'Hoàn tất').then(() => {
              message.success('Hoàn tất thành công');
              getCoffeeModel({
                page,
                limit,
              });
            });
          }}
          title="Hoàn tất đơn"
        >
          <FileDoneOutlined />
        </Button>
        <Divider type="vertical" />
      </React.Fragment>
    );
  };
  function formatPhoneNumber(phoneNumberString: string) {
    const cleaned = ('' + phoneNumberString).replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
      return '(' + match[1] + ') ' + match[2] + '-' + match[3];
    }
    return null;
  }
  useEffect(() => {
    const timeInterval = setInterval(() => {
      getCoffeeModel({ page, limit });
    }, 120000);
    return () => {
      clearInterval(timeInterval);
    };
  }, [cond, page]);
  const renderStatus = (status: string) => {
    const color =
      status === 'Chờ xử lý'
        ? 'yellow'
        : status === 'Từ chối'
        ? 'red'
        : status === 'Hoàn tất'
        ? 'green'
        : 'geekblue';

    return <Tag color={color}>{status?.toUpperCase()}</Tag>;
  };
  const columns: any[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
    },
    {
      title: 'Mã đơn hàng',
      dataIndex: 'maDonHang',
      width: 120,
      align: 'center',
      search: 'search',
      render: (val: any, recordVal: any) => {
        const color =
          recordVal?.trangThaiDon === 'Chờ xử lý'
            ? 'yellow'
            : recordVal?.trangThaiDon === 'Từ chối'
            ? 'red'
            : recordVal?.trangThaiDon === 'Hoàn tất'
            ? 'green'
            : 'geekblue';

        return <Tag color={color}>{val ? val.toUpperCase() : 'Không có'}</Tag>;
      },
    },
    {
      title: 'Họ và tên',
      dataIndex: 'hoTen',
      align: 'center',
      width: 150,
      search: 'search',
      render: (val: any) => val ?? 'Không có',
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'soDienThoai',
      align: 'center',
      width: 150,
      // render: (val: any) => val ?? 'Không có',
      render: (val: any) => {
        return (
          <>
            {val ? (
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  width={16}
                  height={16}
                  style={{ marginRight: '4px', color: '#007EB9' }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                {formatPhoneNumber(val ?? '')}
              </div>
            ) : (
              'Không có'
            )}
          </>
        );
      },
    },
    {
      title: 'Tên món',
      dataIndex: ['thongTinDatHang'],
      align: 'center',
      width: 200,
      render: (val: any) => {
        return (
          <>
            {val?.map((val2: { InventoryItemName: any }) => {
              const color =
                val2?.InventoryItemName.length <= 5
                  ? 'gold'
                  : val2?.InventoryItemName.length <= 10
                  ? 'red'
                  : val2?.InventoryItemName.length <= 20
                  ? 'cyan'
                  : 'purple';

              return (
                <>
                  {val2?.InventoryItemName.length < 20 ? (
                    <Tag style={{ marginBottom: '4px' }} color={color}>
                      {val2?.InventoryItemName}
                    </Tag>
                  ) : (
                    <p
                      style={{
                        color: `${color}`,
                        border: `1px solid ${color}`,
                        borderRadius: '2px',
                      }}
                    >
                      {val2?.InventoryItemName}
                    </p>
                  )}
                </>
              );
            })}
          </>
        );
      },
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThaiDon',
      align: 'center',
      width: 150,
      render: (val: any) => renderStatus(val),
    },
    {
      title: 'Tổng tiền',
      dataIndex: 'tongTien',
      //dataIndex: ['tongTien'],
      align: 'center',
      width: 150,
      // render: (val: any, recordVal: any) => {
      //   let totalPrice = 0;
      //   val?.map((val2: { UnitPrice: number; BuyQuantity: number }) => {
      //     totalPrice += val2.UnitPrice * val2.BuyQuantity;
      //   });
      //   return formatter.format(recordVal?.tongTien ? recordVal?.tongTien ?? 0 : totalPrice ?? 0);
      //   //return formatter.format(totalPrice ?? 0);
      // },
      render: (val: any) => {
        return formatter.format(val ?? 0);
        //return formatter.format(totalPrice ?? 0);
      },
    },
    { title: 'Điểm đã dùng', dataIndex: 'diemMuonDung', align: 'center', width: 100 },
    {
      title: 'Hình thức giao hàng',
      dataIndex: 'hinhThucNhanHang',
      align: 'center',
      width: 180,
      render: (val: any) => {
        const color = val === 'Tận nơi' ? 'cyan' : 'purple';
        return (
          <>
            {val ? (
              <Tag style={{ marginBottom: '4px' }} color={color}>
                {val}
              </Tag>
            ) : (
              'Không có'
            )}
          </>
        );
      },
    },
    {
      title: 'Hình thức nhận',
      dataIndex: 'loaiThoiGianNhanHang',
      align: 'center',
      width: 150,
    },
    {
      title: 'Địa chỉ',
      dataIndex: 'diaChi',
      align: 'center',
      width: 150,
      render: (val: any) => val ?? 'Không có',
    },
    {
      title: 'Hình thức thanh toán',
      dataIndex: 'hinhThucThanhToan',
      align: 'center',
      width: 180,
      render: (val: any) => val,
    },
    {
      title: 'Thời gian gửi đơn',
      dataIndex: 'createdAt',
      align: 'center',
      width: 150,
      render: (val: any) => {
        return val ? moment(val).format('HH:mm DD/MM/YYYY') : 'Không có';
      },
    },
    {
      title: 'Thời gian nhận',
      dataIndex: 'thoiGianGiaoHang',
      align: 'center',
      width: 150,
      render: (val: any) => {
        return val ? moment(val).format('HH:mm DD/MM/YYYY') : 'Không có';
      },
    },
    {
      title: 'Thời gian xác nhận',
      dataIndex: 'thoiGianXacNhanDon',
      align: 'center',
      width: 180,
      render: (val: any) => {
        return val ? moment(val).format('HH:mm DD/MM/YYYY') : 'Không có';
      },
    },
    {
      title: 'Thời gian từ chối',
      dataIndex: 'thoiGianTuChoi',
      align: 'center',
      width: 150,
      render: (val: any) => {
        return val ? moment(val).format('HH:mm DD/MM/YYYY') : 'Không có';
      },
    },
    {
      title: 'Thời gian hoàn tất',
      dataIndex: 'thoiGianHoanThanh',
      align: 'center',
      width: 150,
      render: (val: any) => {
        return val ? moment(val).format('HH:mm DD/MM/YYYY') : 'Không có';
      },
    },
    {
      title: 'Ghi chú',
      dataIndex: 'ghiChu',
      align: 'center',
      width: 150,
    },

    {
      title: 'Thao tác',
      align: 'center',
      render: (record: ICoffee.Record) => renderLast1(record),
      fixed: 'right',
      width: 220,
    },
  ];
  const handleChange = (value: string) => {
    setPage(1);
    if (value === 'Tất cả') {
      // getCoffeeModel({
      //   page: 1,
      //   limit,
      //   condition: {
      //     ...cond,
      //     trangThaiDon: { $ne: 'Giỏ hàng' },
      //   },
      // });
      setCond({ ...cond, trangThaiDon: { $ne: 'Giỏ hàng' } });
    } else {
      // getCoffeeModel({
      //   page: 1,
      //   limit,
      //   condition: {
      //     ...cond,
      //     trangThaiDon: value,
      //   },
      // });
      setCond({ ...cond, trangThaiDon: value });
    }
  };
  const handleChange2 = (value: string) => {
    setPage(1);
    if (value === 'Tất cả') {
      delete cond.hinhThucNhanHang;
      // getCoffeeModel({
      //   page: 1,
      //   limit,
      //   condition: {
      //     ...cond,
      //     trangThaiDon: { $ne: 'Giỏ hàng' },
      //   },
      // });
      setCond({ ...cond, trangThaiDon: { $ne: 'Giỏ hàng' } });
    } else {
      // getCoffeeModel({
      //   page: 1,
      //   limit,
      //   condition: {
      //     ...cond,
      //     hinhThucNhanHang: value,
      //   },
      // });
      setCond({ ...cond, hinhThucNhanHang: value });
    }
  };
  const handleOk = () => {
    if (textReject === '') {
      message.warn('Vui lòng nhập lý do từ chối');
    } else {
      confirm(idOrder ?? '', 'Từ chối', textReject).then(() => {
        message.success('Từ chối thành công');
        getCoffeeModel({
          page,
          limit,
        });
        setIsModalReject(false);
      });
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };
  const columnsView = [
    {
      title: 'STT',
      dataIndex: 'index',
      key: 'name',
      align: 'center',
    },
    {
      title: 'Tên món',
      dataIndex: 'InventoryItemName',
      align: 'center',
    },
    {
      title: 'Số lượng',
      dataIndex: 'BuyQuantity',
      align: 'center',
    },
    {
      title: 'Đơn giá',
      dataIndex: 'UnitPrice',
      key: 'address',
      align: 'center',
      render: (val: any) => {
        return formatter.format(val ?? 0);
      },
    },
    {
      title: 'Thành tiền',
      dataIndex: 'UnitPrice',
      key: 'address',
      align: 'center',
      render: (val: any, recordVal: any) => {
        const count = +val * +recordVal.BuyQuantity;
        return formatter.format(count ?? 0);
      },
    },
    {
      title: 'Ghi chú',
      dataIndex: 'Note',
      align: 'center',
      render: (val: any) => {
        return val;
      },
    },
  ];
  const handleChangeTime = (value: any) => {
    setPage(1);
    if (value) {
      // getCoffeeModel({
      //   page: 1,
      //   limit,
      //   condition: {
      //     ...cond,
      //     createdAt: {
      //       $lte: moment(value[1]).endOf('day').toDate(),
      //       $gte: moment(value[0]).startOf('day').toDate(),
      //     },
      //   },
      // });
      setCond({
        ...cond,
        createdAt: {
          $lte: moment(value[1]).endOf('day').toDate(),
          $gte: moment(value[0]).startOf('day').toDate(),
        },
      });
    } else {
      // getCoffeeModel({
      //   page: 1,
      //   limit,
      //   condition: {
      //     trangThaiDon: cond.trangThaiDon,
      //   },
      // });
      setCond({ trangThaiDon: cond.trangThaiDon });
    }
  };
  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setTextReject(e.currentTarget.value);
  };
  return (
    <>
      <TableBase
        modelName={'coffee'}
        columns={columns}
        getData={() =>
          getCoffeeModel({
            page,
            limit,
          })
        }
        loading={loading}
        dependencies={[page, limit, condition]}
      >
        Trạng thái:{' '}
        <Select
          defaultValue="Tất cả"
          style={{ width: 150, marginRight: '16px' }}
          onChange={handleChange}
        >
          <Select.Option value="Tất cả">Tất cả</Select.Option>
          <Select.Option value="Hoàn tất">Hoàn tất</Select.Option>
          <Select.Option value="Chờ xử lý">Chờ xử lý</Select.Option>{' '}
          <Select.Option value="Từ chối">Từ chối</Select.Option>
          <Select.Option value="Đã xác nhận">Đã xác nhận</Select.Option>
        </Select>
        Hình thức giao hàng:{' '}
        <Select
          defaultValue="Tất cả"
          style={{ width: 150, marginRight: '16px' }}
          onChange={handleChange2}
        >
          <Select.Option value="Tất cả">Tất cả</Select.Option>
          <Select.Option value="Tận nơi">Tận nơi</Select.Option>
          <Select.Option value="Tại quầy">Tại quầy</Select.Option>
        </Select>
        <RangePicker onChange={handleChangeTime} defaultValue={[moment(), moment()]} />
        <Button
          type={'primary'}
          onClick={() => {
            getCoffeeModel({
              page,
              limit,
            });
          }}
          style={{ marginLeft: '16px' }}
          icon={<ReloadOutlined />}
        >
          Reload
        </Button>
      </TableBase>
      <Modal
        title="Xem chi tiết"
        open={isModalOpen}
        onCancel={handleCancel}
        width={'60%'}
        okText={null}
        footer={<Button onClick={handleCancel}>Hủy</Button>}
        okButtonProps={{ style: { display: 'none' } }}
      >
        <Descriptions title="Thông tin chi tiết" bordered style={{ marginBottom: '16px' }}>
          <Descriptions.Item label="Họ và tên">{dataView?.hoTen}</Descriptions.Item>
          <Descriptions.Item label="Số điện thoại">
            {formatPhoneNumber(dataView?.soDienThoai ?? '')}
          </Descriptions.Item>
          <Descriptions.Item label="Trạng thái">
            {renderStatus(dataView?.trangThaiDon)}
          </Descriptions.Item>
          <Descriptions.Item label="Hình thức nhận">{dataView?.hinhThucNhanHang}</Descriptions.Item>
          <Descriptions.Item label="Hình thức thanh toán" span={2}>
            {dataView?.hinhThucThanhToan}
          </Descriptions.Item>
          <Descriptions.Item label="Ngày tạo">
            {dataView?.createdAt ? moment(dataView?.createdAt).format('DD/MM/YYYY') : 'Không có'}
          </Descriptions.Item>
          <Descriptions.Item label="Thời gian nhận" span={2}>
            {dataView?.thoiGianGiaoHang
              ? moment(dataView?.thoiGianGiaoHang).format('HH:mm DD/MM/YYYY')
              : 'Không có'}
          </Descriptions.Item>
          <Descriptions.Item label="Thời gian xác nhận">
            {dataView?.thoiGianXacNhanDon
              ? moment(dataView?.thoiGianXacNhanDon).format('HH:mm DD/MM/YYYY')
              : 'Không có'}
          </Descriptions.Item>
          <Descriptions.Item label="Thời gian từ chối">
            {dataView?.thoiGianTuChoi
              ? moment(dataView?.thoiGianTuChoi).format('HH:mm DD/MM/YYYY')
              : 'Không có'}
          </Descriptions.Item>
          <Descriptions.Item label="Thời gian hoàn tất" span={2}>
            {dataView?.thoiGianHoanThanh
              ? moment(dataView?.thoiGianHoanThanh).format('HH:mm DD/MM/YYYY')
              : 'Không có'}
          </Descriptions.Item>
          {dataView?.trangThaiDon === 'Từ chối' && (
            <Descriptions.Item label="Lí do từ chối" span={3}>
              {dataView?.liDoTuChoi}
            </Descriptions.Item>
          )}
        </Descriptions>
        <Table
          dataSource={
            dataView?.thongTinDatHang?.map((val, i) => {
              return { ...val, index: i + 1 };
            }) ?? []
          }
          columns={columnsView}
        />
      </Modal>
      <Modal
        title="Lý do từ chối"
        open={isModalReject}
        onOk={handleOk}
        onCancel={() => {
          setIsModalReject(false);
        }}
        destroyOnClose
        width={'60%'}
      >
        <TextArea onChange={onChange} rows={4} placeholder="Nhập lý do từ chối" />
      </Modal>
    </>
  );
};
export default CoffeeManager;
