import useInitModel from '@/hooks/useInitModel';
import type { HinhThucThanhToan } from '@/services/DanhMuc/HinhThucThanhToan/typing';

export default () => {
	const objInit = useInitModel<HinhThucThanhToan.IRecord>('kenh-thanh-toan');
	const { danhSach } = objInit;
	const defaultHinhThuc = danhSach.find((i) => i.isMacDinh) ?? danhSach?.[0];

	return {
		...objInit,
		defaultHinhThuc,
	};
};
