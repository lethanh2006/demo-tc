import TableBase from '@/components/Table';
import TagUrl from '@/components/TagUrl';
import type { HoiDong } from '@/services/QuanLyKhoaHocV2/HoiDong/typings';
import type { EPhaseDeTaiKHCN } from '@/utils/constants';
import { EThaoTacDeTai, MapKeyFieldNamePhaseDeTai } from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { useModel } from 'umi';

const TableNhanXet = (props: { phase: EPhaseDeTaiKHCN }) => {
  const { phase } = props;

  const {
    giangVienGetNhanXetDeTaiModel,
    pageNhanXet,
    limitNhanXet,
    conditionNhanXet,
    loading,
    setDanhSachNhanXet,
    canBoGetAllNhanXetModel,
  } = useModel('hoidongkhcn');
  const { record, typeXuLy } = useModel('detaikhcn');

  const getData = () => {
    const idHoiDong = record?.[MapKeyFieldNamePhaseDeTai[phase]]?.hoiDongId;
    if (idHoiDong) {
      if (typeXuLy === EThaoTacDeTai.CAP_NHAT_KET_QUA_HOP)
        canBoGetAllNhanXetModel(idHoiDong, record._id);
      else giangVienGetNhanXetDeTaiModel(idHoiDong, record._id);
    } else setDanhSachNhanXet([]);
  };

  const columns: IColumn<HoiDong.NhanXetHoiDong>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
    },
    {
      title: 'Họ tên',
      dataIndex: ['thanhVienNhanXet', 'ten'],
      width: 150,
    },
    {
      title: 'Chức vụ',
      dataIndex: ['thanhVienNhanXet', 'chucVuHoiDong'],
      width: 150,
      align: 'center',
    },
    {
      title: 'Biên bản nhận xét',
      dataIndex: 'urlBienBan',
      align: 'center',
      width: 140,
      render: (val) => <TagUrl data={val ? [val] : []} />,
    },
    {
      title: 'Ghi chú',
      dataIndex: 'nhanXet',
      align: 'center',
      // width: 200,
      render: (val) => <div dangerouslySetInnerHTML={{ __html: val }} />,
    },
  ];

  return (
    <TableBase
      hideTotal
      otherProps={{ size: 'small', scroll: { x: 800 } }}
      hideCard
      columns={columns}
      newName="NhanXet"
      modelName="hoidongkhcn"
      dataState="danhSachNhanXet"
      loading={loading}
      getData={getData}
      dependencies={[pageNhanXet, limitNhanXet, conditionNhanXet, record?._id, props.phase]}
    />
  );
};

export default TableNhanXet;
