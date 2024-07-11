import useInitModel from '@/hooks/useInitModel';

export default () => {
	const objInit = useInitModel<DotThuTruocHocPhi.IRecord>('dot-thu-truoc-hoc-phi');

	return {
		...objInit,
	};
};
