import PhuCapPage from "@/pages/BangLuong/PhuCap";
import FormThemMoi from "@/pages/BangLuong/PhuCap/PhuCapTangThem/components/FormThemMoi";
import {ELoaiPhuCap} from "@/services/ToChucNhanSu/BangLuong/constants";

const PhuCapTangThem = () => {
  return(
    <>

      <PhuCapPage modalName={'tochucnhansu.phucap.phucaptangthem'} Form={FormThemMoi} type={ELoaiPhuCap.TANG_THEM} />
    </>
  )
}
export default PhuCapTangThem;
