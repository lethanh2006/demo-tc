import type { DataStatusCaThi } from '@/models/quanlycathi';
import { useModel } from '@@/plugin-model/useModel';
import {
  BookOutlined,
  EyeOutlined,
  LogoutOutlined,
  ReloadOutlined,
  SearchOutlined,
  StarOutlined,
} from '@ant-design/icons';
import type { InputRef } from 'antd';
import {
  Button,
  Card,
  Divider,
  Input,
  Modal,
  Select,
  Space,
  Table,
  Tabs,
  Tag,
  Image,
  Popconfirm,
  message,
} from 'antd';
import type { FilterConfirmProps } from 'antd/es/table/interface';
import type { ColumnType } from 'antd/lib/table/interface';
import type { ReactNode } from 'react';
import { useRef, useState } from 'react';
import Highlighter from 'react-highlight-words';
import ViewDeThi from '@/pages/Quanlicathi/components/viewDeThi';
import { dinhChiThi, getDeThi } from '@/services/CaThi/cathi';
import socket, { ESocketType } from '../../../../socket';
import moment from 'moment';

interface IProps {
  idCaThi: any;
  dataSinhVien: DataStatusCaThi[];
  onReload: () => void;
  loading: boolean;
  handleSortStatus?: (value: 'ALL' | 'chuaVaoThi' | 'daVaoThi' | 'daNopBai') => void;
  type?: 'manager' | 'member';
}

