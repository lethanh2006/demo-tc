import TableBase from '@/components/Table';
import type { IColumn } from '@/utils/interfaces';
import { Tooltip, Switch } from 'antd';
import { useModel } from 'umi';
import { currencyFormat } from '@/utils/utils';
import FormPrice from './components/Form';

const QuanLyGia = () => {
  const { loading, page, limit, condition, record, recordProduct } = useModel('quanlylephi');
  const { putPriceUnArchiveModel, putPriceArchiveModel, getPricePageableModel } =
    useModel('quanlygiadichvu');

  const columns: IColumn<IGiaDichVu.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Tên lệ phí',
      dataIndex: 'name',
      width: 500,
      align: 'center',
    },
    {
      title: 'Lệ phí',
      dataIndex: 'unitAmount',
      width: 200,
      align: 'center',
      render: (val) => <p>{currencyFormat(val)}</p>,
    },

    {
      title: 'Đơn vị tiền tệ',
      dataIndex: 'currency',
      width: 100,
      align: 'center',
    },

    {
      title: 'Trạng thái',
      width: 150,
      align: 'center',
      render: (record: IGiaDichVu.Record) => (
        <>
          <Tooltip title="Hoạt động">
            <Switch
              checkedChildren="Hoạt động"
              unCheckedChildren="Kích hoạt"
              checked={record?.active === true ? true : false}
              onClick={() => {
                if (record?.active) {
                  putPriceArchiveModel(record?._id).then(() => {
                    getPricePageableModel(recordProduct?._id);
                  });
                } else {
                  putPriceUnArchiveModel(record?._id).then(() => {
                    getPricePageableModel(recordProduct?._id);
                  });
                }
              }}
            ></Switch>
          </Tooltip>
        </>
      ),
    },
  ];
  return (
    <div>
      <TableBase
        title="Danh sách lệ phí"
        columns={columns}
        getData={() => getPricePageableModel(record?._id)}
        dependencies={[page, limit, condition]}
        modelName="quanlygiadichvu"
        loading={loading}
        Form={FormPrice}
        hascreate={true}
        formType="Drawer"
        widthDrawer="50%"
      />
    </div>
  );
};

export default QuanLyGia;
