import useInitModel from '@/hooks/useInitModel';
import {BangLuong, IDsDonVi} from '@/services/ToChucNhanSu/BangLuong/typings';
import { checkQuyenGiamDoc, getDataBangChamCongDonViAll, getDetailData } from '@/services/DanhMuc/LoaiBangLuong';
import { useState } from 'react';
import {
	updateTrangThaiBangLuong,
	updateTrangThaiBangLuongLamThemGio,
	updateTrangThaiBangLuongTangThem,
} from '@/services/ToChucNhanSu/BangLuong/bangluong';
import { ETrangThaiDuyetLuong, } from '@/services/DanhMuc/LoaiBangLuong/constants';
import { message } from 'antd';
import { ipTaiChinh } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<BangLuong.Record>('bang-luong', undefined, undefined, ipTaiChinh);
	const [danhSachDonVi, setDanhSachDonVi] = useState<BangLuong.IDsDonVi[]>([]);
	const [recordDonVi, setRecordDonVi] = useState<BangLuong.IDsDonVi>();
	const [dataQuyen, setDataQuyen] = useState<BangLuong.PhanQuyen>();
	const [recordChamCong, setRecordChamCong] = useState<any>();
	const [dataBangLuong, setDataBangLuong] = useState<BangLuong.IDsDonVi>();
	const { setLoading } = objInit;

	const handleGetDetailData = async (idDonVi: string, thang?: string, nam?: string) => {
		try {
			const res = await getDetailData(idDonVi, thang, nam);
			if (res) {
				setDataBangLuong(res?.data?.data);
			}
		} catch (e) {
			console.log(e);
		}
	};

	const getDataDonVi = async (thang: number, nam: number) => {
		try {
			setLoading(true);
			const res = await getDataBangChamCongDonViAll(thang, nam);
			if (res) {
				setDanhSachDonVi(res?.data?.data);
			}
		} catch (e) {
			console.log(e);
		} finally {
			setLoading(false);
		}
	};

	const getChiTietBangChamCongModel = async (ssoId: string, thang: number, nam: number) => {
		try {
			// setLoading(true);
			// const res = await getChiTietBangChamCong(ssoId, thang, nam);
			// if (res) {
			//   setDataChamCong(res?.data?.data);
			// }
		} catch (e) {
			console.log(e);
		} finally {
			setLoading(false);
		}
	};

	const handleCheckQuyenGiamDoc = async () => {
		try {
			const res = await checkQuyenGiamDoc();
			if (res) {
				setDataQuyen(res?.data?.data);
			}
		} catch (e) {
			console.log(e);
		}
	};

	const handleUpdateTrangThaiBangLuong = async (
		idDonVi: string,
		thang: any,
		nam: any,
		trangThai: ETrangThaiDuyetLuong,
		ghiChu?: string,
		messageSuccess?: string,
		getData?: () => void,
	) => {
		try {
			const payloadSend = { trangThaiDuyet: trangThai, ghiChu: ghiChu };

			const res = await updateTrangThaiBangLuong(idDonVi, thang, nam, { ...payloadSend });
			if (res) {
				message.success(messageSuccess ? messageSuccess : 'Đổi trạng thái thành công');
				handleGetDetailData(idDonVi, thang, nam);
				if (getData) getData();
			}
		} catch (e) {
			console.log(e);
		}
	};
	const handleUpdateTrangThaiBangLuongLamThemGio = async (
		idDonVi: string,
		thang: any,
		nam: any,
		trangThai: ETrangThaiDuyetLuong,
		ghiChu?: string,
		messageSuccess?: string,
		getData?: () => void,
	) => {
		try {
			const payloadSend = { trangThaiDuyetLamThem: trangThai, ghiChuLamThemGio: ghiChu };
			const res = await updateTrangThaiBangLuongLamThemGio(idDonVi, thang, nam, { ...payloadSend });
			if (res) {
				message.success(messageSuccess ? messageSuccess : 'Đổi trạng thái thành công');
				handleGetDetailData(idDonVi, thang, nam);
				if (getData) getData();
			}
		} catch (e) {
			console.log(e);
		}
	};
	const handleUpdateTrangThaiBangLuongTangThem = async (
		idDonVi: string,
		thang: any,
		nam: any,
		trangThai: ETrangThaiDuyetLuong,
		ghiChu?: string,
		messageSuccess?: string,
		getData?: () => void,
	) => {
		try {
			const res = await updateTrangThaiBangLuongTangThem(idDonVi, thang, nam, {
				trangThaiDuyetDotHai: trangThai,
        ghiChuLuongDotHai: ghiChu,
			});
			if (res) {
				message.success(messageSuccess ? messageSuccess : 'Đổi trạng thái thành công');
				handleGetDetailData(idDonVi, thang, nam);
				if (getData) getData();
			}
		} catch (e) {
			console.log(e);
		}
	};

	return {
		...objInit,
		getDataDonVi,
		danhSachDonVi,
		getChiTietBangChamCongModel,
		recordChamCong,
		setRecordChamCong,
		dataQuyen,
		setDataQuyen,
		handleCheckQuyenGiamDoc,
		handleUpdateTrangThaiBangLuong,
		handleGetDetailData,
		setDataBangLuong,
		dataBangLuong,
		recordDonVi,
		setRecordDonVi,
		handleUpdateTrangThaiBangLuongTangThem,
		handleUpdateTrangThaiBangLuongLamThemGio,
	};
};
