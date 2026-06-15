import useInitModel from '@/hooks/useInitModel';

export default () => {
	const objInit = useInitModel<DanhMucBieuThue.IRecord>('khung-thue-ap-dung');

	return {
		...objInit,
	};
};