const ListSinhVien = (props: IProps) => {
  const { getDiemModel, dataDiemThi, exportDiemThi, isLoading, setIsLoading ,getListStatusCaThi} =
    useModel('quanlycathi');
  const [visibleLog, setVisibleLog] = useState<boolean>();
  const [isShowDinhChi, setIsShowDinhChi] = useState<boolean>();
  const [visibleDiem, setVisibleDiem] = useState<boolean>();
  const [dataLog, setDataLog] = useState<string[]>([]);
  const [dataLogImage, setDataLogImage] = useState<string[]>([]);
  const [dataSelect, setDataSelect] = useState<DataStatusCaThi>();
  const [dataSinhVien, setDataSinhVien] = useState<any>();
  const handleSeenLog = (record: any) => {
    setDataSelect(record);
    setDataLog(record.logAction);
    setDataLogImage(record.listAnh);
    setVisibleLog(true);
  };
  const handleDinhChi = async (maDinhDanh: string, type: string) => {
    console.log('props', props)
    try {
      const res = await dinhChiThi({ maDinhDanh: maDinhDanh, idCaThi: props.idCaThi, loai: type });
      if (res) {
        console.log('res', res);
        if (type === 'Hủy bài thi') {
          message.success('Hủy bài thi thành công');
        } else {
          message.success('Dừng bài thi thành công');
        }
        setIsShowDinhChi(false);
        props.onReload();
      }
    } catch (e) {
      console.log(e);
    }
  };
  const handleCancelThi = async (record: any) => {
    console.log('record', record);
    setDataSinhVien(record);
    setIsShowDinhChi(true);
    // Modal.confirm({
    //   title: 'Xác nhận khóa thông tin để gửi phê duyệt?',
    //   content: 'Lưu ý: Trong quá trình đợi phê duyệt, anh/chị không thể thực hiện chỉnh sửa.',
    //   okText:'Hủy bài thi',
    //   cancelText:'Dừng thi',
    //   closable:true,
    //   onOk: () => handleDinhChi(record?.maDinhDanh,'Hủy bài thi'),
    //   onCancel:()=>handleDinhChi(record?.maDinhDanh,'Dừng thi')
    // });
  };

  type DataIndex = keyof DataStatusCaThi;
  const searchInput = useRef<InputRef>(null);
  const [searchText, setSearchText] = useState('');
  const [searchedColumn, setSearchedColumn] = useState('');
  const handleSearch = (
    selectedKeys: string[],
    confirm: (param?: FilterConfirmProps) => void,
    dataIndex: DataIndex,
  ) => {
    confirm();
    setSearchText(selectedKeys[0]);
    setSearchedColumn(dataIndex);
  };
  const getColumnSearchProps = (dataIndex: DataIndex): ColumnType<DataStatusCaThi> => ({
    filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
      <div style={{ padding: 8 }}>
        <Input
          ref={searchInput}
          placeholder="Tìm kiếm"
          value={selectedKeys[0]} //  || selectedKeys[0]
          onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
          onPressEnter={() => handleSearch(selectedKeys as string[], confirm, dataIndex)}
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
              handleSearch(selectedKeys as string[], confirm, dataIndex);
            }}
            icon={<SearchOutlined />}
            size="small"
            style={{ width: 90, marginRight: 8 }}
          >
            Tìm
          </Button>
          <Button
            onClick={() => {
              clearFilters();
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
    // render: (text) => text,
    render: (text) =>
      searchedColumn === dataIndex ? (
        <Highlighter
          highlightStyle={{ backgroundColor: '#ffc069', padding: 0 }}
          searchWords={[searchText]}
          autoEscape
          textToHighlight={text ? text.toString() : ''}
        />
      ) : (
        text
      ),
  });
  const handleSeenPoint = (record: any) => {
    setVisibleDiem(true);
    const data: { cond: { nganHangDeId: string; ma_dinh_danh: string } } = {
      cond: {
        nganHangDeId: props.idCaThi,
        ma_dinh_danh: record.maDinhDanh,
      },
    };
    getDiemModel(data);
  };
  const renderLast = (record: any) => {
    return (
      <>
        <Button
          // disabled={!canEdit || !checkAllow('THAO_TAC_SUA_KHAO_SAT')}
          type="primary"
          shape="circle"
          icon={<EyeOutlined />}
          onClick={() => handleSeenLog(record)}
          title="Xem log"
        />
        <Divider type="vertical" />
        {/*<Popconfirm*/}
        {/*  title="Bạn có chắc đình chỉ thi sinh viên này?"*/}
        {/*  onConfirm={() => handleCancelThi(record)}*/}
        {/*  // onCancel={cancel}*/}
        {/*  okText="Xác nhận"*/}
        {/*  disabled={record.dinhChi || !record?.vaoThi}*/}
        {/*  cancelText="Hủy"*/}
        {/*>*/}
        {/*  <Button*/}
        {/*    disabled={record.dinhChi || !record?.vaoThi}*/}
        {/*    type="default"*/}
        {/*    shape="circle"*/}
        {/*    icon={<LogoutOutlined />}*/}
        {/*    // onClick={() => handleCancelThi(record)}*/}
        {/*    title="Đình chỉ thi"*/}
        {/*  />*/}
        {/*</Popconfirm>*/}

        {/*{props.type === 'manager' && (*/}
        {/*  <>*/}
        {/*    <Divider type="vertical" />*/}
        {/*    <Button*/}
        {/*      // disabled={!canEdit || !checkAllow('THAO_TAC_SUA_KHAO_SAT')}*/}
        {/*      type="default"*/}
        {/*      shape="circle"*/}
        {/*      icon={<StarOutlined />}*/}
        {/*      onClick={() => handleSeenPoint(record)}*/}
        {/*      title="Xem điểm"*/}
        {/*    />*/}
        {/*  </>*/}
        {/*)}*/}
      </>
    );
  };
  const columnsSinhVien = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: '70px',
    },
    {
      title: 'Mã sinh viên',
      dataIndex: 'maDinhDanh',
      align: 'center',
      ...getColumnSearchProps('maDinhDanh'),
    },
    {
      title: 'Tên sinh viên',
      dataIndex: 'sinhVien',
      align: 'center',
      ...getColumnSearchProps('sinhVien'),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'vaoThi',
      align: 'center',
      render: (val: any, record: { daNopBai: any }) => {
        if (val) {
          if (record?.dinhChi) {
            return <Tag color="success">{record?.loaiDinhChi}</Tag>;
          } else {
            if (record.daNopBai) {
              return <Tag color="success">Đã nộp bài</Tag>;
            } else {
              return <Tag color="processing">Đã vào thi</Tag>;
            }
          }
        } else {
          return <Tag color="default">Chưa vào thi</Tag>;
        }
      },
    },
    {
      title: 'Thao tác',
      align: 'center',
      render: renderLast,
    },
  ];
  const columnsDiem = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: '70px',
    },
    {
      title: 'Mã sinh viên',
      dataIndex: 'ma_dinh_danh',
      align: 'center',
    },
    {
      title: 'Tên sinh viên',
      dataIndex: 'hoTen',
      align: 'center',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      align: 'center',
      render: (val: any) => <Tag color={'green'}>{val}</Tag>,
    },
    {
      title: 'Số câu đúng',
      align: 'center',
      render: (val: any) => (
        <p>
          {val.soCauDung} / {val.tongSoCau}
        </p>
      ),
    },
  ];
  const handleReload = () => {
    props.onReload();
  };
  const onCloseLogView = () => {
    setVisibleLog(false);
  };
  const onCloseDiem = () => {
    setVisibleDiem(false);
  };
  const handleChange = async (value: 'ALL' | 'chuaVaoThi' | 'daVaoThi' | 'daNopBai') => {
    console.log(`selected ${value}`);
    getListStatusCaThi(props.idCaThi);
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    props.handleSortStatus && props.handleSortStatus(value);
  };
  const renderTitle: ReactNode = (
    <span>
      Logs của thí sinh <b>{dataSelect?.sinhVien}</b>
    </span>
  );
  const handleExport = () => {
    exportDiemThi(props.idCaThi);
  };
  return (
    <Card bordered={false}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex' }}>
          <Button  size={'small'} type={'primary'} onClick={() => handleReload()} icon={<ReloadOutlined />}>
            Làm mới
          </Button>
          <div style={{ marginLeft: '20px' }}>
            <span>Trạng thái sinh viên: </span>
            <Select
              size={'small'}
              allowClear={true}
              // defaultValue={'ALL'}
              placeholder={"Tất cả"}
              style={{ width: 180 }}
              onChange={handleChange}
            >
              {/*<Select.Option value="ALL">Tất cả</Select.Option>*/}
              <Select.Option value="chuaVaoThi">Chưa vào thi</Select.Option>
              <Select.Option value="daVaoThi">Đã vào thi</Select.Option>
              <Select.Option value="daNopBai">Đã nộp bài</Select.Option>
            </Select>
          </div>
          {/*<div style={{ marginLeft: '20px' }}>*/}
          {/*  <Button loading={isLoading} type={'default'} onClick={() => handleExport()}>*/}
          {/*    Xuất kết quả thi*/}
          {/*  </Button>*/}
          {/*</div>*/}
        </div>
        <div>
          <h4 style={{ display: 'inline-block', margin: '0 0px 8px 50px', float: 'right' }}>
            Tổng số:
            <Input
              size={'small'}
              style={{ width: '90px', fontWeight: 600, fontSize: 14, marginLeft: 10 }}
              value={props.dataSinhVien.length}
              readOnly
            />
          </h4>
        </div>
      </div>

      <Table
        size={'small'}
        loading={props.loading}
        columns={columnsSinhVien}
        dataSource={props.dataSinhVien?.map((value, i) => {
          return { ...value, index: i + 1 };
        })}
        pagination={{
          position: ['bottomRight'],
          showSizeChanger: true,
          pageSizeOptions: ['10', '25', '50', '100'],
          // showTotal: (tongSo: number) => {
          //   return <div>Tổng số: {tongSo}</div>;
          // },
        }}
      />
      <Modal
        width={1000}
        // onClose={onCloseCauTrucDe}
        okText={null}
        visible={visibleLog}
        closable={true}
        onCancel={onCloseLogView}
        footer={null}
        destroyOnClose
        bodyStyle={{ padding: 0 }}
      >
        {dataSelect && (
          <Card title={renderTitle}>
            <Tabs>
              <Tabs.TabPane tab="Logs" key="item-1">
                <div style={{ maxHeight: '500px', overflowY: 'scroll' }}>
                  {dataLog && dataLog.length > 0 ? (
                    dataLog.map((value, i) => {
                      return (
                        <p>
                          {i + 1} - {value}
                        </p>
                      );
                    })
                  ) : (
                    <p>Hiện tại chưa có logs</p>
                  )}
                </div>
              </Tabs.TabPane>
              <Tabs.TabPane tab="Ảnh chụp" key="item-2">
                <div style={{ maxHeight: '500px', overflowY: 'scroll' }}>
                  <div style={{ display: 'flex' }}>
                    {dataLogImage && dataLogImage.length > 0 ? (
                      dataLogImage.map((value, i) => {
                        return (
                          <div style={{ marginRight: '8px' }}>
                            <Image width={200} src={value} style={{ marginRight: '8px' }} />
                          </div>
                        );
                      })
                    ) : (
                      <p>Hiện tại chưa có ảnh</p>
                    )}
                  </div>
                </div>
              </Tabs.TabPane>
            </Tabs>
          </Card>
        )}
      </Modal>
      <Modal
        width={1000}
        // onClose={onCloseCauTrucDe}
        okText={null}
        visible={visibleDiem}
        closable={true}
        onCancel={onCloseDiem}
        footer={null}
        destroyOnClose
        bodyStyle={{ padding: 0 }}
      >
        {/*<Card title={'Thống kê điểm'}>*/}
        {/*  <div style={{ maxHeight: '500px', overflowY: 'scroll' }}>*/}
        {/*    {dataDiemThi && dataDiemThi.length > 0 ? (*/}
        {/*      <Table*/}
        {/*        loading={props.loading}*/}
        {/*        columns={columnsDiem}*/}
        {/*        dataSource={dataDiemThi?.map((val, i) => {*/}
        {/*          return { ...val, index: i + 1 };*/}
        {/*        })}*/}
        {/*        pagination={{*/}
        {/*          position: ['bottomRight'],*/}
        {/*          showSizeChanger: true,*/}
        {/*          pageSizeOptions: ['10', '25', '50', '100'],*/}
        {/*          // showTotal: (tongSo: number) => {*/}
        {/*          //   return <div>Tổng số: {tongSo}</div>;*/}
        {/*          // },*/}
        {/*        }}*/}
        {/*      />*/}
        {/*    ) : (*/}
        {/*      <p>Hiện tại chưa có điểm</p>*/}
        {/*    )}*/}
        {/*  </div>*/}
        {/*</Card>*/}
        {/*<ViewDeThi record={dataDeThi}/>*/}
      </Modal>
      <Modal
        title="Cảnh báo"
        open={isShowDinhChi}
        onCancel={() => setIsShowDinhChi(false)}
        footer={
          <>
            <Button onClick={() => handleDinhChi(dataSinhVien?.maDinhDanh, 'Hủy bài thi')}>
              Hủy bài thi
            </Button>
            <Button
              onClick={() => handleDinhChi(dataSinhVien?.maDinhDanh, 'Dừng bài thi')}
              type="primary"
            >
              Dừng bài thi
            </Button>
            <Button onClick={() => setIsShowDinhChi(false)}>Đóng</Button>
          </>
        }
      >
        Vui lòng chọn cách thức hủy bài thi!
      </Modal>
    </Card>
  );
};
export default ListSinhVien;
