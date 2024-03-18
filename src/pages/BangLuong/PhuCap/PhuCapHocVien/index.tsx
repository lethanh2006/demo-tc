import PhuCapPage from "@/pages/BangLuong/PhuCap";
import FormThemMoi from "@/pages/BangLuong/PhuCap/PhuCapHocVien/components/FormThemMoi";
import {ELoaiPhuCap} from "@/services/ToChucNhanSu/BangLuong/constants";

const PhuCapHocVien = (props: { idDonVi?: string }) => {
  return(
    <>
      <PhuCapPage modalName={'tochucnhansu.phucap.phucaphocvien'} Form={FormThemMoi} type={ELoaiPhuCap.HOC_VIEN} idDonVi={props?.idDonVi}/>
    </>
  )
}
export default PhuCapHocVien
