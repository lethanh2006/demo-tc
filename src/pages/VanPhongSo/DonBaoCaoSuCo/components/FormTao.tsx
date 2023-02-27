import FormBieuMau from '@/pages/DichVuMotCuaV2/components/FormBieuMau';
import { DichVuMotCuaV2 } from '@/services/DichVuMotCuaV2/typing';
import { MaDichVuVps } from '@/utils/constants';
import { useModel } from 'umi';

const FormTao = () => {
  const { danhSach } = useModel('dichvumotcuav2');
  console.log('🚀 ~ file: FormTao.tsx:7 ~ FormTao ~ danhSach', danhSach);
  const { initialState } = useModel('@@initialState');
  // let record = danhSach?.find((item) => item?.maDichVu == 'BAO_CAO_SU_CO');
  const record = danhSach?.find((item) => item?.maDichVu == MaDichVuVps.BAO_CAO_SU_CO);
  return (
    <>
      <FormBieuMau
        type="muonCsvc"
        // isMuonPhongHop={true}
        isBaoCaoSuCo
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
