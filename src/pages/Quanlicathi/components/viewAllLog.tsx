import type { DataLogs } from '@/models/quanlycathi';
import { useModel } from '@@/plugin-model/useModel';
import { EyeOutlined, LoadingOutlined, ReloadOutlined, SearchOutlined } from '@ant-design/icons';
import type { InputRef } from 'antd';
import { Button, Card, Image, Input, Modal, Space, Spin, Table, Tabs } from 'antd';
import type { FilterConfirmProps } from 'antd/es/table/interface';
import type { ColumnsType } from 'antd/lib/table';
import type { ColumnType } from 'antd/lib/table/interface';
import moment from 'moment';
import { useEffect, useRef, useState } from 'react';
import Highlighter from 'react-highlight-words';
import { getLogsByMaDinhDanh } from '@/services/CaThi/cathi';
interface Iprops {
  idCaThi: string;
}
const ViewAllLog = (props: Iprops) => {
  const { dataAllLogs, getAllLogsModel, setDataAllLogs } = useModel('quanlycathi');
  const [loading, setLoading] = useState<boolean>(false);
  const [visibleLog, setVisibleLog] = useState<boolean>(false);
  useEffect(() => {
    setDataAllLogs([]);
    if (props.idCaThi) {
      getAllLogsModel(props.idCaThi);
    }
  }, [props.idCaThi]);
  const handleReload = () => {
    setLoading(true);
    if (props.idCaThi) {
      getAllLogsModel(props.idCaThi).then(() => {
        setLoading(false);
      });
    }
  };
  type DataIndex = keyof DataLogs;
  const searchInput = useRef<InputRef>(null);
  const [searchText, setSearchText] = useState('');
  const [searchedColumn, setSearchedColumn] = useState('');
  const [dataLog, setDataLog] = useState<string[]>([]);
  const [dataLogImage, setDataLogImage] = useState<string[]>([]);
  const handleSearch = (
    selectedKeys: string[],
    confirm: (param?: FilterConfirmProps) => void,
    dataIndex: DataIndex,
  ) => {
    confirm();
    setSearchText(selectedKeys[0]);
    setSearchedColumn(dataIndex);
  };
  const getColumnSearchProps = (dataIndex: DataIndex): ColumnType<DataLogs> => ({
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
              if (clearFilters) clearFilters();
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
  const handleViewLogs = async (recordVal: any) => {
    console.log('rasdfasdf', recordVal);
    const res = await getLogsByMaDinhDanh(props.idCaThi, recordVal?.info?.maDinhDanh);
    if (res) {
      setDataLog(res?.data?.data?.log);
      setDataLogImage(res?.data?.data?.listLogAnh);
      setVisibleLog(true);
    }
  };
  const columns: ColumnsType<DataLogs> = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      render: (text) => <span>{text}</span>,
    },
    {
      title: 'Mã sinh viên',
      align: 'center',
      dataIndex: 'info',
      render: (info) => <span>{info.maDinhDanh}</span>,
    },
    {
      title: 'Tên sinh viên',
      align: 'center',
      dataIndex: 'info',
      render: (info) => <span>{info.hoTen}</span>,
    },
    {
      title: 'Logs',
      align: 'center',
      dataIndex: 'log',
      ...getColumnSearchProps('log'),
    },
    // {
    //   title: 'Trạng thái',
    //   dataIndex: 'trangThai',
    // },
    {
      title: 'Thời gian ',
      align: 'center',
      dataIndex: 'thoiGian',
      render: (date) => <span>{moment(date).format('hh:mm DD/MM/YYYY')}</span>,
    },
    {
      title: 'Thao tác ',
      align: 'center',
      render: (date, recordVal) => {
        return (
          <Button
            shape="circle"
            icon={<EyeOutlined />}
            type={'primary'}
            onClick={() => handleViewLogs(recordVal)}
          ></Button>
        );
      },
    },
  ];
  return (
    <Card bordered={false}>
      <div style={{ marginBottom: '8px' }}>
        <Button  size={'small'} type={'primary'} onClick={() => handleReload()} icon={<ReloadOutlined />}>
          {loading ? (
            <Spin indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />} />
          ) : (
            'Làm mới'
          )}
        </Button>
      </div>
      <div style={{ maxHeight: '500px', overflowY: 'scroll' }}>
        <Table
          size={'small'}
          loading={loading}
          columns={columns}
          scroll={{ y: 500 }}
          dataSource={dataAllLogs?.map((item, index) => {
            return { ...item, index: index + 1, key: index + 1 };
          })}
          pagination={false}
        />
        {/*{dataAllLogs &&*/}
        {/*  dataAllLogs.map((value, i) => {*/}
        {/*    return (*/}
        {/*      <div>*/}
        {/*        {i + 1} . {value.info.hoTen} - {value.info.maDinhDanh} ({value.log} -{' '}*/}
        {/*        {moment(value.thoiGian).format('HH:mm DD/MM/YYYY')})*/}
        {/*      </div>*/}
        {/*    );*/}
        {/*  })}*/}
      </div>
      <Modal
        width={1000}
        // onClose={onCloseCauTrucDe}
        okText={null}
        visible={visibleLog}
        closable={true}
        onCancel={() => setVisibleLog(false)}
        footer={null}
        destroyOnClose
        bodyStyle={{ padding: 0 }}
      >
        <Card>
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
                <div style={{display:'flex'}}>
                  {dataLogImage && dataLogImage.length > 0 ? (
                    dataLogImage.map((value, i) => {
                      return (
                        <div style={{marginRight:'8px'}}>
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
      </Modal>
    </Card>
  );
};
export default ViewAllLog;
