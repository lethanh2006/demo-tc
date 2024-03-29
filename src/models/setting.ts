import useInitModel from '@/hooks/useInitModel';
import { useState } from 'react';

export default () => {
	const objInit = useInitModel<Setting.IRecord>('setting');

	const [dataCauHinhQuyTrinhThanhToan, setDataCauHinhQuyTrinhThanhToan] = useState<Setting.IRecordDataCauHinh[]>([]);
	const [recordCauHinhQuyTrinhThanhToan, setRecordCauHinhQuyTrinhThanhToan] = useState<Setting.IRecordDataCauHinh>();
	const [visibleCauHinhQuyTrinhThanhToan, setVisibleCauHinhQuyTrinhThanhToan] = useState<boolean>(false);
	const [editCauHinhQuyTrinhThanhToan, setEditCauHinhQuyTrinhThanhToan] = useState<boolean>(false);

	return {
		...objInit,
		dataCauHinhQuyTrinhThanhToan,
		recordCauHinhQuyTrinhThanhToan,
		visibleCauHinhQuyTrinhThanhToan,
		setDataCauHinhQuyTrinhThanhToan,
		setRecordCauHinhQuyTrinhThanhToan,
		setVisibleCauHinhQuyTrinhThanhToan,editCauHinhQuyTrinhThanhToan,setEditCauHinhQuyTrinhThanhToan
	};
};
