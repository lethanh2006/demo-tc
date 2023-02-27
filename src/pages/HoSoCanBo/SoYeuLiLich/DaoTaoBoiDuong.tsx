import {
  delItem,
  PathFileMinhChung,
  PathNhanSu,
  postItem,
  putFileMinhChung,
  putItem,
} from '@/services/HoSoCanBo/hosocanbo';
import type { IColumn } from '@/utils/interfaces';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import FormDaoTao from './components/FormDaoTao';
import ModalPreviewFileMinhChung from './components/ModalPreviewFileMinhChung';
import TableLiLich from './components/TableLiLich';

const DaoTaoBoiDuong = () => {
  const { quaTrinhDaoTao, getQuaTrinhDaoTaoModel, nhanSuDraft } = useModel('hosocanbo');
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [recordQuaTrinh, setRecordQuaTrinh] = useState<NhanSu.IQuaTrinhDaoTao>();

  const fetch = async () => {
    if (nhanSuDraft) await getQuaTrinhDaoTaoModel(nhanSuDraft?.id);
  };

  useEffect(() => {
    fetch();
  }, [nhanSuDraft?.id]);

  const onAdd = async (values: NhanSu.IQuaTrinhDaoTao) => {
    const { check_file_minh_chung, ...val } = values;
    const response = await postItem(PathNhanSu.LICH_SU_DAO_TAO, val);
    if (check_file_minh_chung && check_file_minh_chung !== '1') {
      const id = response.data.data;
      await putFileMinhChung(PathFileMinhChung.DAO_TAO, id, check_file_minh_chung);
    }
    fetch();
  };

  const onEdit = async (values: NhanSu.IQuaTrinhDaoTao) => {
    const { check_file_minh_chung, ...val } = values;
    await putItem(PathNhanSu.LICH_SU_DAO_TAO, val);
    if (check_file_minh_chung && check_file_minh_chung !== '1')
      await putFileMinhChung(PathFileMinhChung.DAO_TAO, values.id, check_file_minh_chung);
    fetch();
  };

  const onDelete = (values: NhanSu.IQuaTrinhDaoTao) =>
    delItem(PathNhanSu.LICH_SU_DAO_TAO, values).then(() => fetch());

  const columns: IColumn<NhanSu.IQuaTrinhDaoTao>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 60,
    },
    {
      title: 'Tên trường',
      dataIndex: 'ten_truong',
      width: 150,
    },
    {
      title: 'Chuyên ngành đào tạo, bồi dưỡng',
      dataIndex: 'chuyen_nganh',
      align: 'center',
      width: 120,
    },
    {
      title: 'Từ tháng, năm đến tháng, năm',
      render: (value, record) => (
        <>
          {record.tu_ngay ? moment(record.tu_ngay).format('MM/YYYY') : ''} -{' '}
          {record.den_ngay ? moment(record.den_ngay).format('MM/YYYY') : ''}
        </>
      ),
      align: 'center',
      width: 120,
    },
    {
      title: 'Hình thức đào tạo',
      dataIndex: 'hinh_thuc_dao_tao',
      align: 'center',
      width: 100,
    },
    {
      title: 'Văn bằng, chứng chỉ',
      dataIndex: 'trinh_do_van_bang',
      align: 'center',
      width: 100,
    },
    {
      title: 'Tập tin',
      align: 'center',
      dataIndex: 'check_file_minh_chung',
      width: 80,
      render: (val, record) =>
        val === '1' && (
          <a
            onClick={() => {
              setRecordQuaTrinh(record);
              setModalVisible(true);
            }}
          >
            Xem file
          </a>
        ),
    },
  ];

  return (
    <>
      <h3 style={{ textAlign: 'center' }}>
        ĐÀO TẠO, BỒI DƯỠNG VỀ CHUYÊN MÔN NGHIỆP VỤ, LÝ LUẬN CHÍNH TRỊ, NGOẠI NGỮ, TIN HỌC
      </h3>

      <TableLiLich
        columns={columns}
        data={quaTrinhDaoTao}
        scroll={{ x: 900 }}
        form={FormDaoTao}
        onAdd={onAdd}
        onEdit={onEdit}
        onDelete={onDelete}
      />

      <ModalPreviewFileMinhChung
        path={PathFileMinhChung.DAO_TAO}
        fileName={'File ' + recordQuaTrinh?.ten_truong}
        id={recordQuaTrinh?.id ?? 0}
        setVisible={setModalVisible}
        visible={modalVisible}
      />
    </>
  );
};

export default DaoTaoBoiDuong;
