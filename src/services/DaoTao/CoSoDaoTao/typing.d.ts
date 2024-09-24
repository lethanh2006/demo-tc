declare module CoSoDaoTao {
	export interface IRecord {
		_id: string;
		ma: string;
		ten: string;
		diaChi: string;
		soDienThoai: string;
		coSoChinh?: boolean;

		createdAt?: string;
		updatedAt?: string;
	}
}
