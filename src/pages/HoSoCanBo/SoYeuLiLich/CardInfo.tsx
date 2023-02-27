import { ETrangThaiDraft } from '@/utils/constants';
import { IColumn } from '@/utils/interfaces';
import { Badge, Card, message, Modal, Spin, Tag, Table } from 'antd';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const CardInfo = () => {
  const { nhanSuDraft, nhanSuDraftList, editing, setNhanSuDraft, getNhanSuPreviewModel } =
    useModel('hosocanbo');
  const [loading, setLoading] = useState(false);
  const { initialState } = useModel('@@initialState');

  const fetchData = async () => {
    const ma_dinh_danh =
      initialState?.currentUser?.ma_dinh_danh ??
      initialState?.currentUser?.odooProfile?.maDinhDanh ??
      '';
    // const ma_dinh_danh = 'TDN0000001';
    if (!nhanSuDraftList) {
      if (ma_dinh_danh) {
        setLoading(true);
        await getNhanSuPreviewModel(ma_dinh_danh).finally(() => setLoading(false));
      } else message.error('Không lấy được Mã định danh nhân sự');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const onCell = (record: NhanSu.IRecordDraft) => ({
    onClick: () => {
      if (record.id !== nhanSuDraft?.id) {
        if (editing)
          Modal.confirm({
            title: 'Chú ý',
            content: 'Thông tin chỉnh sửa chưa được lưu.\nVẫn muốn tiếp tục?',
            onOk: () => setNhanSuDraft(record),
          });
        else setNhanSuDraft(record);
      }
    },
    style: { cursor: 'pointer' },
  });

  const columns: IColumn<NhanSu.IRecordDraft>[] = [
    {
      title: 'Thời gian',
      dataIndex: 'thoi_gian_cap_nhat',
      align: 'center',
      width: 120,
      render: (val) => <p>{moment(val).format('DD/MM/YYYY')}</p>,
      onCell,
    },

    {
      title: 'Trạng thái',
      dataIndex: 'trang_thai_draft',
      align: 'center',
      width: 250,
      render: (val) => (
        <>
          <Tag
            color={
              val === 'dang_ap_dung' || val === 'duyet'
                ? 'blue'
                : val === 'khong_duyet'
                ? 'red'
                : 'yellow'
            }
          >
            {ETrangThaiDraft[val]}
          </Tag>
          {val === 'dang_ap_dung' ? (
            <Tag color="green">Đang áp dụng</Tag>
          ) : val === 'cho_xu_ly' && val ? (
            <Tag color="orange">Đã khóa</Tag>
          ) : (
            <></>
          )}
        </>
      ),
      onCell,
    },
  ];

  return (
    <Spin spinning={loading}>
      <Card>
        <h3>Số lần chỉnh sửa: {nhanSuDraftList?.length}</h3>
        <Badge color="blue" />
        Đang xử lý:{' '}
        {
          nhanSuDraftList?.filter(
            (item) =>
              item.trang_thai_draft === 'cho_xu_ly' ||
              item.trang_thai_draft === 'yeu_cau_chinh_sua',
          ).length
        }
        <br />
        <Badge color="green" />
        Đã duyệt:{' '}
        {
          nhanSuDraftList?.filter(
            (item) => item.trang_thai_draft === 'duyet' || item.trang_thai_draft === 'dang_ap_dung',
          ).length
        }
        <br />
        <Badge color="red" />
        Không duyệt:{' '}
        {nhanSuDraftList?.filter((item) => item.trang_thai_draft === 'khong_duyet').length}
      </Card>

      <Table
        style={{ marginTop: '20px' }}
        dataSource={nhanSuDraftList}
        columns={columns}
        scroll={{ y: 700 }}
        pagination={false}
      />
    </Spin>
  );
};

export default CardInfo;
