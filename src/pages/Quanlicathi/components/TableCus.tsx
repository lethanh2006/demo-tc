import {
  Button,
  DatePicker,
  Divider,
  Drawer,
  Form,
  Input,
  InputNumber,
  message,
  Popconfirm,
  Table,
} from 'antd';
import { useEffect, useState } from 'react';
import { formItemLayout } from '@/utils/form';
import { ColumnProps } from 'antd/lib/table';
import rules from '@/utils/rules';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { CauTrucDe } from '@/models/quanlycathi';
import { useModel } from '@@/plugin-model/useModel';

interface IProps {
  marginTop: any;
  column: ColumnProps<any>[];
  value?: Array<object>;
  otherProps?: Object;
  customForm?: Object;
  isView?: boolean;
  isSinhDe?: boolean;
  amountQuestion?: number;
}
const TableCus = (props: IProps) => {
  const { listCauTrucDe, setListCauTrucDe } = useModel('quanlycathi');
  const [record, setRecord] = useState<any>();
  const [form] = Form.useForm();
  const [showDrawer, setShowDrawer] = useState<boolean>();
  const handleSubmit = (e: any) => {
    if (record) {
      const arr = [...listCauTrucDe];
      let obj: CauTrucDe = {
        id: record.id,
        khoiKienThuc: e.khoiKienThuc,
        mucDoKho: e.mucDoKho,
        soLuongCauHoi: +e.soLuongCauHoi,
      };
      if (props.amountQuestion && props.amountQuestion >= +e.soLuongCauHoi) {
        arr.forEach((value, i) => {
          if (value.id === record.id) {
            arr.splice(i, 1, obj);
          }
        });
        setListCauTrucDe(arr);
        message.success('Sửa thành công!');
        setShowDrawer(false);
      } else {
        message.warn('Số lượng câu phải nhỏ hơn số lượng hiện có');
      }
    } else {
      const arr = [...listCauTrucDe];
      let obj: CauTrucDe = {
        id: Math.random(),
        khoiKienThuc: e.khoiKienThuc,
        mucDoKho: e.mucDoKho,
        soLuongCauHoi: +e.soLuongCauHoi,
      };
      if (props.amountQuestion && props.amountQuestion >= +e.soLuongCauHoi) {
        arr.push(obj);
        setListCauTrucDe(arr);
        setShowDrawer(false);
      } else {
        message.warn('Số lượng câu phải nhỏ hơn số lượng hiện có');
      }
    }
  };
  const handleDel = (record: any) => {
    const arr = listCauTrucDe.filter((value, i) => {
      return record.index !== i + 1;
    });
    message.success('Xóa thành công!');
    setListCauTrucDe(arr);
  };
  const renderLast = (record: any) => (
    <>
      <Button
        shape="circle"
        icon={<EditOutlined />}
        type="primary"
        disabled={props.isView}
        title={'Chỉnh sửa'}
        onClick={() => {
          setRecord({ ...record, tx: true });
          setShowDrawer(true);
        }}
      />
      <Divider type="vertical" />
      <Popconfirm
        title="Bạn có muốn xóa?"
        okText="Xóa"
        cancelText="Không"
        onConfirm={() => handleDel(record)}
      >
        <Button
          disabled={props.isView}
          title={'Xóa'}
          shape="circle"
          icon={<DeleteOutlined />}
          type="danger"
        />
      </Popconfirm>
    </>
  );
  let column: ColumnProps<any>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
    },
  ].concat(props.column);
  if (!props.isView) {
    column = column.concat({
      title: 'Thao tác',
      width: 150,
      align: 'center',
      fixed: 'right',
      render: (value, record) => renderLast(record),
    });
  }

  const [dataTable, setDataTable] = useState<Array<Record<string, any>>>([]);
  const data = props.value?.map((item, index) => ({
    ...item,
    index: index + 1,
  }));
  return (
    <div style={{ marginTop: 0 }}>
      {/*<b style={{marginBottom:'8px'}}>Danh sách</b>*/}
      {!props.isView && (
        <Button
          type="danger"
          icon={<PlusOutlined />}
          onClick={() => {
            setRecord(undefined);
            setShowDrawer(true);
          }}
          disabled={props.isView}
          style={{ marginBottom: 10, float: 'right' }}
        >
          Thêm mới
        </Button>
      )}
      <Table
        bordered
        columns={column}
        dataSource={
          props.isView
            ? props.value?.map((value, i) => {
                return { ...value, index: i + 1 };
              })
            : listCauTrucDe?.map((value, i) => {
                return { ...value, index: i + 1 };
              })
        }
        // pagination={false}
      />
      <Drawer
        visible={showDrawer}
        title={record ? 'Chỉnh sửa ' : 'Thêm mới'}
        width={500}
        closable={true}
        onClose={() => {
          form.resetFields();
          setShowDrawer(false);
          setRecord(undefined);
        }}
      >
        <Form
          {...formItemLayout}
          onSubmit={handleSubmit}
          onFinish={handleSubmit}
          layout="vertical"
          form={form}
          style={{ marginTop: 30 }}
        >
          {props.column.map((item) => (
            <Form.Item
              label={
                <span style={{ marginBottom: 0, textAlign: 'justify' }}>{item?.title ?? ''}</span>
              }
              rules={
                item?.tye === 'date' ? [...rules.sauHomNay, ...rules.required] : [...rules.required]
              }
              name={item?.dataIndex}
              initialValue={
                item?.type !== 'date'
                  ? record?.[item.dataIndex] ?? undefined
                  : record?.[item.dataIndex] ?? undefined
                  ? moment(record?.[item.dataIndex] ?? undefined)
                  : undefined
              }
            >
              {props?.customForm?.[item.dataIndex]}
            </Form.Item>
          ))}
          <Button type="danger" htmlType={'submit'}>
            {record ? 'Chỉnh sửa' : 'Thêm mới'}
          </Button>
        </Form>
      </Drawer>
    </div>
  );
};
export default TableCus;
