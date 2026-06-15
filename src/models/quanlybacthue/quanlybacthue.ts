import useInitModel from '@/hooks/useInitModel';

export default () => {
	const objInit = useInitModel<QuanLyBieuThue.IRecord>('khung-thue-ap-dung');

	return {
		...objInit,
	};
};
