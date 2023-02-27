import { useModel } from 'umi';
import FormCauHinhBieuMauTracNghiem from '@/pages/BieuMau/TracNghiem/components/FormCauHinhBieuMau';
import FormCauHinhBieuMauKhaoSat from './FormCauHinhBieuMau';
import FormThongTinChung from './FormThongTinChung';
import { useEffect, useState } from 'react';
import { ELoaiBieuMau } from '@/utils/constants';

const Form = () => {
  const { current, setCurrent, record } = useModel('bieumau');
  const [loaiBieuMau, setLoaiBieuMau] = useState<ELoaiBieuMau>(
    record?.loai ?? ELoaiBieuMau.KHAO_SAT,
  );
  useEffect(() => {
    setCurrent(0);
  }, []);

  return (
    <>
      <div>
        {current === 0 && (
          <FormThongTinChung loaiBieuMau={loaiBieuMau} setLoaiBieuMau={setLoaiBieuMau} />
        )}
        {current === 1 && (
          <>
            {loaiBieuMau === ELoaiBieuMau.TRAC_NGHIEM ? (
              <FormCauHinhBieuMauTracNghiem />
            ) : (
              <FormCauHinhBieuMauKhaoSat />
            )}
          </>
        )}
      </div>
    </>
  );
};

export default Form;
