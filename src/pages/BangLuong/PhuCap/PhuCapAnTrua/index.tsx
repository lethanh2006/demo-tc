import PhuCapPage from '@/pages/BangLuong/PhuCap';
import FormThemMoi from '@/pages/BangLuong/PhuCap/PhuCapAnTrua/components/FormThemMoi';
import { ELoaiPhuCap } from '@/services/ToChucNhanSu/BangLuong/constants';

const PhuCapAnTrua = () => {
	return (
		<>
			<PhuCapPage modalName={'tochucnhansu.phucap.phucapantrua'} Form={FormThemMoi} type={ELoaiPhuCap.AN_TRUA} />
		</>
	);
};
export default PhuCapAnTrua;
