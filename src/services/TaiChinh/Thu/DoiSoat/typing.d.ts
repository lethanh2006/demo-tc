declare module DoiSoatThanhToan {
	export interface IBalance {
		userSsoId: string;
		userFullname: string;
		userCode: string;
		balance: number;

		userMaKhoaSinhVien?: string;
		userMaNganh?: string;
		userLopHanhChinh?: string;
	}
}
