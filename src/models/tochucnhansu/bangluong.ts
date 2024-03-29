import useInitModel from '@/hooks/useInitModel';
import { BangLuong } from '@/services/ToChucNhanSu/BangLuong/typings';
import { checkQuyenGiamDoc, getDataBangChamCongDonViAll, getDetailData } from '@/services/DanhMuc/LoaiBangLuong';
import { useState } from 'react';
import {
	updateTrangThaiBangLuong,
	updateTrangThaiBangLuongDotHai,
	updateTrangThaiBangLuongDotMot,
	updateTrangThaiBangLuongLamThemGio,
	updateTrangThaiBangLuongTangThem,
} from '@/services/ToChucNhanSu/BangLuong/bangluong';
import type { ETrangThaiDuyetLuong } from '@/services/DanhMuc/LoaiBangLuong/constants';
import { message } from 'antd';
import { ipTaiChinh } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<BangLuong.Record>('bang-luong', undefined, undefined, ipTaiChinh);
	const [danhSachDonVi, setDanhSachDonVi] = useState<BangLuong.IDsDonVi[]>([]);
	const [recordDonVi, setRecordDonVi] = useState<BangLuong.IDsDonVi>();
	const [dataQuyen, setDataQuyen] = useState<BangLuong.PhanQuyen>();
	const [recordChamCong, setRecordChamCong] = useState<any>();
	const [dataBangLuong, setDataBangLuong] = useState<BangLuong.IThongTinBangLuong>();
	const { setLoading } = objInit;

	const handleGetDetailData = async (thang?: string, nam?: string) => {
		try {
			const res = await getDetailData(thang, nam);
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

	//phase cũ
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
				handleGetDetailData(thang, nam);
				if (getData) getData();
			}
		} catch (e) {
			console.log(e);
		}
	};

	//phase cũ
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
				handleGetDetailData(thang, nam);
				if (getData) getData();
			}
		} catch (e) {
			console.log(e);
		}
	};

	//phase cũ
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
				handleGetDetailData(thang, nam);
				if (getData) getData();
			}
		} catch (e) {
			console.log(e);
		}
	};

	const handleDuyetBangLuongDotMot = async (
		thang: any,
		nam: any,
		payload?: { trangThaiDuyet: ETrangThaiDuyetLuong; ghiChu?: string },
		messageSuccess?: string,
	) => {
		try {
			const res = await updateTrangThaiBangLuongDotMot(thang, nam, { ...payload });
			if (res) {
				message.success(messageSuccess ? messageSuccess : 'Đổi trạng thái thành công');
				handleGetDetailData(thang, nam);
			}
		} catch (e) {
			console.log(e);
		}
	};

	const handleDuyetBangLuongDotHai = async (
		thang: any,
		nam: any,
		payload?: { trangThaiDuyet: ETrangThaiDuyetLuong; ghiChu?: string },
		messageSuccess?: string,
	) => {
		try {
			const res = await updateTrangThaiBangLuongDotHai(thang, nam, { ...payload });
			if (res) {
				message.success(messageSuccess ? messageSuccess : 'Đổi trạng thái thành công');
				handleGetDetailData(thang, nam);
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
		handleDuyetBangLuongDotMot,
		handleDuyetBangLuongDotHai,
	};
};
