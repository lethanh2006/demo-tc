import useInitModel from '@/hooks/useInitModel';
import { DotQuyTrinh } from '@/services/QuyTrinhDong/DotQuyTrinh/typing';
import {ipSlink} from "@/utils/ip";

export default () => {
	const objInit = useInitModel<DotQuyTrinh.IRecord>('dot-quy-trinh-dong',undefined,undefined,ipSlink);

	return {
		...objInit,
	};
};
