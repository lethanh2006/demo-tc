import { Button, Card, Input, InputRef, Modal, Space, Table, Tabs } from 'antd';
import React, { useEffect, useRef, useState } from 'react';
import { useModel } from '@@/plugin-model/useModel';
import { history } from 'umi';
import { Term } from '@/models/danhsachhocphan';
import { EyeOutlined, SearchOutlined } from '@ant-design/icons';
import { DataType } from '@antv/l7';
import { ColumnType, FilterConfirmProps, FilterValue } from 'antd/lib/table/interface';
import Khoikienthuc from '@/pages/thionline/components/khoikienthuc';
import Nganhangcauhoi from '@/pages/thionline/components/nganhangcauhoi';
import OverView from '@/pages/thionline/components/overView';
import TableBase from '@/components/Table';
import { PaginationProps } from 'antd/es/pagination';
import _ from 'lodash';
import { toRegex } from '@/utils/utils';
type DataIndex = keyof DataType;
const Admin = () => {
  const { initialState } = useModel('@@initialState');
  const {
    getCoursesData,
    loading,
    getDanhSachMonData,
    listTerm,
    getDanhSachMonData2,
    condition,
    setCondition,
  } = useModel('danhsachhocphan');
  const { getMaMonModel } = useModel('quanlycathi');
  // @ts-ignore
  const { currentUser } = initialState;
  useEffect(() => {
    getCoursesData(currentUser.hinh_thuc_dao_tao_id);
    getDanhSachMonData();
    getMaMonModel();
  }, [currentUser]);
  const [searchText, setSearchText] = useState('');
  const [searchedColumn, setSearchedColumn] = useState('');
  const [visible, setVisible] = useState<boolean>(false);
  const searchInput = useRef<InputRef>(null);
  const handleSearch = (
    selectedKeys: string[],
    confirm: (param?: FilterConfirmProps) => void,
    dataIndex: DataIndex,
  ) => {
    confirm();
    setSearchText(selectedKeys[0]);
    setSearchedColumn(dataIndex);
  };
  const handleReset = (clearFilters: () => void) => {
    clearFilters();
    setSearchText('');
  };
  const [dataRecord, setDataRecord] = useState<Term>();
  const handleClickSeen = (record: Term) => {
    setVisible(true);
    setDataRecord(record);
  };
  useEffect(() => {
    getDanhSachMonData();
  }, [condition]);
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
    console.log('change');
    Object.keys(filters).forEach((key) => {
      // if (!filters?.[key]?.length) {
      //   return;
      // }

      const value = filters?.[key]?.[0];
      setCondition({ [key]: value?.toString()});
      // return 0;
    });
  };
  const renderLast = (value: any, record: any) => (
    <>
      {['admin', 'teacher'].includes('admin') && (
        <>
          <React.Fragment>
            <Button
              icon={<EyeOutlined />}
              type="primary"
              shape="circle"
              onClick={() => handleClickSeen(record)}
              title="Xem hàng câu hỏi"
            />
          </React.Fragment>
        </>
      )}
    </>
  );
  const onCloseTable = () => {
    setVisible(false);
  };
  const columns = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
    },
    {
      title: 'Tên học phần',
      dataIndex: 'ten_hoc_phan',
      //   search: 'search',
      align: 'center',
      //    width: 400,
      ...getColumnSearchProps('ten_hoc_phan'),
      // search: 'search',
    },
    {
      title: 'Mã học phần',
      dataIndex: 'ma_hoc_phan_moi',
      align: 'center',
      // ...this.getColumnSearchProps('maMonHoc'),
      width: 200,
      ...getColumnSearchProps('ma_hoc_phan_moi'),
      // search: 'search',
    },
    {
      title: 'Số tín chỉ',
      dataIndex: 'so_tin_chi',
      width: 150,
      align: 'center',
    },
    {
      title: 'Thao tác',
      width: 250,
      align: 'center',
      fixed: 'right',
      render: (value: any, record: any) => renderLast(value, record),
    },
  ];
  const [listTeamClone, setListTermClone] = useState<Term[]>([]);
  useEffect(() => {
    if (history?.location?.query && history?.location?.query.hocPhan) {
      const arr = listTerm.filter((value) => {
        return (
          // (value.ma_hoc_phan_moi as string).indexOf(history?.location?.query.hocPhan as string) !==
          // -1
          value.ma_hoc_phan_moi === (history?.location?.query.hocPhan as string)
        );
      });
      setListTermClone(arr);
    } else {
      setListTermClone(listTerm);
    }
  }, [history?.location?.query, listTerm]);
  const [tabUpdate, setTabUpdate] = useState<number>(0);
  const onChangeTabs = (key: 'overview' | 'khoiKienThuc' | 'nganHangCauHoi') => {
    setTabUpdate(Math.random);
  };
  return (
    <>
      <Card bordered title={'Ngân hàng câu hỏi'}>
        <div>
          <h4 style={{ display: 'inline-block', margin: '0 0px 8px 50px', float: 'right' }}>
            Tổng số:
            <Input
              size={'small'}
              style={{ width: '90px', fontWeight: 600, fontSize: 14, marginLeft: 10 }}
              value={listTerm.length}
              readOnly
            />
          </h4>
        </div>
        {/*</div>*/}
        <Table
          size={'small'}
          loading={loading}
          columns={columns}
          dataSource={listTeamClone.map((item: any, index: number) => {
            return { ...item, index: index + 1 };
          })}
          onChange={onChange}
          pagination={{
            position: ['bottomRight'],
            showSizeChanger: true,
            pageSizeOptions: ['10', '25', '50', '100'],
            // showTotal: (tongSo: number) => {
            //   return <div>Tổng số: {tongSo}</div>;
            // },
          }}
        />
        {/*<TableBase*/}
        {/*  title={'Ngân hàng câu hỏi'}*/}
        {/*  modelName={'danhsachhocphan'}*/}
        {/*  columns={columns}*/}
        {/*  getData={getDanhSachMonData2}*/}
        {/*  loading={loading}*/}
        {/*  dependencies={[condition]}*/}
        {/*/>*/}
      </Card>
      <Modal
        width={'70%'}
        // onClose={onCloseCauTrucDe}
        okText={null}
        visible={visible}
        closable={true}
        onCancel={onCloseTable}
        footer={null}
        destroyOnClose
        bodyStyle={{ padding: '20px' }}
      >
        <Tabs defaultActiveKey="overview" onChange={onChangeTabs} destroyInactiveTabPane>
          <Tabs.TabPane tab="Tổng quan" key="overview">
            <OverView dataRecord={dataRecord as Term} tabUpdate={tabUpdate} />
          </Tabs.TabPane>
          <Tabs.TabPane tab="Khối kiến thức" key="khoiKienThuc">
            <Khoikienthuc dataRecord={dataRecord as Term} tabUpdate={tabUpdate} />
          </Tabs.TabPane>
          <Tabs.TabPane tab="Ngân hàng câu hỏi" key="nganHangCauHoi">
            <Nganhangcauhoi dataRecord={dataRecord as Term} tabUpdate={tabUpdate} />
          </Tabs.TabPane>
        </Tabs>
      </Modal>
    </>
  );
};
export default Admin;
