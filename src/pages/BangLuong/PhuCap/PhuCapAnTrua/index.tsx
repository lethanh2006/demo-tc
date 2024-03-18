import PhuCapPage from '@/pages/BangLuong/PhuCap';
import FormThemMoi from '@/pages/BangLuong/PhuCap/PhuCapAnTrua/components/FormThemMoi';
import { ELoaiPhuCap } from '@/services/ToChucNhanSu/BangLuong/constants';

const PhuCapAnTrua = (props: { idDonVi?: string }) => {
	return (
		<>
			<PhuCapPage modalName={'tochucnhansu.phucap.phucapantrua'} Form={FormThemMoi} type={ELoaiPhuCap.AN_TRUA} idDonVi={props?.idDonVi} />
		</>
	);
};
export default PhuCapAnTrua;
