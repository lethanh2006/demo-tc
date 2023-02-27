import FormBieuMau from '@/pages/DichVuMotCuaV2/components/FormBieuMau';
import { DichVuMotCuaV2 } from '@/services/DichVuMotCuaV2/typing';
import { useModel } from 'umi';

const FormTao = () => {
  const { danhSach } = useModel('dichvumotcuav2');
  const { initialState } = useModel('@@initialState');
  let record = danhSach?.find((item) => item?.maDichVu == 'MUON_PHONG_HOC');
  return (
    <>
      <FormBieuMau
        type="muonCsvc"
        isMuonPhongHop={true}
        infoNguoiTaoDon={initialState?.currentUser}
        record={
          {
            thongTinDichVu: { ...record },
          } as DichVuMotCuaV2.Don
        }
      />
    </>
  );
};

export default FormTao;
