import {
  Button,
  Card,
  Checkbox,
  Divider,
  Drawer,
  Form,
  Input,
  InputRef,
  Modal,
  Popconfirm,
  Popover,
  Radio,
  Select,
  Space,
  Table,
  Tabs,
  Tag,
  Tooltip,
} from 'antd';
import { ColumnsType } from 'antd/lib/table';
import {
  PlusOutlined,
  SearchOutlined,
  EyeOutlined,
  UnorderedListOutlined,
  EditOutlined,
  DeleteOutlined,
  UploadOutlined,
  ApartmentOutlined,
  ProfileOutlined,
  CloudUploadOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import { useModel, useAccess } from 'umi';
import { dataReqCaThi, dataResCaThi } from '@/models/quanlycathi';
import moment from 'moment';
import React, { useEffect, useRef, useState } from 'react';
import FormThemCaThi from '@/pages/Quanlicathi/components/formThemCaThi';
import FormThemCauTrucDe from '@/pages/Quanlicathi/components/formThemCauTrucDe';
import ReviewCaThi from '@/pages/Quanlicathi/components/reviewCaThi';
import ImportExcel from '@/pages/Quanlicathi/components/importExcel';
import socket, { ESocketType } from '../../../socket';
import { ColumnType, FilterValue } from 'antd/lib/table/interface';
import { DataType } from '@antv/l7';
import { PaginationProps } from 'antd/es/pagination';
import { toRegex, useCheckAccess } from '@/utils/utils';
import ViewCaThi from '@/pages/Quanlicathi/components/viewCaThi';
import TableBase from "@/components/Table";
type DataIndex = keyof DataType;
const Quanlicathi = () => {
  const {
    listCaThi,
    getCaThiModel,
    listMaMon,
    createDeThiModel,
    setListLopHoc,
    totalListCaThi,
    deleteCaThiModel,
    setIsLoading,
    isLoading,
    getMaMonModel,
    setPage,
    page,
    limit,
    setLimit,
    total,
    getDanhSachGiaoVienModel,
    setCondition,
    condition,
    setDataDeThi: setDataDeThiModel,
  } = useModel('quanlycathi');
  const { courses, getCoursesData, getDanhSachMonData } = useModel('danhsachhocphan');
  const { admin } = useAccess();
  const [form] = Form.useForm();
  const [showDrawerForm, setShowDrawerForm] = useState<boolean>(false);
  const [isThongTinCaThi, setIsThongTinCaThi] = useState<boolean>(false);
  const [showDrawerFormCauTucDe, setShowDrawerFormCauTucDe] = useState<boolean>(false);
  const [showModalDeThi, setShowModalDeThi] = useState<boolean>(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [visibleViewCaThi, setVisibleViewCaThi] = useState<boolean>(false);
  const [iShowResultImport, setIShowResultImport] = useState<boolean>(false);
  const [visibleImportExcel, setVisibleImportExcel] = useState<boolean>(false);
  const [isSelectChecked, setIsSelectChecked] = useState<boolean>(false);
  const [dataSelectRow, setDataSelectRow] = useState<dataResCaThi[]>([]);
  const [isViewCaThi, setIsViewCaThi] = useState<boolean>(false);
  const [dataViewCaThi, setDataViewCaThi] = useState<dataResCaThi>();
  const [isViewKhungDe, setIsViewKhungDe] = useState<boolean>(false);
  const [currentKyHoc, setCurrentKyHoc] = useState<string>();
  const [valueSortCaThi, setValueSoftCaThi] = useState<dataReqCaThi>({ maKyHoc: undefined });
  const [dataDeThi, setDataDeThi] = useState<Array<Record<string, any>>>([]);
  const searchInput = useRef<InputRef>(null);
  const [dataResultImport, setDataResultImport] = useState<any>();
  const [searchText, setSearchText] = useState('');
  const { initialState } = useModel('@@initialState');
  const { currentUser } = initialState;
  const canCreateCaThi = useCheckAccess('thi-online-ca-thi:create');
  const canDeleteCaThi = useCheckAccess('thi-online-ca-thi:delete');
  const { conditionNguoiDungCuThe, getUserMetaDataFilterModel, setConditionNguoiDungCuThe } =
    useModel('user');
  useEffect(() => {
    console.log('cooo', courses);
    if (courses?.length === 0 || !courses) {
      getCoursesData(currentUser.hinh_thuc_dao_tao_id);
      getDanhSachMonData();
      getMaMonModel();
    }
    getCoursesData(currentUser.hinh_thuc_dao_tao_id);
  }, [currentUser]);
  useEffect(() => {
    getUserMetaDataFilterModel(1, 10);
  }, [conditionNguoiDungCuThe]);
  useEffect(() => {
    // socket.connect();
    getDanhSachGiaoVienModel();
    // socket.on('connect', () => {
    //   console.log('socket connected!');
    // });
    // socket.on('error', (err) => {
    //   console.error('Socket error:', err);
    // });
    socket.on(ESocketType.TRANG_THAI_THI, (data) => {
      console.log('dataaaa====>', data);
    });

    return () => {
      socket.removeAllListeners();
    };
  }, []);
  // useEffect(() => {
  //   getCaThiModel(valueSortCaThi);
  // }, [condition]);
  const onSelectChange = (newSelectedRowKeys: React.Key[], selectedRows: dataResCaThi[]) => {
    setSelectedRowKeys(newSelectedRowKeys);
    if (selectedRows.length !== 0) {
      let checkSame = false;
      for (let i = 0; i < selectedRows.length; i++) {
        for (let j = selectedRows.length; j == 0; j--) {
          if (
            selectedRows[i].maMonHoc !== selectedRows[j].maMonHoc ||
            selectedRows[i].maKyHoc !== selectedRows[j].maKyHoc
          ) {
            checkSame = true;
          } else {
            checkSame = false;
          }
        }
      }
      if (!checkSame) {
        selectedRows.forEach((value) => {
          if (moment(new Date(value.ngayGioThi)).isBefore(moment())) {
            setIsSelectChecked(false);
          } else {
            if (moment().isAfter(moment(value.ngayGioThiKetThuc))) {
              setIsSelectChecked(false);
            } else {
              setIsSelectChecked(true);
            }
          }
        });
      } else {
        setIsSelectChecked(false);
      }
      setDataSelectRow(selectedRows);
    } else {
      setIsSelectChecked(false);
    }
  };
  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };
  const handleSeen = (record: dataResCaThi) => {
    setDataViewCaThi(record);
    setShowDrawerForm(true);
    setIsViewCaThi(true);
  };
  const handleSeenKhungDe = (record: dataResCaThi) => {
    console.log('recordddd', record);
    setDataViewCaThi(record);
    setShowDrawerFormCauTucDe(true);
    setIsViewKhungDe(true);
  };
  const handleSeenDeThi = (record: any) => {
    const ds = record?.noiDungDe?.map((val: any, index: number) => ({
      index: index + 1,
      ...val,
    }));
    setDataDeThi(ds);
    setShowModalDeThi(true);
  };
  const handleReviewCaThi = (record: any) => {
    setVisibleViewCaThi(true);
    setDataViewCaThi(record);
    socket.emit(ESocketType.XEM_PHONG_THI, {
      idCaThi: record._id,
      userId: initialState?.currentUser?.ma_dinh_danh,
      access_token: localStorage.getItem('token'),
    });
  };
  const handleDel = (id?: string) => {
    setIsLoading(true);
    if (id) {
      deleteCaThiModel([id]).then(() => {
        getCaThiModel(valueSortCaThi);
        setSelectedRowKeys([]);
      });
    } else {
      let arrId: string[] = [];
      let arr = [...dataSelectRow];
      arr.forEach((value) => {
        arrId.push(value.id);
      });
      deleteCaThiModel(arrId).then(() => {
        getCaThiModel(valueSortCaThi);
        setSelectedRowKeys([]);
      });
    }

    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };

  const handleReset = (clearFilters: () => void) => {
    clearFilters();
    setSearchText('');
  };
  const getColumnSearchProps = (dataIndex: DataIndex): ColumnType<DataType> => ({
    filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
      <div style={{ padding: 8 }}>
        <Input
          ref={searchInput}
          placeholder="Tìm kiếm"
          value={selectedKeys[0]} //  || selectedKeys[0]
          onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
          onPressEnter={() => confirm()}
          style={{
            width: 188,
            marginBottom: 8,
            display: 'block',
            outlineColor: 'red',
          }}
        />
        <Space>
          <Button
            type="primary"
            onClick={() => {
              confirm();
            }}
            icon={<SearchOutlined />}
            size="small"
            style={{ width: 90, marginRight: 8 }}
          >
            Tìm
          </Button>
          <Button
            onClick={() => {
              clearFilters && handleReset(clearFilters);
              confirm();
            }}
            size="small"
            style={{ width: 90 }}
          >
            Xóa
          </Button>
        </Space>
      </div>
    ),
    filterIcon: (filtered: boolean) => (
      <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />
    ),
    onFilter: (value, record) =>
      record[dataIndex]
        .toString()
        .toLowerCase()
        .includes((value as string).toLowerCase()),
    onFilterDropdownVisibleChange: (visible) => {
      if (visible) {
        setTimeout(() => searchInput.current?.select(), 100);
      }
    },
    render: (text) => text,
  });
  const onChange = (
    pagination: PaginationProps,
    filters: Record<string, FilterValue | null>,
    sorter: any,
  ) => {
    const { current, pageSize } = pagination;
    console.log('curemnt',current)
    console.log('change');
    Object.keys(filters).forEach((key) => {
      // if (!filters?.[key]?.length) {
      //   return;
      // }

      const value = filters?.[key]?.[0];
      setCondition({ [key]: toRegex(value) });
      // return 0;
    });
    setPage(current);
    setLimit(pageSize);
    setSelectedRowKeys([]);
  };
  const handleAddCaThi = () => {
    setShowDrawerForm(true);
    setIsViewCaThi(false);
  };
  const handleAddCauTrucDe = (recordVal?: any) => {
    if (recordVal) {
      let arr = [];
      arr.push(recordVal);
      setDataSelectRow(arr);
    }
    setDataViewCaThi(recordVal);
    setDataDeThiModel(recordVal);
    setIsViewKhungDe(false);
    setShowDrawerFormCauTucDe(true);
  };
  const renderLast = (record: any) => {
    return (
      <>
        <Button
          disabled={
            moment().isAfter(moment(new Date(record.ngayGioThi)))
            // moment(new Date(record.ngayGioThi), 'HH:mm DD/MM/YYYY').diff(
            //   moment(new Date(), 'HH:mm DD/MM/YYYY'),
            //   'hours',
            // ) <= 0
          }
          type="default"
          shape="circle"
          icon={<EditOutlined />}
          onClick={() => handleSeen(record)}
          title="Sửa ca thi"
        />
        <Divider type="vertical" />
        <Button
          icon={<UnorderedListOutlined />}
          type="primary"
          shape="circle"
          title="Đề thi"
          onClick={() => handleAddCauTrucDe(record)}
        />
        <Divider type="vertical" />
        <Button
          disabled={
            moment().isBefore(moment(new Date(record.ngayGioThi)))
            // moment(new Date(record.ngayGioThi), 'HH:mm DD/MM/YYYY').diff(
            //   moment(new Date(), 'HH:mm DD/MM/YYYY'),
            //   'hours',
            // ) > 0 && moment(new Date(record.ngayGioThiKetThuc)).diff(new Date()) > 0
          }
          type="default"
          shape="circle"
          icon={<EyeOutlined />}
          onClick={() => handleReviewCaThi(record)}
          title="Xem ca thi"
        />
        <Divider type="vertical" />
        <Popconfirm title="Bạn có chắc muốn xóa?" onConfirm={() => handleDel(record.id)}>
          <Button
            // disabled={!canEdit || !checkAllow('THAO_TAC_SUA_KHAO_SAT')}
            disabled={moment().isAfter(moment(new Date(record.ngayGioThi))) || !canDeleteCaThi}
            type="danger"
            shape="circle"
            icon={<DeleteOutlined />}
            title="Xóa ca thi"
          />
        </Popconfirm>
      </>
    );
  };
  const onCell = (record: any) => ({
    onClick: () => {
      setDataViewCaThi(record);
      setIsThongTinCaThi(true);
    },
    style: { cursor: 'pointer' },
  });
  const columns = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: '80px',
      onCell,
      render: (text) => <span>{text}</span>,
    },
    {
      title: 'Tên ca thi',
      dataIndex: 'tenDe',
      align: 'center',
      width: '120px',
      onCell,
    },
    {
      title: 'Phòng thi',
      align: 'center',
      dataIndex: 'phongThi',
      width: '120px',
      onCell,
      render: (data) => data,
    },
    {
      title: 'Mã kì học',
      align: 'center',
      dataIndex: 'maKyHoc',
      width: '120px',
      onCell,
      ...getColumnSearchProps('maKyHoc'),
    },
    {
      title: 'Mã môn học',
      align: 'center',
      dataIndex: 'maMonHoc',
      width: '120px',
      onCell,
      ...getColumnSearchProps('maMonHoc'),
    },
    {
      title: 'Tên môn học',
      align: 'center',
      dataIndex: 'tenHocPhan',
      width: '180px',
      onCell,
    },
    {
      title: 'Thời gian bắt đầu',
      align: 'center',
      dataIndex: 'ngayGioThi',
      width: '180px',
      onCell,
      render: (date) => <span>{moment(date).format('HH:mm DD/MM/YYYY')}</span>,
    },
    {
      title: 'Thời gian kết thúc',
      align: 'center',
      dataIndex: 'ngayGioThiKetThuc',
      width: '180px',
      onCell,
      render: (date) => <span>{moment(date).format('HH:mm DD/MM/YYYY')}</span>,
    },
    {
      title: 'Trạng thái',
      align: 'center',
      dataIndex: 'ngayGioThi',
      width: '120px',
      onCell,
      render: (date, record) => {
        if (moment(new Date(date)).diff(new Date()) > 0) {
          return <Tag color="#2db7f5">Chưa diễn ra</Tag>;
        } else {
          if (moment(new Date(record.ngayGioThiKetThuc)).diff(new Date()) > 0) {
            return <Tag color="#87d068">Đang diễn ra</Tag>;
          } else {
            return <Tag color="default">Đã kết thúc</Tag>;
          }
        }
      },
    },
    {
      title: 'Thao tác',
      align: 'center',
      fixed: 'right',
      width: '220px',
      render: renderLast,
    },
  ];
  const columnsDeThi = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: '70px',
    },
    {
      title: 'Câu hỏi',
      dataIndex: 'noiDung',
      align: 'center',
      ellipsis: true,
      //  width: '150px',
      render: (val: any, record: any) => {
        if (record?.tepDinhKem?.length > 0) {
          return (
            <div>
              <div dangerouslySetInnerHTML={{ __html: val.cauHoi }} />
              <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                {record?.tepDinhKem?.map((x: string) => (
                  <img
                    key={x}
                    src={x}
                    alt=""
                    style={{ width: '250px', marginBottom: '8px', padding: '10px' }}
                  />
                ))}
              </div>
            </div>
          );
        }

        return <div dangerouslySetInnerHTML={{ __html: val.cauHoi }} />;
      },
    },
    {
      title: 'Đáp án',
      ellipsis: true,
      dataIndex: 'noiDung',
      align: 'left',
      // width: '150px',
      render: (val: any, record: any) => {
        // @ts-ignore
        return val.cauTraLoi?.map((item: any, ind: any) => {
          if (record?.noiDung?.loai === 0 || record?.noiDung?.loai === 10) {
            return (
              <p>
                <Radio checked={item?.isCorrect}>{item?.luaChon}</Radio>
              </p>
            );
          }
          if (record?.noiDung?.loai === 1) {
            return (
              <p>
                <Checkbox checked={item?.isCorrect}>{item?.luaChon}</Checkbox>
              </p>
            );
          }
          if (
            record?.noiDung?.loai === 4 ||
            record?.noiDung?.loai === 5 ||
            record?.noiDung?.loai === 9
          ) {
            return (
              <p>
                $[{ind}]: {item?.luaChon}
              </p>
            );
          }
        });
      },
    },
  ];
  useEffect(() => {
    const obj: dataReqCaThi = {
      maKyHoc: undefined,
      page: page,
      limit: limit,
    };
    getCaThiModel(obj).then();
  }, [page, limit]);
  const onClose = () => {
    setShowDrawerForm(false);
    setListLopHoc([]);
  };
  const onCreateCaThi = (maKy: string, maMon: string) => {
    form.setFieldsValue({ maKyHoc: maKy, maMonHoc: maMon });
    onClose();
  };
  const onCloseCauTrucDe = () => {
    console.log('daaaaaa', dataSelectRow);
    setShowDrawerFormCauTucDe(false);
  };
  const onCloseDeThi = () => {
    setShowModalDeThi(false);
  };
  const onCloseViewCaThi = () => {
    setVisibleViewCaThi(false);
  };
  const onCloseImportExcel = () => {
    setVisibleImportExcel(false);
  };
  const handleSubmit = async (e: any) => {
    setIsLoading(true);
    let obj: dataReqCaThi = {
      maKyHoc: e.maKyHoc,
      maMonHoc: e.maMonHoc,
    };
    getCaThiModel(obj).then();
  };
  const handleSinhDe = () => {
    if (dataSelectRow) {
      const arr = [...dataSelectRow];
      let arrObj: string[] = [];
      arr.forEach((value) => {
        arrObj.push(value.id);
      });
      createDeThiModel(arrObj).then(() => {
        // setShowDrawerFormCauTucDe(false);
        getCaThiModel(valueSortCaThi);
        setSelectedRowKeys([]);
      });
    }
  };
  const handleChangeKyHoc = (value: string) => {
    setCurrentKyHoc(value);
  };
  const handleChangeValue = (value: any, values: any) => {
    setIsLoading(true);
    let obj: dataReqCaThi = {
      maKyHoc: values.maKyHoc,
      maMonHoc: values.maMonHoc,
    };
    setValueSoftCaThi(obj);
    getCaThiModel(obj)
      .then(() => {
        setIsLoading(false);
      })
      .catch((e) => {
        setIsLoading(false);
      });
  };
  const handleImportExcel = () => {
    setVisibleImportExcel(true);
  };
  const handleResultImport = (data: any) => {
    console.log('dataaaaaa', data);

    setDataResultImport(data);
    setIShowResultImport(true);
    setVisibleImportExcel(false);
  };
  const columns3 = [
    {
      title: 'STT',
      dataIndex: 'index',
      key: 'name',
      align: 'center',
    },
    {
      title: 'Ca thi',
      dataIndex: ['caThi', 'tenDe'],
      align: 'center',
    },
    {
      title: 'Lỗi',
      dataIndex: 'loi',
      align: 'center',
    },
  ];

  return (
    <Card title={'Quản lý ca thi'}>
      <div style={{ display: 'flex', margin: '0 0px 8px 0px', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex' }}>
          <div>
            <Button
              size={'small'}
              type={'primary'}
              icon={<PlusOutlined />}
              onClick={() => handleAddCaThi()}
              style={{ marginRight: '20px' }}
              disabled={!canCreateCaThi}
            >
              Thêm ca thi
            </Button>
            <Button
              size={'small'}
              style={{ marginRight: '20px' }}
              icon={<CloudUploadOutlined />}
              onClick={handleImportExcel}
            >
              Import ca thi
            </Button>
            <Button
              size={'small'}
              style={{ marginRight: '20px' }}
              icon={<ReloadOutlined />}
              onClick={() => {
                getCaThiModel(valueSortCaThi);
              }}
            >
              Làm mới
            </Button>
            {dataSelectRow.length > 1 && (
              <Button
                size={'small'}
                disabled={!isSelectChecked}
                type={'default'}
                icon={<ApartmentOutlined />}
                onClick={() => handleAddCauTrucDe()}
                style={{ marginRight: '20px' }}
              >
                Tạo cấu trúc đề
              </Button>
            )}

            {dataSelectRow.length > 1 && (
              <Popconfirm title="Bạn có chắc muốn sinh đề thi?" onConfirm={() => handleSinhDe()}>
                <Button
                  size={'small'}
                  disabled={!isSelectChecked}
                  type={'default'}
                  icon={<ProfileOutlined />}
                  style={{ marginRight: '20px' }}
                  // onClick={() => handleAddCauTrucDe()}
                >
                  Sinh đề
                </Button>
              </Popconfirm>
            )}
            {dataSelectRow.length > 1 && (
              <Popconfirm
                title="Bạn có chắc muốn xóa những ca thi bạn đã chọn?"
                onConfirm={() => handleDel()}
              >
                <Button
                  size={'small'}
                  disabled={!isSelectChecked || !canDeleteCaThi}
                  type={'default'}
                  icon={<DeleteOutlined />}
                  style={{ marginRight: '20px' }}
                >
                  Xóa ca thi
                </Button>
              </Popconfirm>
            )}
          </div>
        </div>
        <div>
          <h4 style={{ display: 'inline-block', margin: '0 0px 8px 50px', float: 'right' }}>
            Tổng số:
            <Input
              size={'small'}
              style={{ width: '90px', fontWeight: 600, fontSize: 14, marginLeft: 10 }}
              value={totalListCaThi}
              readOnly
            />
          </h4>
        </div>
      </div>
      <Table
        size={'small'}
        loading={isLoading}
        rowSelection={rowSelection}
        columns={columns}
        dataSource={listCaThi?.map((item: any, index: any) => {
          return { ...item, index: index + 1 + ((page - 1) * limit), key: index };
        })}
        scroll={{ x: 1300 }}
        onChange={onChange}
        pagination={{
          current: page,
          pageSize: limit,
          total: total,
          position: ['bottomRight'],
          showSizeChanger: true,
          pageSizeOptions: ['10', '25', '50', '100'],
          // showTotal: (tongSo: number) => {
          //   return <div>Tổng số: {tongSo}</div>;
          // },
        }}
      />
      <Drawer
        width={'70%'}
        onClose={onClose}
        visible={showDrawerForm}
        closable={false}
        destroyOnClose
        bodyStyle={{ padding: 0 }}
      >
        <FormThemCaThi
          kyHoc={currentKyHoc}
          handleCloseDrawer={(maKy, maMon) => onCreateCaThi(maKy, maMon)}
          isEdit={isViewCaThi}
          dataViewCaThi={dataViewCaThi}
        />
      </Drawer>
      <Modal
        width={1000}
        // onClose={onCloseCauTrucDe}
        okText={null}
        visible={showDrawerFormCauTucDe}
        closable={true}
        onCancel={onCloseCauTrucDe}
        footer={null}
        destroyOnClose
        bodyStyle={{ padding: 0 }}
      >
        <FormThemCauTrucDe
          onCloseCauTrucDe={onCloseCauTrucDe}
          dataSelectCaThi={dataSelectRow}
          isView={isViewKhungDe}
          dataViewCaThi={dataViewCaThi}
          handleSinhDeThi={handleSinhDe}
        />
      </Modal>
      <Modal
        width={'70%'}
        // onClose={onCloseCauTrucDe}
        okText={null}
        visible={showModalDeThi}
        closable={true}
        onCancel={onCloseDeThi}
        footer={null}
        destroyOnClose
        bodyStyle={{ padding: 0 }}
      >
        <Card title={'Đề thi'}>
          <div>
            <h4 style={{ display: 'inline-block', margin: '0 0px 8px 50px', float: 'right' }}>
              Tổng số:
              <Input
                style={{ width: '90px', fontWeight: 600, fontSize: 14, marginLeft: 10 }}
                value={dataDeThi.length}
                readOnly
              />
            </h4>
          </div>
          <Table
            loading={isLoading}
            columns={columnsDeThi}
            dataSource={dataDeThi}
            pagination={{
              position: ['bottomRight'],
              showSizeChanger: true,
              pageSizeOptions: ['10', '25', '50', '100'],
              // showTotal: (tongSo: number) => {
              //   return <div>Tổng số: {tongSo}</div>;
              // },
            }}
          />
        </Card>
      </Modal>
      <Modal
        width={'70%'}
        // onClose={onCloseCauTrucDe}
        okText={null}
        visible={visibleViewCaThi}
        closable={true}
        onCancel={onCloseViewCaThi}
        footer={null}
        destroyOnClose
        bodyStyle={{ padding: '20px' }}
      >
        <ReviewCaThi dataViewCaThi={dataViewCaThi as dataResCaThi} type={'manager'} />
      </Modal>
      <Modal
        title="Thông tin ca thi"
        open={isThongTinCaThi}
        onCancel={() => setIsThongTinCaThi(false)}
        width={'70%'}
        footer={
          <>
            <Button onClick={() => setIsThongTinCaThi(false)}>Đóng</Button>
          </>
        }
      >
        <ViewCaThi dataViewCaThi={dataViewCaThi} />
      </Modal>
      <Drawer
        width={500}
        onClose={onCloseImportExcel}
        visible={visibleImportExcel}
        closable={true}
        bodyStyle={{ padding: 0 }}
        destroyOnClose
      >
        <ImportExcel
          type={'caThi'}
          handleGetData={() => {
            getCaThiModel(valueSortCaThi);
            setVisibleImportExcel(false);
          }}
          handleCheck={handleResultImport}
        />
      </Drawer>
      <Modal
        width={'60%'}
        title="Kết quả import"
        open={iShowResultImport}
        onOk={() => setIShowResultImport(false)}
        onCancel={() => setIShowResultImport(false)}
        footer={
          <Button
            type={'primary'}
            onClick={() => {
              setIShowResultImport(false);
            }}
          >
            Đóng
          </Button>
        }
      >
        <Tabs defaultActiveKey={'1'}>
          <Tabs.TabPane tab={`Kết quả (${dataResultImport?.listCa?.length})`} key="1">
            <Table
              dataSource={
                dataResultImport?.listCa?.map((val: any, i: number) => {
                  return { ...val, index: i + 1 };
                }) ?? []
              }
              columns={columns3}
            />
          </Tabs.TabPane>
          <Tabs.TabPane
            tab={`Kết quả không hợp lệ (${dataResultImport?.listCaKhongHopLe?.length})`}
            key="2"
          >
            <Table
              dataSource={
                dataResultImport?.listCaKhongHopLe?.map((val: any, i: number) => {
                  return { ...val, index: i + 1 };
                }) ?? []
              }
              columns={columns3}
            />
          </Tabs.TabPane>
        </Tabs>
        {/*{dataResultImport?.listCaKhongHopLe && dataResultImport?.listCaKhongHopLe.length > 0 && (*/}
        {/*  <Card title={'Kết quả không hợp lệ'} bordered={false}>*/}
        {/*    <Table*/}
        {/*      dataSource={*/}
        {/*        dataResultImport?.listCaKhongHopLe?.map((val: any, i: number) => {*/}
        {/*          return { ...val, index: i + 1 };*/}
        {/*        }) ?? []*/}
        {/*      }*/}
        {/*      columns={columns3}*/}
        {/*    />*/}
        {/*  </Card>*/}
        {/*)}*/}
        {/*{dataResultImport?.arrayCau && dataResultImport?.arrayCau?.length > 0 && (*/}
        {/*  <Card title={'Kết quả import'}>*/}
        {/*    <Table*/}
        {/*      dataSource={*/}
        {/*        dataResultImport?.arrayCau?.map((val: any, i: number) => {*/}
        {/*          return { ...val, index: i + 1 };*/}
        {/*        }) ?? []*/}
        {/*      }*/}
        {/*      columns={columns2}*/}
        {/*    />*/}
        {/*    ;*/}
        {/*  </Card>*/}
        {/*)}*/}
      </Modal>
    </Card>
  );
};
export default Quanlicathi;
