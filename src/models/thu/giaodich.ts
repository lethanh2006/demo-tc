import useInitModel from '@/hooks/useInitModel';
import {
	chuyenVienThanhToan,
	getConfigMomo,
	getSoDuViSinhVien,
	huyGiaoDich,
	phatHanhHoaDon,
	postAcceptRefund,
	postGachNo,
	postThanhToanFull,
	postThongTinMomo,
	thongKeSoLuongGiaoDich,
	thongKeSoLuongGiaoDichNganHang,
	thongKeTheoHinhThucThanhToan,
} from '@/services/TaiChinh/Thu/GiaoDich';
import type { GiaoDich } from '@/services/TaiChinh/Thu/GiaoDich/typing';
import { ETransactionPaymentType } from '@/services/TaiChinh/constant';
import { message } from 'antd';
import { useState } from 'react';

export default () => {
	const objInit = useInitModel<GiaoDich.IRecord>('transaction');
	const [soDuVi, setSoDuVi] = useState<number>(0);
	const [dataThongKe, setDataThongKe] = useState<GiaoDich.IThongKeHinhThucThanhToan[]>([]);
	const [dataTongTienGiaoDich, setDataTongTienGiaoDich] = useState<GiaoDich.IThongKeGiaoDich[]>([]);
	const [dataTongTienNganHang, setDataTongTienNganHang] = useState<GiaoDich.IThongKeNganHang[]>([]);
	const [paymentType, setPaymentType] = useState<ETransactionPaymentType>(ETransactionPaymentType.BANK);
	const [momoConfig, setMomoConfig] = useState<GiaoDich.TMomoConfig>();
	const { setLoading, setFormSubmiting, formSubmiting } = objInit;

	const getSoDuViSinhVienModel = async (ssoId: string, idDotThu?: string): Promise<number> => {
		setLoading(true);
		try {
			const res = await getSoDuViSinhVien(ssoId, idDotThu);
			setSoDuVi(res.data?.data ?? 0);
			return res.data?.data ?? 0;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setLoading(false);
		}
	};

	const chuyenVienThanhToanModel = async (
		payLoad: Partial<GiaoDich.TChuyenVienThanhToan>,
		asUser?: boolean,
	): Promise<GiaoDich.TThanhToanResponse> => {
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const res = await chuyenVienThanhToan(payLoad, asUser);
			message.success('Lưu thành công');
			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setFormSubmiting(false);
		}
	};

	const thongKeGiaoDichdModel = async (
		payload?: { condition?: any; filters?: string[] },
		config?: { dataPartitionCode?: string },
	) => {
		setLoading(true);
		try {
			const res = await thongKeTheoHinhThucThanhToan(
				payload,
				config?.dataPartitionCode ? { 'x-data-partition-code': config.dataPartitionCode } : undefined,
			);
			setDataThongKe(res?.data?.data ?? []);
		} catch {
		} finally {
			setLoading(false);
		}
	};

	const thongKeSoLuongGiaoDichNganHangModel = async (
		idDotThu: string,
		payload?: { condition?: any; filters?: string[] },
		config?: { dataPartitionCode?: string },
	) => {
		setLoading(true);
		try {
			const res = await thongKeSoLuongGiaoDichNganHang(
				idDotThu,
				payload,
				config?.dataPartitionCode ? { 'x-data-partition-code': config.dataPartitionCode } : undefined,
			);
			setDataTongTienNganHang(res?.data?.data ?? []);
		} catch {
		} finally {
			setLoading(false);
		}
	};

	const thongKeSoLuongGiaoDichModel = async (
		type: 'ngay' | 'thang' | 'nam',
		payload?: { condition?: { idDotThu?: string; startDate?: any; endDate?: any; dataPartitionCode?: string } },
		config?: { dataPartitionCode?: string },
	) => {
		setLoading(true);
		try {
			const res = await thongKeSoLuongGiaoDich(
				type,
				payload,
				config?.dataPartitionCode ? { 'x-data-partition-code': config.dataPartitionCode } : undefined,
			);
			setDataTongTienGiaoDich(res?.data?.data ?? []);
		} catch {
		} finally {
			setLoading(false);
		}
	};

	const getMomoConfigModel = async (): Promise<GiaoDich.TMomoConfig> => {
		setLoading(true);
		try {
			const res = await getConfigMomo();
			setMomoConfig(res.data?.data);

			return res.data?.data;
		} catch (er) {
			return Promise.reject(er);
		} finally {
			setLoading(false);
		}
	};

	const thanhToanMomoModel = async (transactionIdentityCode: string): Promise<GiaoDich.TMomoResponse> => {
		if (!transactionIdentityCode) return Promise.reject('Invalid transaction identity code');
		setLoading(true);
		try {
			const res = await postThongTinMomo({
				identityCode: transactionIdentityCode,
				redirectUrl: window.location.origin + window.location.pathname,
			});
			const info: GiaoDich.TMomoResponse = res.data?.data;
			if (info.payUrl) window.location.href = info.payUrl;

			return info;
		} catch (er) {
			return Promise.reject(er);
		} finally {
			setLoading(false);
		}
	};

	const huyGiaoDichModel = async (
		transactionId: string,
		payLoad: Partial<GiaoDich.IRecord>,
	): Promise<GiaoDich.IRecord> => {
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const res = await huyGiaoDich(transactionId, payLoad);
			message.success('Hủy thành công');
			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setFormSubmiting(false);
		}
	};

	const xacNhanHoanTienModel = async (payload: { identityCodeList: string[]; ghiChu?: string }): Promise<unknown> => {
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const res = await postAcceptRefund(payload);
			message.success('Hoàn tiền thành công');
			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setFormSubmiting(false);
		}
	};

	const thanhToanTuDongModel = async (payload: { billIdentityCode: string[] }): Promise<unknown> => {
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const res = await postThanhToanFull(payload);
			message.success('Cập nhật thành công');
			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setFormSubmiting(false);
		}
	};

	const chuyenVienGachNoModel = async (
		payload: GiaoDich.TAdminPayBill | GiaoDich.TAdminPayBill[],
		getData?: () => void,
	): Promise<unknown> => {
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const res = await postGachNo(payload);
			message.success('Cập nhật thành công');
			if (getData) getData();
			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setFormSubmiting(false);
		}
	};

	const phatHanhHoaDonModel = async (
		payload: {
			ngay: string;
			listId: string[] | null;
		},
		isNhap: boolean,

		//Truyền vào khi isNhap = false
		isHuyPhatHanh?: boolean,

		getData?: () => void,
	): Promise<unknown> => {
		if (formSubmiting) return Promise.reject('form submiting');
		setFormSubmiting(true);

		try {
			const finalPayload = isNhap ? payload : { ...payload, xuat: isHuyPhatHanh ? false : true };

			const res = await phatHanhHoaDon(finalPayload, isNhap);
			message.success('Cập nhật thành công');
			if (getData) getData();
			return res.data?.data;
		} catch (err) {
			return Promise.reject(err);
		} finally {
			setFormSubmiting(false);
		}
	};

	return {
		...objInit,
		getSoDuViSinhVienModel,
		soDuVi,
		chuyenVienThanhToanModel,
		dataThongKe,
		thongKeGiaoDichdModel,
		thongKeSoLuongGiaoDichModel,
		dataTongTienGiaoDich,
		paymentType,
		setPaymentType,
		momoConfig,
		setMomoConfig,
		getMomoConfigModel,
		thanhToanMomoModel,
		huyGiaoDichModel,
		xacNhanHoanTienModel,
		thanhToanTuDongModel,
		chuyenVienGachNoModel,
		phatHanhHoaDonModel,
		thongKeSoLuongGiaoDichNganHangModel,
		dataTongTienNganHang,
	};
};
