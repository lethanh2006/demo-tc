import FilterDotKhaiBao from '@/components/FilterDotKhaiBao';
import TableBase from '@/components/Table';
import type { RequestThanhVien } from '@/services/QuanLyKhoaHoc/RequestThanhVien/typings';
import {
  ETrangThaiDuyetThanhVien,
  ETypeTableRequest,
  MapKeyColorTrangThaiDuyetThanhVien,
  MapKeyColorTypeRequestThanhVien,
} from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { CheckOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Divider, Modal, Tag, Tooltip } from 'antd';
import { useCallback, useEffect, useState } from 'react';
import { useModel } from 'umi';
import FormChinhSuaRequest from '../../components/FormChinhSuaRequest';
import FormDuyetRequest from './FormDuyetRequest';
import ViewRequest from './ViewRequest';

const TableRequest = (props: { type: ETypeTableRequest }) => {
  const {
    canBoGiangVienGetRequestGuiDenModel,
    canBoGiangVienGetRequestGuiDiModel,
    canBoQLKHGetRequestPageableModel,
    page,
    limit,
    condition,
    loading,
    record: recordRequest,
    setRecord,
    setVisibleForm,
    visibleFormDuyet,
    setVisibleFormDuyet,
  } = useModel('requestthanhvien');

  const { record } = useModel('dotkhaibaokhcn');

  const { setRecordCongTrinh, setDanhSachThanhVien, getUserPageableModel, conditionUser } =
    useModel('khaibaonckh');

  const [visible, setVisible] = useState<boolean>(false);

  const onCancelViewDetail = useCallback(() => {
    setVisible(false);
  }, []);

  const onCancelFormDuyet = useCallback(() => {
    setVisibleFormDuyet(false);
  }, []);

  useEffect(() => {
    getUserPageableModel(
      'giangVien',
      {
        vai_tro: 'nhan_vien',
      },
      20,
    );
  }, [conditionUser]);

  const getData = () => {
    if (props.type === ETypeTableRequest.GUI_DEN) canBoGiangVienGetRequestGuiDenModel(record?._id);
    else if (props.type === ETypeTableRequest.GUI_DI)
      canBoGiangVienGetRequestGuiDiModel(record?._id);
    else canBoQLKHGetRequestPageableModel(record?._id);
  };

  const onCell = (recordTemp: RequestThanhVien.Record) => ({
    onClick: () => {
      setRecord(recordTemp);
      setVisible(true);
    },
    style: {
      cursor: 'pointer',
    },
  });

  const columns: IColumn<RequestThanhVien.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
      onCell,
    },
    {
      title: 'Tên người tạo yêu cầu',
      dataIndex: 'tenNguoiTao',
      width: 150,
      onCell,
      search: 'search',
    },
    {
      title: 'Mã định danh người tạo yêu cầu',
      dataIndex: 'maDinhDanhNguoiTao',
      width: 150,
      onCell,
      search: 'search',
    },
    {
      title: 'Tên người khai báo công trình',
      dataIndex: 'tenNguoiKhaiBao',
      width: 150,
      search: 'search',
      onCell,
    },
    {
      title: 'Mã định danh người khai báo công trình',
      dataIndex: 'maDinhDanhNguoiKhaiBao',
      width: 150,
      search: 'search',
      onCell,
    },
    {
      title: 'Tên công trình',
      dataIndex: ['tenCongTrinh'],
      // width: 200,
      onCell,
    },
    {
      title: 'Loại công trình',
      width: 100,
      align: 'center',
      dataIndex: 'danhMucNCKH',
      onCell,
    },
    {
      title: 'Loại yêu cầu',
      width: 150,
      dataIndex: 'type',
      align: 'center',
      search: 'filterString',
      notRegex: true,
      onCell,
      render: (val) => <Tag color={MapKeyColorTypeRequestThanhVien[val]}>{val}</Tag>,
    },
    {
      title: 'Trạng thái',
      width: 150,
      dataIndex: 'trangThaiDuyetThanhVien',
      align: 'center',
      search: 'filterString',
      notRegex: true,
      onCell,
      render: (val) => <Tag color={MapKeyColorTrangThaiDuyetThanhVien[val]}>{val}</Tag>,
    },
    {
      title: 'Thao tác',
      fixed: 'right',
      width: 100,
      align: 'center',
      hide: props.type === ETypeTableRequest.GUI_DI ? true : false,
      render: (recordTemp: RequestThanhVien.Record) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button
              disabled={recordTemp.trangThaiDuyetThanhVien !== ETrangThaiDuyetThanhVien.CHUA_XU_LY}
              onClick={() => {
                setDanhSachThanhVien(recordTemp.congTrinh?.danhSachThanhVien ?? []);
                setRecordCongTrinh(recordTemp.congTrinh);
                setVisibleForm(true);
                setRecord(recordTemp);
              }}
              size="small"
              shape="circle"
              icon={<EditOutlined />}
            />
          </Tooltip>
          <Divider type="vertical" />
          <Tooltip title="Duyệt">
            <Button
              disabled={recordTemp.trangThaiDuyetThanhVien !== ETrangThaiDuyetThanhVien.CHUA_XU_LY}
              onClick={() => {
                setRecord(recordTemp);
                setVisibleFormDuyet(true);
              }}
              size="small"
              shape="circle"
              type="primary"
              icon={<CheckOutlined />}
            />
          </Tooltip>
        </>
      ),
    },
  ];

  return (
    <TableBase
      otherProps={{ scroll: { x: 1400 }, size: 'small' }}
      hideCard
      columns={columns}
      modelName="requestthanhvien"
      dependencies={[page, limit, condition, record?._id]}
      loading={loading}
      getData={getData}
      Form={() => <FormChinhSuaRequest getData={getData} />}
      widthDrawer={1100}
    >
      <FilterDotKhaiBao />
      <Modal
        destroyOnClose
        width={650}
        open={visible}
        onCancel={onCancelViewDetail}
        footer={
          <Button type="primary" onClick={onCancelViewDetail}>
            Ok
          </Button>
        }
        title="Chi tiết yêu cầu"
      >
        {recordRequest && <ViewRequest record={recordRequest} />}
      </Modal>
      <Modal
        destroyOnClose
        width={650}
        open={visibleFormDuyet}
        onCancel={onCancelFormDuyet}
        footer={false}
        bodyStyle={{ padding: 0 }}
      >
        <FormDuyetRequest getData={getData} />
      </Modal>
    </TableBase>
  );
};

export default TableRequest;
