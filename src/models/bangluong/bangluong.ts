import useInitModel from '@/hooks/useInitModel';
import { BangLuong } from '@/services/BangLuong/typings';
import { useState } from 'react';

export default () => {
  const objInit = useInitModel<BangLuong.Record>('bang-cham-cong');
  const [danhSachDonVi, setDanhSachDonVi] = useState<BangLuong.Record[]>([]);
  const [dataChamCong, setDataChamCong] = useState<any[]>([]);
  const [recordChamCong, setRecordChamCong] = useState<any>();
  const { setLoading } = objInit;
  const getDataDonVi = async (thang: number, nam: number) => {
    try {
      // setLoading(true);
      // const res = await getDataBangChamCongDonViAll(thang, nam);
      // if (res) {
      //   setDanhSachDonVi(res?.data?.data);
      // }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };
  const getChiTietBangChamCongModel = async (ssoId: string, thang: number, nam: number) => {
    try {
      // setLoading(true);
      // const res = await getChiTietBangChamCong(ssoId, thang, nam);
      // if (res) {
      //   setDataChamCong(res?.data?.data);
      // }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };
  return {
    ...objInit,
    getDataDonVi,
    danhSachDonVi,
    dataChamCong,
    getChiTietBangChamCongModel,
    recordChamCong,
    setRecordChamCong,
  };
};
