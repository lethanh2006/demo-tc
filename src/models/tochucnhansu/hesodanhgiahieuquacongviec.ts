import useInitModel from '@/hooks/useInitModel';
import {ipNhanSu} from "@/utils/ip";

export default () => {
	const objInit = useInitModel<HeSoDanhGiaHieuQuaCongViec.IRecord>('he-so-danh-gia-ket-qua-hieu-qua-cong-viec',undefined,undefined,ipNhanSu);

	return {
		...objInit,
	};
};
