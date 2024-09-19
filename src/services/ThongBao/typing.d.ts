import { type EVaiTroBieuMau } from '../TienIch/constant';
import type { ENotificationSource, ESourceTypeNotification, NotificationType } from './constant';
import { type EReceiverType } from './constant';

declare module ThongBao {
	export interface IRecord {
		_id: string;
		title: string;
		senderName: string;
		sender?: string;
		type?: NotificationType;
		description?: string;
		content?: string;
		imageUrl?: string;

		filter?: {
			roles: EVaiTroBieuMau[];
			idKhoaSinhVien: string;
			idKhoa: string;
			idNganh: string;
			idLopHanhChinh: string;
			idLopTinChi: string;
		};
		receiverType: EReceiverType;
		users?: string[];

		// oneSignalData?: any;
		taiLieuDinhKem?: string[];
		createdAt: string; // '2023-06-27T07:47:29.693Z';
		read: boolean;

		sourceType?: ESourceTypeNotification;
		targetType?: ESourceTypeNotification;
		notificationInternal: boolean;
		thoiGianHieuLuc: Date;

		metadata?: TNotificationSource;
	}

	export interface IUser {
		ssoId: string;
		code: string;
		// firstname: string;
		// lastname: string;
		fullname: string;
		username: string;
		email: string;
		email365: string;
		maKhoaSinhVien: string;
		maNganh: string;
		vaiTro?: EVaiTroBieuMau;
		tenLopHanhChinh?: string;
		trangThaiSinhVien?: string;
		tenKhoaSinhVien?: string;
		tenNganh?: string;

		danToc?: string;
		maDonVi?: string;
		tenDonVi?: string;
		idDonVi?: string;
		trangThaiLamViec?: string;
		gioiTinh?: string;
	}

	export type TReceiver = {
		ssoId: string;
		username: string;
		fullname: string;
		read?: boolean;
	};

	export type TNotificationSource = {
		entityId?: string;
		entitySource?: ENotificationSource;
		pathWeb?: string;
		phanHe?: ESourceTypeNotification;
	} & Record<string, any>;
}
