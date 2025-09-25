import { getDonByUserId } from '@/services/QuyTrinhDong/KhaiBaoQuyTrinh/khaibaoquytrinh';
import { useEffect, useState } from 'react';
import { useModel, useParams } from 'umi';
import FormQuyTrinh from './components/Form';
import View from './components/View';

const QuyTrinhView = () => {
	const { id } = useParams<{ id: string }>();
	const { current, setCurrent, setDataQuyTrinh, dataQuyTrinh, setCurrentFormKhaiBao } =
		useModel('quytrinh.khaibaoquytrinh');
	const [loadingForm, setLoadingForm] = useState<boolean>(false);

	const getData = async (ids: string) => {
		try {
			setLoadingForm(true);
			const res = await getDonByUserId(ids);
			if (res) {
				setDataQuyTrinh(res?.data?.data);
				//set data buoc hien tai la buoc cuoi cung
				setCurrent(res?.data?.data?.danhSachBuocXuLy?.[res?.data?.data?.danhSachBuocXuLy?.length - 1]);
				const arr = res?.data?.data?.quyTrinh?.danhSachFormKhaiBao;
				const obj = arr?.find(
					(item: { ma: any }) => item?.ma === res?.data?.data?.danhSachBuocXuLy?.[0]?.maFormKhaiBao,
				);
				setCurrentFormKhaiBao(obj);
			}
		} catch (e) {
			console.log(e);
		} finally {
			setLoadingForm(false);
		}
	};

	useEffect(() => {
		if (id) getData(id);
	}, [id]);

	return (
		<>
			{dataQuyTrinh && current && (
				<View
					dataQuyTrinh={dataQuyTrinh}
					current={current}
					loadingForm={loadingForm}
					modalName={'quanlykhoahoc.quytrinh.khaibaoquytrinh'}
					FormModal={() => {
						return (
							<FormQuyTrinh
								getData={() => {
									if (id) getData(id);
								}}
							/>
						);
					}}
				/>
			)}
		</>
	);
};
export default QuyTrinhView;
