import BangLuongPage from '@/pages/BangLuong';
import {ELoaiBangLuong} from "@/services/ToChucNhanSu/BangLuong/constants";

const LuongCoBan = () => {
	return (
		<>
			<BangLuongPage type={ELoaiBangLuong.LUONG_CO_BAN}/>
		</>
	);
};
export default LuongCoBan;
