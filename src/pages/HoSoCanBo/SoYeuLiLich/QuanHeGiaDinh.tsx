import { delItem, PathNhanSu, postItem, putItem } from '@/services/HoSoCanBo/hosocanbo';
import type { IColumn } from '@/utils/interfaces';
import { useEffect } from 'react';
import { useModel } from 'umi';
import FormGiaDinh from './components/FormGiaDinh';
import TableLiLich from './components/TableLiLich';

const QuanHeGiaDinh = () => {
  const {
    giaDinhBanThan,
    giaDinhVoChong,
    getQuanHeGiaDinhBanThanModel,
    getQuanHeGiaDinhVoChongModel,
    nhanSuDraft,
  } = useModel('hosocanbo');

  const fetch = async () => {
    if (nhanSuDraft) {
      await getQuanHeGiaDinhBanThanModel(nhanSuDraft.id);
      await getQuanHeGiaDinhVoChongModel(nhanSuDraft.id);
    }
  };

  useEffect(() => {
    fetch();
  }, [nhanSuDraft?.id]);

  const onAdd = (values: NhanSu.IQuaTrinhDaoTao) =>
    postItem(PathNhanSu.GIA_DINH_BAN_THAN, values).then(() => fetch());

  const onEdit = (values: NhanSu.IQuaTrinhDaoTao) =>
    putItem(PathNhanSu.GIA_DINH_BAN_THAN, values).then(() => fetch());

  const onDelete = (values: NhanSu.IQuaTrinhDaoTao) =>
    delItem(PathNhanSu.GIA_DINH_BAN_THAN, values).then(() => fetch());

  const onAdd1 = (values: NhanSu.IQuaTrinhDaoTao) =>
    postItem(PathNhanSu.GIA_DINH_VO_CHONG, values).then(() => fetch());

  const onEdit1 = (values: NhanSu.IQuaTrinhDaoTao) =>
    putItem(PathNhanSu.GIA_DINH_VO_CHONG, values).then(() => fetch());

  const onDelete1 = (values: NhanSu.IQuaTrinhDaoTao) =>
    delItem(PathNhanSu.GIA_DINH_VO_CHONG, values).then(() => fetch());

  const columns: IColumn<any>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 60,
    },
    {
      title: 'Mối quan hệ',
      dataIndex: 'moi_quan_he',
      align: 'center',
      width: 80,
    },
    {
      title: 'Họ và tên',
      dataIndex: 'ho_va_ten',
      width: 120,
    },
    {
      title: 'Năm sinh',
      dataIndex: 'nam_sinh',
      align: 'center',
      width: 80,
    },
    {
      title: 'Thông tin chi tiết',
      dataIndex: 'thong_tin',
      width: 400,
    },
  ];

  return (
    <>
      <h3 style={{ textAlign: 'center' }}>QUAN HỆ GIA ĐÌNH</h3>

      <h4>a. Về bản thân: Cha, Mẹ, Vợ (hoặc chồng), các con, anh chị em ruột</h4>
      <TableLiLich
        columns={[...columns]}
        data={giaDinhBanThan}
        scroll={{ x: 800 }}
        form={FormGiaDinh}
        onAdd={onAdd}
        onEdit={onEdit}
        onDelete={onDelete}
      />

      <br />
      <h4>b. Về bên vợ (hoặc chồng): Cha, Mẹ, anh chị em ruột</h4>
      <TableLiLich
        columns={[...columns]}
        data={giaDinhVoChong}
        scroll={{ x: 800 }}
        form={FormGiaDinh}
        onAdd={onAdd1}
        onEdit={onEdit1}
        onDelete={onDelete1}
      />
    </>
  );
};
export default QuanHeGiaDinh;
