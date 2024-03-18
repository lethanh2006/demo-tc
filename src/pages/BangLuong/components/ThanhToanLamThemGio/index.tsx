import BangLuongPage from '@/pages/BangLuong';
import {ELoaiBangLuong} from "@/services/ToChucNhanSu/BangLuong/constants";

const ThanhToanLamThemGio = () => {
	return (
		<>
			<BangLuongPage type={ELoaiBangLuong.LAM_THEM_GIO}/>
		</>
	);
};
export default ThanhToanLamThemGio;
