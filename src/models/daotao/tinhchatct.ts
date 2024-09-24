import useInitModel from '@/hooks/useInitModel';
import { ipDaoTao } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<TinhChatChuongTrinh.IRecord>('tinh-chat-ct', undefined, undefined, ipDaoTao);

	return {
		...objInit,
	};
};
