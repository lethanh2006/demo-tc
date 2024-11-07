import { EOperatorType } from '@/components/Table/constant';
import useInitModel from '@/hooks/useInitModel';
import { ETrangThaiHocSv } from '@/services/DaoTao/constant';
import type { SinhVien } from '@/services/DaoTao/SinhVien/typing';
import { ipDaoTao } from '@/utils/ip';
import type { AxiosResponse } from 'axios';
import _ from 'lodash';

export default () => {
	const objInit = useInitModel<SinhVien.IRecord>('sinh-vien', undefined, undefined, ipDaoTao, undefined, [
		{ field: 'trangThaiHoc', operator: EOperatorType.INCLUDE, values: [ETrangThaiHocSv.DANG_HOC] },
	]);
	const { setLoading, setDanhSach, getService } = objInit;

	const searchSinhVienModel = async (keyword: string): Promise<SinhVien.IRecord[]> => {
		setLoading(true);
		try {
			const payloads = [
				{
					page: 1,
					limit: 20,
					filters: [{ active: true, field: 'ma', values: [keyword], operator: EOperatorType.CONTAIN }],
				},
				{
					page: 1,
					limit: 20,
					filters: [{ active: true, field: 'ten', values: [keyword], operator: EOperatorType.CONTAIN }],
				},
			];
			const responses = await Promise.allSettled(payloads.map((payload) => getService(payload, 'page')));
			const data = (
				responses.filter((item) => item.status === 'fulfilled') as PromiseFulfilledResult<AxiosResponse<any>>[]
			).map((item) => item.value.data?.data?.result);
			const flatData: SinhVien.IRecord[] = data.flat();
			const uniqData = _.uniqBy(flatData, (item) => item.ssoId);
			setDanhSach(uniqData);

			return uniqData;
		} catch (er) {
			return Promise.reject(er);
		} finally {
			setLoading(false);
		}
	};

	return {
		...objInit,
		searchSinhVienModel,
	};
};
