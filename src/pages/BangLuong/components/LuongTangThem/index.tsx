import BangLuongPage from "@/pages/BangLuong";
import {ELoaiBangLuong} from "@/services/ToChucNhanSu/BangLuong/constants";

const LuongTangThem = () => {
  return(
    <>
      <BangLuongPage type={ELoaiBangLuong.LUONG_TANG_THEM}/>

    </>
  )
}
export default LuongTangThem;
