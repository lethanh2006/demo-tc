import TableBase from '@/components/Table';
import TagUrl from '@/components/TagUrl';
import type { QuyetDinhGiao } from '@/services/QuanLyKhoaHocV2/QuyetDinhGiao/typings';
import type { IColumn } from '@/utils/interfaces';
import { CheckOutlined, DeleteOutlined, EditOutlined, ExportOutlined } from '@ant-design/icons';
import { Button, Divider, message, Modal, Popconfirm, Popover, Tag, Tooltip } from 'antd';
import { useCallback, useEffect, useState } from 'react';
import { useModel } from 'umi';
import TableDeTai from '../HoiDongKHCN/components/CapNhatKetQuaHop/TableDeTai';
import FilterDeTai from '../TiepNhanDangKy/components/FilterDeTai';
import FormQuyetDinhGiao from './components/Form';

const QuyetDinhGiaoComponent = () => {
  const {
    getModel,
    page,
    limit,
    loading,
    condition,
    setCondition,
    setPage,
    setRecord,
    setVisibleForm,
    setEdit,
    deleteModel,
    giaoQuyetDinhModel,
    exportQuyetDinhGiaoModel,
  } = useModel('quyetdinhgiao');

  const { record } = useModel('dotdangkydetaikhoahoc');
  const { setDanhSachDeTai } = useModel('hoidongkhcn');
  const [visibleViewDSDeTai, setVisibleViewDSDeTai] = useState<boolean>(false);
  const getData = useCallback(
    () => getModel({ dotDangKyId: record?._id }, 'pageable'),
    [record?._id, page, limit, condition],
  );

  const handleCancelViewDSDeTai = useCallback(() => {
    setVisibleViewDSDeTai(false);
    setDanhSachDeTai([]);
  }, []);

  useEffect(() => {
    setDanhSachDeTai([]);
  }, []);

  const columns: IColumn<QuyetDinhGiao.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Đợt đăng ký',
      dataIndex: ['dotDangKy', 'ten'],
      width: 200,
      align: 'center',
    },
    {
      title: 'Đơn vị',
      dataIndex: ['tenDonVi'],
      width: 200,
      align: 'center',
      render: (val, recordTemp: QuyetDinhGiao.Record) => {
        return (
          <div>
            {recordTemp.maDonVi} - {val}
          </div>
        );
      },
    },
    {
      title: 'Trạng thái',
      dataIndex: ['daGiao'],
      width: 120,
      align: 'center',
      search: 'filter',
      render: (val) => <Tag color={val ? 'green' : 'red'}>{val ? 'Đã giao' : 'Chưa giao'}</Tag>,
    },
    {
      title: 'Quyết định giao',
      dataIndex: 'urlQuyetDinhGiao',
      width: 200,
      align: 'center',
      render: (val) => (val ? <TagUrl data={[val]} /> : ''),
    },
    {
      title: 'Danh sách đề tài',
      align: 'center',
      render: (recordTemp: QuyetDinhGiao.Record) => {
        return (
          <Button
            onClick={() => {
              setDanhSachDeTai(recordTemp?.danhSachDeTai ?? []);
              setVisibleViewDSDeTai(true);
            }}
            type="link"
            size="small"
          >
            {recordTemp.danhSachDeTai.length} đề tài
          </Button>
        );
      },
    },
    {
      title: 'Thao tác',
      width: 80,
      align: 'center',
      render: (recordTemp: QuyetDinhGiao.Record) => {
        return (
          <Popover
            placement="left"
            content={
              <>
                <Tooltip title="Xuất mẫu quyết định giao">
                  <Button
                    loading={loading}
                    onClick={() => {
                      exportQuyetDinhGiaoModel(
                        recordTemp._id,
                        recordTemp.tenDonVi,
                        recordTemp.maDonVi,
                      );
                    }}
                    shape="circle"
                    size="small"
                    icon={<ExportOutlined />}
                  />
                </Tooltip>
                <Divider type="vertical" />
                <Tooltip title="Giao quyết định">
                  <Popconfirm
                    disabled={recordTemp.daGiao}
                    onConfirm={() => {
                      if (!recordTemp.urlQuyetDinhGiao) {
                        message.error(
                          'Chưa có tập tin quyết định giao, vui lòng import vào hệ thống',
                        );
                        return;
                      }
                      giaoQuyetDinhModel(recordTemp._id, getData);
                    }}
                    title={'Bạn có chắc chắn gửi quyết định giao tới các chủ nhiệm đề tài?'}
                  >
                    <Button
                      disabled={recordTemp.daGiao}
                      shape="circle"
                      size="small"
                      type="primary"
                      icon={<CheckOutlined />}
                    />
                  </Popconfirm>
                </Tooltip>
                <Divider type="vertical" />
                <Tooltip title="Chỉnh sửa">
                  <Button
                    disabled={recordTemp.daGiao}
                    onClick={() => {
                      setRecord(recordTemp);
                      setVisibleForm(true);
                      setEdit(true);
                      setDanhSachDeTai(recordTemp?.danhSachDeTai ?? []);
                    }}
                    shape="circle"
                    size="small"
                    icon={<EditOutlined />}
                  />
                </Tooltip>
                <Divider type="vertical" />
                <Tooltip title="Xóa">
                  <Popconfirm
                    disabled={recordTemp.daGiao}
                    onConfirm={() => {
                      deleteModel(recordTemp._id, getData);
                    }}
                    title={'Bạn có chắc chắn muốn xóa?'}
                  >
                    <Button
                      disabled={recordTemp.daGiao}
                      shape="circle"
                      size="small"
                      type="primary"
                      icon={<DeleteOutlined />}
                    />
                  </Popconfirm>
                </Tooltip>
              </>
            }
          >
            <Button type="primary" size="small" icon={<EditOutlined />} />
          </Popover>
        );
      },
    },
  ];

  const Form = useCallback(() => <FormQuyetDinhGiao getData={getData} />, [record?._id]);

  return (
    <>
      <TableBase
        widthDrawer={1000}
        Form={Form}
        otherProps={{ size: 'small' }}
        hascreate
        columns={columns}
        modelName={'quyetdinhgiao'}
        dependencies={[page, limit, condition, record?._id]}
        getData={getData}
        loading={loading}
        title="Quyết định giao"
      >
        <FilterDeTai
          setPage={setPage}
          setCondition={setCondition}
          condition={condition}
          size="small"
          hideLoaiDeTai
          hidePhaseDeTai
          hideTrangThaiDeTai
          hideTrangThaiKhoaCanBo
          hideTrangThaiKhoaGiangVien
        />
      </TableBase>
      <Modal
        title="Danh sách đề tài"
        width={1000}
        open={visibleViewDSDeTai}
        onCancel={handleCancelViewDSDeTai}
        footer={
          <Button type="primary" onClick={handleCancelViewDSDeTai}>
            OK
          </Button>
        }
      >
        <TableDeTai
          showMaDeTai
          hideColumnTrangThai
          fieldName="DeTai"
          modelName="hoidongkhcn"
          mode="view"
          hideFilter
        />
      </Modal>
    </>
  );
};

export default QuyetDinhGiaoComponent;
