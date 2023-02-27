/* eslint-disable no-underscore-dangle */
import TableBase from '@/components/Table';
import type { BieuMau } from '@/services/BieuMau/typings';
import type { Dot } from '@/services/Dot/typings';
import { ELoaiBieuMau, EThoiGianDot, MapKeyThoiGianDot } from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { EditOutlined } from '@ant-design/icons';
import { Button, Select, Tooltip } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';
import Form from './components/Form';

const QuanLyDot = () => {
  const {
    loading,
    setEdit,
    setVisibleForm,
    setRecord,
    getDotMeModel,
    page,
    limit,
    condition,
    setThoiGian,
    thoiGian,
    sort,
  } = useModel('dot');

  const { getBieuMauByIdModel, initBieuMauTracNghiemModel } = useModel('bieumau');

  const handleEdit = async (record: Dot.Record) => {
    setRecord(record);
    setEdit(true);
    const bieuMau: BieuMau.Record = await getBieuMauByIdModel(record?.idBieuMau);
    if (bieuMau.loai === ELoaiBieuMau.TRAC_NGHIEM) {
      await initBieuMauTracNghiemModel(record._id, record.idBieuMau);
    }
    setVisibleForm(true);
  };

  const textThucHienKhaoSat = {
    [EThoiGianDot.CHUA_DIEN_RA]: 'Khảo sát chưa bắt đầu',
    [EThoiGianDot.DANG_DIEN_RA]: 'Thực hiện khảo sát',
    [EThoiGianDot.DA_DIEN_RA]: 'Khảo sát đã kết thúc',
  };

  const columns: IColumn<Dot.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
    },
    {
      title: 'Tên đợt',
      dataIndex: 'ten',
      align: 'left',
      width: 200,
      search: 'search',
    },
    {
      title: 'Mô tả',
      dataIndex: 'moTa',
      align: 'left',
      width: 200,
    },
    {
      title: 'Thời gian bắt đầu',
      dataIndex: 'thoiGianBatDau',
      columnKey: 'thoiGianBatDau',
      align: 'center',
      width: 120,
      render: (val) => (val ? moment(val).format('HH:mm DD/MM/YYYY') : ''),
      search: 'sort',
    },
    {
      title: 'Thời gian kết thúc',
      dataIndex: 'thoiGianKetThuc',
      columnKey: 'thoiGianKetThuc',
      align: 'center',
      width: 200,
      render: (val) => (val ? moment(val).format('HH:mm DD/MM/YYYY') : ''),
      search: 'sort',
    },

    {
      title: 'Thao tác',
      align: 'center',
      width: 100,
      fixed: 'right',
      render: (record: Dot.Record) => (
        <Tooltip
          title={record?.daLam ? 'Bạn đã thực hiện khảo sát này' : textThucHienKhaoSat[thoiGian]}
        >
          <Button
            loading={loading}
            disabled={record?.daLam || thoiGian !== EThoiGianDot.DANG_DIEN_RA}
            onClick={() => handleEdit(record)}
            type="primary"
            shape="circle"
            icon={<EditOutlined />}
          />
        </Tooltip>
      ),
    },
  ];

  return (
    <TableBase
      columns={columns}
      getData={getDotMeModel}
      loading={loading}
      dependencies={[page, limit, condition, thoiGian, sort]}
      modelName="dot"
      title="Đợt khảo sát"
      Form={Form}
      formType="Drawer"
      widthDrawer={900}
    >
      <Select
        onChange={(val) => setThoiGian(val)}
        style={{ width: 200 }}
        options={Object.values(EThoiGianDot).map((item) => ({
          value: item,
          label: MapKeyThoiGianDot[item],
        }))}
        value={thoiGian}
      />
    </TableBase>
  );
};

export default QuanLyDot;
