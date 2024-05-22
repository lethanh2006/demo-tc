import useInitModel from '@/hooks/useInitModel';
import { ipTaiChinh } from '@/utils/ip';
import { QuyetToan } from '@/services/ToChucNhanSu/BangLuong/QuyetToan/typing';
import { ETrangThaiDuyetLuong } from '@/services/DanhMuc/LoaiBangLuong/constants';
import { message } from 'antd';
import { handleGetTrangThaiQuyTrinh, updateTrangThaiQuyetToan } from '@/services/ToChucNhanSu/BangLuong/QuyetToan';
import { useState } from 'react';

export default () => {
	const objInit = useInitModel<QuyetToan.IRecord>('thong-tin-quyet-toan', undefined, undefined, ipTaiChinh);
	const [dataTrangThai, setDataTrangThai] = useState<QuyetToan.IRecordTrangThai>();

	const handleGetQuyTrinh = async (nam: number) => {
		try {
			const res = await handleGetTrangThaiQuyTrinh(nam);
			if (res) {
				setDataTrangThai(res?.data?.data);
			}
		} catch (e) {
			console.log(e);
		}
	};

	const handleDuyetBangQuyetToan = async (
		nam: any,
		payload?: { trangThaiDuyet: ETrangThaiDuyetLuong; ghiChu?: string },
		messageSuccess?: string,
		getData?: () => void,
	) => {
		try {
			const res = await updateTrangThaiQuyetToan(nam, { ...payload });
			if (res) {
				message.success(messageSuccess ? messageSuccess : 'Đổi trạng thái thành công');
				if (getData) getData();
				handleGetQuyTrinh(nam);
			}
		} catch (e) {
			console.log(e);
		}
	};



	return {
		...objInit,
		handleDuyetBangQuyetToan,
		handleGetQuyTrinh,
		dataTrangThai,
	};
};
