import PhuCapPage from "@/pages/BangLuong/PhuCap";
import FormThemMoi from "@/pages/BangLuong/PhuCap/PhuCapKhoan/components/FormThemMoi";
import {ELoaiPhuCap} from "@/services/ToChucNhanSu/BangLuong/constants";

const PhuCapKhoan = (props: { idDonVi?: string }) => {
  return(
    <>
      <PhuCapPage modalName={'tochucnhansu.phucap.phucapkhoan'} Form={FormThemMoi} type={ELoaiPhuCap.QUY_CHE} idDonVi={props?.idDonVi}/>
    </>
  )
}
export default PhuCapKhoan
