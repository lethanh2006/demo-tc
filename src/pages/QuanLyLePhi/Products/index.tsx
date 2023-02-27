import TableBase from '@/components/Table';
import type { IColumn } from '@/utils/interfaces';
import { EyeOutlined } from '@ant-design/icons';
import { Button, Tooltip, Switch, Modal } from 'antd';
import { useModel } from 'umi';
import FormLePhi from './components/Form';
import PriceComponent from '../Prices/index';

const index = () => {
  const {
    getProductPageableModel,
    loading,
    page,
    limit,
    condition,
    setRecord,
    setRecordProduct,
    visible,
    setVisible,
    putProductUnArchiveModel,
    putProductArchiveModel,
  } = useModel('quanlylephi');

  const columns: IColumn<QuanLyLePhi.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Tên lệ phí',
      dataIndex: 'name',
      align: 'center',
    },
    {
      title: 'Trạng thái',
      width: 150,
      align: 'center',
      render: (record: QuanLyLePhi.Record) => (
        <>
          <Tooltip title="Trạng thái hoạt động">
            <Switch
              checkedChildren="Hoạt động"
              unCheckedChildren="Kích hoạt"
              checked={record.active === true ? true : false}
              onClick={() => {
                if (record?.active) {
                  putProductArchiveModel(record?._id);
                } else {
                  putProductUnArchiveModel(record?._id);
                }
              }}
            ></Switch>
          </Tooltip>
        </>
      ),
    },

    {
      title: 'Thao tác',
      align: 'center',
      width: 150,
      render: (record: QuanLyLePhi.Record) => (
        <>
          <Tooltip title="Xem chi tiết">
            <Button
              type="primary"
              onClick={() => {
                setRecord(record);
                setRecordProduct(record);
                setVisible(true);
              }}
              icon={<EyeOutlined />}
              shape="circle"
            />
          </Tooltip>
        </>
      ),
    },
  ];
  return (
    <>
      <TableBase
        title="Quản lý lệ phí"
        columns={columns}
        getData={getProductPageableModel}
        dependencies={[page, limit, condition]}
        modelName="quanlylephi"
        loading={loading}
        Form={FormLePhi}
        hascreate={true}
        formType="Drawer"
        widthDrawer="50%"
      />
      <Modal
        width="1200px"
        bodyStyle={{ padding: 0 }}
        destroyOnClose
        footer={
          <Button type="primary" onClick={() => setVisible(false)}>
            OK
          </Button>
        }
        visible={visible}
        onCancel={() => setVisible(false)}
      >
        <PriceComponent />
      </Modal>
    </>
  );
};

export default index;
