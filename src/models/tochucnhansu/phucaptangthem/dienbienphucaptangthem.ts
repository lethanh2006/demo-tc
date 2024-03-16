import useInitModel from '@/hooks/useInitModel';
import { DienBienPhuCapTangThem } from '@/services/ToChucNhanSu/PhuCap/DienBienPhuCapTangThem/typing';
import { ipNhanSu } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<DienBienPhuCapTangThem.IRecord>(
		'dien-bien-phu-cap-tang-them',
		undefined,
		undefined,
		ipNhanSu,
	);

	return {
		...objInit,
	};
};
