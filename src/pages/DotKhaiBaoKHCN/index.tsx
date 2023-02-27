import TableBase from '@/components/Table';
import type { DotKhaiBaoKHCN } from '@/services/DotKhaiBaoKHCN/typings';
import { ELoaiDotKhaiBaoKHCN } from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Divider, Popconfirm, Switch, Tooltip } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';
import Form from './components/Form';

const DotKhaiBaoKHCNComponent = () => {
  const {
    getModel,
    page,
    loading,
    limit,
    condition,
    setEdit,
    setVisibleForm,
    setRecord,
    deleteModel,
    putModel,
  } = useModel('dotkhaibaokhcn');
  const getData = () => {
    getModel(undefined, 'pageable');
  };
  const columns: IColumn<DotKhaiBaoKHCN.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Tên đợt',
      dataIndex: 'tenDotKhaiBao',
      width: 200,
      align: 'center',
    },
    {
      title: 'Thời gian',
      dataIndex: 'thoiGian',
      width: 150,
      align: 'center',
      render: (val: DotKhaiBaoKHCN.ThoiGian) => {
        let thoiGian: string = '';
        switch (val.type) {
          case ELoaiDotKhaiBaoKHCN.TU_NGAY_DEN_NGAY: {
            thoiGian = `${moment(val.startDate).format('HH:mm DD/MM/YYYY')} - ${moment(
              val.endDate,
            ).format('HH:mm DD/MM/YYYY')}`;
            break;
          }
          case ELoaiDotKhaiBaoKHCN.MOC_THOI_GIAN_NGAY: {
            thoiGian = moment(val.date).format('HH:mm DD/MM/YYYY');
            break;
          }
          case ELoaiDotKhaiBaoKHCN.MOC_THOI_GIAN_NAM: {
            thoiGian = val.year.toString();
            break;
          }
          case ELoaiDotKhaiBaoKHCN.TU_NAM_DEN_NAM: {
            thoiGian = `${val.startYear} - ${val.endYear}`;
            break;
          }
        }
        return <div>{thoiGian}</div>;
      },
    },

    {
      title: 'Trạng thái',
      dataIndex: 'chot',
      width: 100,
      align: 'center',
      render: (val, record) => (
        <Switch
          onChange={(checked: boolean) => {
            putModel(record._id, { ...record, chot: checked }, getData);
          }}
          checked={val}
          checkedChildren={'Chốt'}
          unCheckedChildren={'Chốt'}
          defaultChecked
        />
      ),
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 150,
      fixed: 'right',
      render: (record: DotKhaiBaoKHCN.Record) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button
              onClick={() => {
                setEdit(true);
                setRecord(record);
                setVisibleForm(true);
              }}
              type="default"
              shape="circle"
            >
              <EditOutlined />
            </Button>
          </Tooltip>
          <Divider type="vertical" />
          <Tooltip title="Xóa">
            <Popconfirm
              onConfirm={() => deleteModel(record._id, getData)}
              title="Bạn có chắc chắn muốn xóa?"
            >
              <Button type="primary" shape="circle">
                <DeleteOutlined />
              </Button>
            </Popconfirm>
          </Tooltip>
        </>
      ),
    },
  ];

  return (
    <TableBase
      otherProps={{ size: 'small' }}
      hascreate
      getData={getData}
      modelName="dotkhaibaokhcn"
      title="Quản lý đợt khai báo khoa học công nghệ"
      loading={loading}
      columns={columns}
      dependencies={[page, limit, condition]}
      Form={Form}
    />
  );
};

export default DotKhaiBaoKHCNComponent;
