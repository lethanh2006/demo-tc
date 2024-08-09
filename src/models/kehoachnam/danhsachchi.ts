import useInitModel from '@/hooks/useInitModel';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { ipSlink } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<KeHoachNam.IDanhSachChi>(
		'thong-tin-chi-ke-hoach-hoat-dong',
		undefined,
		undefined,
		ipSlink,
	);

	return {
		...objInit,
	};
};
