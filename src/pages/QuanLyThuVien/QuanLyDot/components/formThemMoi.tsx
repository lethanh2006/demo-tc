import TableBase from '@/components/Table';
import UploadDocs from '@/components/UploadFIles';
import FormThemMoiDanhSach from '@/pages/QuanLyThuVien/QuanLyDot/components/formThemMoiDanhSach';
import {
  createDot,
  deleteLuanAn,
  editDot,
  getFileMau,
  importDanhSachDot,
} from '@/services/QuanLyThuVien/quanlythuvien';
import rules from '@/utils/rules';
import {
  DeleteOutlined,
  DownloadOutlined,
  EditOutlined,
  EyeOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import {
  Button,
  Card,
  Col,
  DatePicker,
  Descriptions,
  Divider,
  Form,
  Input,
  message,
  Modal,
  Popconfirm,
  Row,
  Select,
  Spin,
  Table,
  Tabs,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import FileDownload from 'js-file-download';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import { renderColor } from '@/pages/QuanLyThuVien/Until';

const FormThemMoi = () => {
  const { getDotModel, setVisibleForm, edit, record } = useModel('quanlydot');
  const {
    getDanhSachDotModel,
    page,
    limit,
    condition,
    loading: loadingDSDot,
    setVisibleForm: setVisibleFormDS,
    setIdDot,
    setLoai: setLoaiDS,
    setRecord: setRecordDs,
    setEdit: setEditDS,
  } = useModel('danhsachdot');
  const { RangePicker } = DatePicker;
  const [form] = Form.useForm();
  const [formSubmiting, setFormSubmiting] = useState<boolean>(false);
  const [visibleModal, setVisibleModal] = useState<boolean>(false);
  const [visibleModalResult, setVisibleModalResult] = useState<boolean>(false);
  const [loadingSpin, setLoadingSpin] = useState<boolean>(false);
  const [activeTabs, setActiveTabs] = useState<string>('1');
  const [idCurrentDot, setIdCurrentDot] = useState<string>(edit ? record?._id ?? '' : '');
  const [dataCurrentDot, setDataCurrentDot] = useState<any>(edit ? record : {});
  const [isOpenModalViewDS, setIsOpenModalViewDS] = useState<boolean>(false);
  const [dataViewDS, setDataViewDS] = useState<any>();
  const [dataError, setDataError] = useState<any>();
  useEffect(() => {
    if (record) {
      setIdDot(record?._id ?? '');
      setLoaiDS(record?.loai ?? '');
    }
  }, [record]);
  const handleSubmit = async (val: any) => {
    if (formSubmiting) return;
    setFormSubmiting(true);
    const value = { ...val };
    if (val.time) {
      value.thoiGianBatDau = moment(val?.time[0]).toISOString();
      value.thoiGianKetThuc = moment(val?.time[1]).toISOString();
    }
    value.tenDot = val.tenDot?.trim();
    value.ghiChu = val.ghiChu?.trim();
    console.log(value);
    delete value.time;
    if (edit || idCurrentDot) {
      try {
        const res = await editDot(record?._id ?? idCurrentDot, value);
        if (res) {
          // message.success('Chỉnh sửa đợt thành công');
          getDotModel();
          // setVisibleForm(false);
          setDataCurrentDot(res?.data?.data);
          setActiveTabs('2');
        }
      } catch (e) {
        console.log(e);
      }
    } else {
      if (idCurrentDot && idCurrentDot !== '') {
        setActiveTabs('2');
      } else {
        value.trangThai = true;
        try {
          const res = await createDot(value);
          if (res) {
            message.success('Thêm đợt thành công');
            console.log('ré dot', res);
            setIdCurrentDot(res?.data?.data?._id);
            setIdDot(res?.data?.data?._id);
            setDataCurrentDot(res?.data?.data);
            getDotModel();
            setActiveTabs('2');
          }
        } catch (e) {
          console.log(e);
        }
      }
    }
    setTimeout(() => {
      setFormSubmiting(false);
    }, 2000);
  };
  const onChangeDate = (val: any) => {
    console.log('va', val);
  };
  const handleChangeLoai = (val: any) => {
    setLoaiDS(val);
  };
  const handleChangeTabs = (val: string) => {
    setActiveTabs(val);
  };
  const deleteLuanVan = async (id: string) => {
    const res = await deleteLuanAn(id);
    if (res) {
      message.success('Xoá thành công');
      getDanhSachDotModel(idCurrentDot);
    }
  };
  const handleEdit = (recordVal: any) => {
    console.log('valll', recordVal);
    setRecordDs(recordVal);
    setEditDS(true);
    setVisibleFormDS(true);
  };
  const columns = [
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
        return <Tag color={renderColor(val)}>{val}</Tag>;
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
                // disabled={moment(dataCurrentDot?.thoiGianKetThuc).isBefore(moment())}
                type="primary"
                shape="circle"
                icon={<EyeOutlined />}
                onClick={() => {
                  setDataViewDS(val);
                  setIsOpenModalViewDS(true);
                }}
              />
            </Tooltip>
            <Divider type="vertical" />
            <Tooltip title="Chỉnh sửa">
              <Button
                disabled={moment(dataCurrentDot?.thoiGianKetThuc).isBefore(moment())}
                type="default"
                shape="circle"
                icon={<EditOutlined />}
                onClick={() => handleEdit(val)}
                title="Chỉnh sửa"
              />
            </Tooltip>
            <Divider type="vertical" />
            <Popconfirm
              title="Bạn có chắc chắn xoá?"
              onConfirm={() => {
                deleteLuanVan(val?._id);
              }}
              disabled={moment(dataCurrentDot?.thoiGianKetThuc).isBefore(moment())}
              okText="Đồng ý"
              cancelText="Huỷ"
            >
              <Tooltip title="Xóa">
                <Button
                  disabled={moment(dataCurrentDot?.thoiGianKetThuc).isBefore(moment())}
                  shape="circle"
                  type={'primary'}
                  danger
                  icon={<DeleteOutlined />}
                />
              </Tooltip>
            </Popconfirm>
          </>
        );
      },
    },
  ];
  const onSubmitFile = async (val: any) => {
    setLoadingSpin(true);
    const newVal = { ...val };
    try {
      const res = await importDanhSachDot(idCurrentDot, newVal);
      if (res) {
        message.success('Import danh sách thành công');
        getDanhSachDotModel(idCurrentDot);
        setDataError(res?.data?.error);
        setLoadingSpin(false);
        setVisibleModal(false);
        if (res?.data?.error && res?.data?.error?.length > 0) {
          setVisibleModalResult(true);
        }
      }
    } catch (e) {
      setLoadingSpin(false);
      console.log(e);
    }
  };
  const handleExportFileMau = async () => {
    const res = await getFileMau();
    if (res) {
      FileDownload(res?.data, 'File_mau_danh_sach.xlsx');
    }
  };
  const renderStatus = (val: any) => {
    return <Tag color={renderColor(val)}>{val}</Tag>;
  };
  return (
    <Card title={edit ? 'Chỉnh sửa' : 'Thêm mới'}>
      <Tabs onChange={handleChangeTabs} defaultValue={'1'} activeKey={activeTabs}>
        <Tabs.TabPane tab="Thông tin đợt" key="1">
          <Form
            onFinish={handleSubmit}
            initialValues={edit ? record : undefined}
            layout={'vertical'}
            form={form}
          >
            <Row gutter={16}>
              <Col span={24}>
                <Form.Item
                  label={'Tên đợt'}
                  name={'tenDot'}
                  rules={[...rules.required, ...rules.text, ...rules.length(200)]}
                >
                  <Input placeholder="Tên đợt" />
                </Form.Item>
              </Col>
              {/*<Col span={12}>*/}
              {/*  <Form.Item label={'Mã lưu chiểu'} name={'maLuuChieu'} rules={[...rules.required]}>*/}
              {/*    <Input />*/}
              {/*  </Form.Item>*/}
              {/*</Col>{' '}*/}
              <Col span={12}>
                <Form.Item label={'Loại'} name={'loai'} rules={[...rules.required]}>
                  <Select
                    placeholder="Loại"
                    // defaultValue="lucy"
                    style={{ width: '100%' }}
                    onChange={handleChangeLoai}
                    options={[
                      {
                        value: 'Luận văn',
                        label: 'Luận văn',
                      },
                      {
                        value: 'Khoá luận/Đồ án',
                        label: 'Khoá luận/ Đồ án',
                      },
                    ]}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label={'Thời gian diễn ra'}
                  name={'time'}
                  rules={[...rules.required]}
                  initialValue={
                    edit
                      ? [moment(record?.thoiGianBatDau), moment(record?.thoiGianKetThuc)]
                      : undefined
                  }
                >
                  <RangePicker
                    style={{ marginRight: '16px', width: '100%' }}
                    onChange={onChangeDate}
                    // defaultValue={[moment(), moment()]}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item
                  label={'Ghi chú'}
                  name={'ghiChu'}
                  rules={[...rules.text, ...rules.length(500)]}
                >
                  <Input.TextArea
                    placeholder="Ghi chú"
                    style={{ marginTop: '10px', width: '100%' }}
                    // onChange={(e) => onChangeDapAn(e, cauHoi, indexCauHoi)}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item style={{ textAlign: 'center' }}>
                  <Button type={'primary'} htmlType={'submit'} loading={formSubmiting}>
                    Tiếp theo
                  </Button>
                </Form.Item>
              </Col>
            </Row>
          </Form>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Danh sách nộp" key="2" disabled={!edit}>
          <p style={{ textAlign: 'center', color: '#007EB9' }}>
            {moment(dataCurrentDot?.thoiGianKetThuc).isBefore(moment()) &&
              'Đợt đã quá thời gian không được thêm danh sách nộp!'}
          </p>
          <TableBase
            otherProps={{ size: 'small' }}
            modelName={'danhsachdot'}
            columns={columns}
            getData={() => {
              getDanhSachDotModel(idCurrentDot);
            }}
            loading={loadingDSDot}
            dependencies={[page, limit, condition]}
            Form={FormThemMoiDanhSach}
            hascreate={!moment(dataCurrentDot?.thoiGianKetThuc).isBefore(moment())}
            widthDrawer={'70%'}
            formType={'Drawer'}
            hideCard={true}
          >
            <Button
              size="small"
              icon={<UploadOutlined />}
              style={{ marginRight: '16px', marginBottom: '8px' }}
              onClick={() => {
                setVisibleModal(true);
              }}
              disabled={moment(dataCurrentDot?.thoiGianKetThuc).isBefore(moment())}
            >
              Import
            </Button>
            <Button
              size="small"
              icon={<DownloadOutlined />}
              onClick={() => {
                handleExportFileMau();
              }}
            >
              File mẫu import
            </Button>
          </TableBase>
          <div style={{ textAlign: 'center' }}>
            <Button
              type={'primary'}
              style={{ margin: '8px auto' }}
              onClick={() => {
                getDotModel();
                setVisibleForm(false);
                if (edit) {
                  message.success('Chỉnh sửa đợt thành công');
                } else {
                  message.success('Thêm đợt thành công');
                }
              }}
            >
              Lưu
            </Button>
          </div>
        </Tabs.TabPane>
      </Tabs>
      <Modal
        title="Import danh sách nộp"
        visible={visibleModal}
        onCancel={() => {
          setVisibleModal(false);
        }}
        footer={[]}
        destroyOnClose
      >
        <Spin spinning={loadingSpin}>
          <Form onFinish={onSubmitFile}>
            <Form.Item name="file" rules={[...rules.fileRequired]}>
              <UploadDocs />
            </Form.Item>
            <Row justify="center">
              <Form.Item style={{ marginBottom: 0 }}>
                <Button type="primary" htmlType="submit">
                  Tải lên
                </Button>
              </Form.Item>
            </Row>
          </Form>
        </Spin>
      </Modal>
      <Modal
        title="Kết quả import"
        visible={visibleModalResult}
        onCancel={() => {
          setVisibleModalResult(false);
        }}
        footer={
          <>
            <Button
              type={'primary'}
              onClick={() => {
                setVisibleModalResult(false);
              }}
            >
              Đóng
            </Button>
          </>
        }
        destroyOnClose
      >
        <Table
          size={'small'}
          dataSource={dataError}
          columns={[
            {
              title: 'STT',
              dataIndex: 'STT',
              align: 'center',
            },
            {
              title: 'Lỗi',
              dataIndex: 'error',
              align: 'center',
            },
          ]}
        />
      </Modal>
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
          <Descriptions.Item label="Người hướng dẫn">
            {dataViewDS?.nguoiHuongDan ?? ''}
          </Descriptions.Item>
          <Descriptions.Item label="Mã học viên">{dataViewDS?.maDinhDanh ?? ''}</Descriptions.Item>
          <Descriptions.Item label="Họ tên tác giả">
            {dataViewDS?.hoTenTacGia ?? ''}
          </Descriptions.Item>
          <Descriptions.Item label="Ngày sinh">
            {dataViewDS?.ngaySinh ? moment(dataViewDS?.ngaySinh).format('DD/MM/YYYY') : 'Không có'}
          </Descriptions.Item>
          <Descriptions.Item label="Số điện thoại">
            {dataViewDS?.soDienThoai ?? ''}
          </Descriptions.Item>
          <Descriptions.Item label="Nơi công tác">{dataViewDS?.noiCongTac ?? ''}</Descriptions.Item>
          <Descriptions.Item label="Tên đợt">{dataViewDS?.idDot?.tenDot ?? ''}</Descriptions.Item>
          <Descriptions.Item label="Trạng thái">
            {renderStatus(dataViewDS?.trangThai)}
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
    </Card>
  );
};
export default FormThemMoi;
