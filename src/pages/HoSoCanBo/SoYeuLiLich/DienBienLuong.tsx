import { delItem, PathNhanSu, postItem, putItem } from '@/services/HoSoCanBo/hosocanbo';
import type { IColumn } from '@/utils/interfaces';
import { useEffect } from 'react';
import { useModel } from 'umi';
import FormLuong from './components/FormLuong';
import TableLiLich from './components/TableLiLich';

const DienBienLuong = () => {
  const { quaTrinhLuong, getQuaTrinhLuongModel, nhanSuDraft } = useModel('hosocanbo');

  const fetch = async () => {
    if (nhanSuDraft) await getQuaTrinhLuongModel(nhanSuDraft?.id);
  };

  useEffect(() => {
    fetch();
  }, [nhanSuDraft?.id]);

  const onAdd = (values: NhanSu.IQuaTrinhDaoTao) =>
    postItem(PathNhanSu.DIEN_BIEN_LUONG, values).then(() => fetch());

  const onEdit = (values: NhanSu.IQuaTrinhDaoTao) =>
    putItem(PathNhanSu.DIEN_BIEN_LUONG, values).then(() => fetch());

  const onDelete = (values: NhanSu.IQuaTrinhDaoTao) =>
    delItem(PathNhanSu.DIEN_BIEN_LUONG, values).then(() => fetch());

  const columns: IColumn<any>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 60,
    },
    {
      title: 'Tháng/năm',
      dataIndex: 'thang_nam',
      align: 'center',
      width: 100,
    },
    {
      title: 'Mã số',
      dataIndex: 'ma_so',
      align: 'center',
      width: 100,
    },
    {
      title: 'Bậc lương',
      dataIndex: 'ma_ngach',
      align: 'center',
      width: 100,
    },
    {
      title: 'Hệ số lương',
      dataIndex: 'he_so_luong',
      align: 'center',
      width: 100,
    },
  ];

  return (
    <>
      <h3 style={{ textAlign: 'center' }}>DIỄN BIẾN QUÁ TRÌNH LƯƠNG CỦA VIÊN CHỨC</h3>

      <TableLiLich
        columns={columns}
        data={quaTrinhLuong}
        scroll={{ x: 500 }}
        form={FormLuong}
        onAdd={onAdd}
        onEdit={onEdit}
        onDelete={onDelete}
        mode="view"
      />
    </>
  );
};

export default DienBienLuong;
