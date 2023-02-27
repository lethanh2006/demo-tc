import TagUrl from '@/components/TagUrl';
import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { arrSanPhamBatBuoc } from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { DeleteOutlined, EditOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { Button, Divider, Modal, Popconfirm, Table, Tooltip } from 'antd';
import { useModel } from 'umi';
import FormKetQuaSauNghiemThu from './FormKetQuaSauNghiemThu';

const TableKetQuaSauNghiemThu = (props: { mode: 'view' | 'edit' }) => {
  const {
    danhSachKetQuaSauNghiemThu,
    setDanhSachKetQuaSauNghiemThu,
    setRecordKetQuaSauNghiemThu,
    setEditKetQuaSauNghiemThu,
    setVisibleFormKetQuaSauNghiemThu,
    visibleFormKetQuaSauNghiemThu,
  } = useModel('detaikhcn');

  const onCancelForm = () => {
    setVisibleFormKetQuaSauNghiemThu(false);
  };

  const columns: IColumn<DeTaiKHCN.KetQuaSauNghiemThu>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
      render: (val) => <div>{val + 1}</div>,
    },
    {
      title: 'Tên',
      dataIndex: 'ten',
      width: 200,
      // align: 'center',
    },
    {
      title: 'File đính kèm',
      dataIndex: 'url',
      width: 200,
      align: 'center',

      render: (val) => <TagUrl data={val} />,
    },
    {
      title: 'Ghi chú',
      dataIndex: 'ghiChu',
      width: 200,
      align: 'center',
    },

    {
      title: 'Thao tác',
      width: 140,
      align: 'center',
      hide: props.mode === 'view',
      render: (record) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button
              onClick={() => {
                setRecordKetQuaSauNghiemThu(record);
                setEditKetQuaSauNghiemThu(true);
                setVisibleFormKetQuaSauNghiemThu(true);
              }}
              size="small"
              shape="circle"
              icon={<EditOutlined />}
            />
          </Tooltip>
          <Divider type="vertical" />
          <Tooltip title="Xóa">
            <Popconfirm
              disabled={arrSanPhamBatBuoc.includes(record.ten)}
              title="Bạn có chắc chắn muốn xóa?"
              onConfirm={() => {
                const listTemp = [...danhSachKetQuaSauNghiemThu];
                listTemp.splice(record.index, 1);
                setDanhSachKetQuaSauNghiemThu(listTemp);
              }}
            >
              <Button
                disabled={arrSanPhamBatBuoc.includes(record.ten)}
                size="small"
                shape="circle"
                type="primary"
                icon={<DeleteOutlined />}
              />
            </Popconfirm>
          </Tooltip>
        </>
      ),
    },
  ];

  return (
    <div>
      {props.mode === 'edit' && (
        <Button
          onClick={() => {
            setVisibleFormKetQuaSauNghiemThu(true);
            setRecordKetQuaSauNghiemThu(undefined);
            setEditKetQuaSauNghiemThu(false);
          }}
          size="small"
          style={{ marginBottom: 8, marginRight: 8 }}
          type="primary"
          icon={<PlusCircleOutlined />}
        >
          Thêm mới
        </Button>
      )}

      <Table
        size="small"
        pagination={false}
        columns={columns.filter((item) => item.hide !== true)}
        dataSource={danhSachKetQuaSauNghiemThu.map(
          (item: DeTaiKHCN.KetQuaSauNghiemThu, index: number) => ({
            ...item,
            index: index,
          }),
        )}
      />

      <Modal
        destroyOnClose
        bodyStyle={{ padding: 0 }}
        width={700}
        footer={false}
        onCancel={onCancelForm}
        visible={visibleFormKetQuaSauNghiemThu}
      >
        <FormKetQuaSauNghiemThu />
      </Modal>
    </div>
  );
};

export default TableKetQuaSauNghiemThu;
