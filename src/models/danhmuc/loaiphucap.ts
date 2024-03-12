import useInitModel from '@/hooks/useInitModel';
import { type LoaiPhuCap } from '@/services/DanhMuc/LoaiPhuCap/typing';
import {ipNhanSu} from "@/utils/ip";

export default () => {
	const objInit = useInitModel<LoaiPhuCap.IRecord>('loai-phu-cap',undefined,undefined,ipNhanSu);

	return {
		...objInit,
	};
};
