import {Input, Table} from 'antd';
import React, { useEffect, useState } from 'react';
import { SinhVien } from '@/models/quanlycathi';

interface IProps {
  dataSinhVien: any;
  columns: any;
  setSelectedRowKeys: (key: any) => void;
  setListSinhVienChecked: (data: any) => void;
  selectRowKey: any;
  title:string
}
const TableListSinhVien = (props: IProps) => {
  const [selectedRowKeys, setSelect] = useState<any>();
  useEffect(() => {
    if (props.selectRowKey) {
      setSelect(props.selectRowKey);
    }
  }, [props.selectRowKey]);
  const onSelectChange = (newSelectedRowKeys: React.Key[], selectedRows: SinhVien[]) => {
    props.setSelectedRowKeys(newSelectedRowKeys);
    setSelect(newSelectedRowKeys)
    props.setListSinhVienChecked(selectedRows);
  };
  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };
  return (
    <>
      <span style={{ float: 'left',fontWeight:600 }}>{props.title}</span>
      <h4
        style={{
          display: 'inline-block',
          margin: '0 0px 8px 50px',
          float: 'right',
        }}
      >
        Tổng số:
        <Input
          size={'small'}
          style={{ width: '90px', fontWeight: 600, fontSize: 14, marginLeft: 10 }}
          value={props.dataSinhVien.length}
          readOnly
        />
      </h4>
      <Table
        pagination={false}
        scroll={{ y: 400 }}
        size={'small'}
        style={{ height: '500px' }}
        rowSelection={rowSelection}
        columns={props.columns}
        dataSource={props.dataSinhVien?.map((value, i) => {
          return { ...value, key: i + 1 };
        })}
      />
    </>
  );
};
export default TableListSinhVien;
