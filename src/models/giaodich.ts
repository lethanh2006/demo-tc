import useInitModel from '@/hooks/useInitModel';

export default () => {
	const objInit = useInitModel<any>('chi-tiet-thu/giao-dich');
	return {
		...objInit,
	};
};
