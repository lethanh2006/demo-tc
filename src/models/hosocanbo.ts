import {
  cloneNhanSuDraft,
  delNhanSuDraft,
  getAllNhanSuDraft,
  getAnhHoSo,
  getDetailNhanSuDraft,
  getFileMinhChung,
  getItemDraft,
  getNhanSuByMaDinhDanh,
  lockNhanSuDraft,
  PathNhanSu,
  putNhanSuDraft,
} from '@/services/HoSoCanBo/hosocanbo';
import type { PathFileMinhChung } from '@/services/HoSoCanBo/hosocanbo';
import { b64toBlob } from '@/utils/utils';
import { Form, message } from 'antd';
import fileDownload from 'js-file-download';
import { useState } from 'react';

export default () => {
  const [nhanSuPreview, setNhanSuPreview] = useState<NhanSu.IRecordPreview>();
  const [nhanSuDraftList, setNhanSuDraftList] = useState<NhanSu.IRecordDraft[]>();
  const [nhanSuDraft, setNhanSuDraft] = useState<NhanSu.IRecordDraft>();
  const [record, setRecord] = useState<NhanSu.IRecord>();
  const [loading, setLoading] = useState<boolean>(false);
  const [editing, setEditing] = useState<boolean>(false);
  const [form] = Form.useForm();

  const [quaTrinhDaoTao, setQuaTrinhDaoTao] = useState<NhanSu.IQuaTrinhDaoTao[]>([]);
  const [quaTrinhCongTac, setQuaTrinhCongTac] = useState<NhanSu.IQuaTrinhCongTac[]>([]);
  const [giaDinhBanThan, setGiaDinhBanThan] = useState<NhanSu.IQuanHeGiaDinh[]>([]);
  const [giaDinhVoChong, setGiaDinhVoChong] = useState<NhanSu.IQuanHeGiaDinh[]>([]);
  const [quaTrinhLuong, setQuaTrinhLuong] = useState<NhanSu.IQuaTrinhLuong[]>([]);

  const getNhanSuDraftListModel = async (idNhanSu: number) => {
    await getAllNhanSuDraft(idNhanSu).then((response) => {
      const data: NhanSu.IRecordDraft[] = response.data?.data ?? [];
      if (data.length) {
        data.reverse();
        setNhanSuDraftList(data);
        setNhanSuDraft(data[0]);
      }
    });
  };

  const getNhanSuPreviewModel = async (ma_dinh_danh: string) => {
    await getNhanSuByMaDinhDanh(ma_dinh_danh)
      .then(async (response) => {
        const data: NhanSu.IRecordPreview[] = response.data?.data ?? [];
        if (data.length) {
          setNhanSuPreview(data[0]);
          await getNhanSuDraftListModel(data[0].id);
        } else message.error('Không lấy được thông tin nhân sự');
      })
      .catch((error) => console.error(error));
  };

  const getDetailNhanSuModel = async (idNhanSuDraft: number) => {
    setLoading(true);
    await getDetailNhanSuDraft(idNhanSuDraft)
      .then(async (response) => {
        const data = response.data?.data?.[0];
        const anh = await getAnhHoSo(idNhanSuDraft);
        setRecord({ ...data, anh: anh.data?.data?.[0]?.image_1920 });
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  };

  const lockNhanSuModel = async (idNhanSuDraft: number) => {
    setLoading(true);
    await lockNhanSuDraft(idNhanSuDraft)
      .then(() => {
        getNhanSuDraftListModel(nhanSuPreview?.id ?? 0);
        message.success('Đã khóa thông tin! Vui lòng chờ phê duyệt');
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  };

  const cloneNhanSuModel = async (idNhanSuDraft: number) => {
    setLoading(true);
    await cloneNhanSuDraft(idNhanSuDraft)
      .then(async () => {
        await getNhanSuDraftListModel(nhanSuPreview?.id ?? 0);
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  };

  const putNhanSuModel = async (payload: NhanSu.IRecord) => {
    setLoading(true);
    await putNhanSuDraft(payload)
      .then(() => {
        getNhanSuDraftListModel(nhanSuPreview?.id ?? 0);
        message.success('Cập nhật thông tin thành công');
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  };

  const delNhanSuModel = async (idNhanSuDraft: number) => {
    setLoading(true);
    await delNhanSuDraft({ id: idNhanSuDraft })
      .then(() => {
        getNhanSuDraftListModel(nhanSuPreview?.id ?? 0);
        message.success('Hủy bỏ bản chỉnh sửa thành công');
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  };

  ////////////////////////////
  ////////////////////////////
  const getQuaTrinhDaoTaoModel = async (idNhanSuDraft: number) => {
    await getItemDraft(PathNhanSu.LICH_SU_DAO_TAO, idNhanSuDraft).then((response) =>
      setQuaTrinhDaoTao(response.data?.data),
    );
  };

  const getQuaTrinhCongTacModel = async (idNhanSuDraft: number) => {
    await getItemDraft(PathNhanSu.LICH_SU_CONG_TAC, idNhanSuDraft).then((response) =>
      setQuaTrinhCongTac(response.data?.data),
    );
  };

  const getQuanHeGiaDinhBanThanModel = async (idNhanSuDraft: number) => {
    await getItemDraft(PathNhanSu.GIA_DINH_BAN_THAN, idNhanSuDraft).then((response) =>
      setGiaDinhBanThan(response.data?.data),
    );
  };

  const getQuanHeGiaDinhVoChongModel = async (idNhanSuDraft: number) => {
    await getItemDraft(PathNhanSu.GIA_DINH_VO_CHONG, idNhanSuDraft).then((response) =>
      setGiaDinhVoChong(response.data?.data),
    );
  };

  const getQuaTrinhLuongModel = async (idNhanSuDraft: number) => {
    await getItemDraft(PathNhanSu.DIEN_BIEN_LUONG, idNhanSuDraft).then((response) =>
      setQuaTrinhLuong(response.data?.data),
    );
  };

  const downloadFileMinhChungModel = async (path: PathFileMinhChung, id: number, name?: string) => {
    await getFileMinhChung(path, id).then((response) => {
      if (!response.data?.data[0].file_minh_chung) message.error('Không tải được file');
      // Convert from base64...
      else {
        const blob = b64toBlob(response.data?.data[0].file_minh_chung, 'application/pdf');
        if (blob) fileDownload(blob, `${name ?? 'File minh chứng'}.pdf`);
      }
    });
  };

  return {
    nhanSuPreview,
    nhanSuDraftList,
    nhanSuDraft,
    setNhanSuDraft,
    record,
    setRecord,
    loading,
    setLoading,
    editing,
    setEditing,
    quaTrinhDaoTao,
    quaTrinhCongTac,
    giaDinhBanThan,
    giaDinhVoChong,
    quaTrinhLuong,
    form,
    getNhanSuPreviewModel,
    getNhanSuDraftListModel,
    getDetailNhanSuModel,
    getQuaTrinhDaoTaoModel,
    getQuaTrinhCongTacModel,
    getQuanHeGiaDinhBanThanModel,
    getQuanHeGiaDinhVoChongModel,
    getQuaTrinhLuongModel,
    cloneNhanSuModel,
    lockNhanSuModel,
    putNhanSuModel,
    delNhanSuModel,
    downloadFileMinhChungModel,
  };
};
