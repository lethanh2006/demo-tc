declare module KyTucXa {
	export interface IToaNha {
		_id: string;
		ma: string;
		ten: string;
		diaChi: string;
	}

	export interface IPhong {
		_id: string;
		maPhong: string;
		soGiuong: number;
		soTang: number;
		maToaNha: string;
		toaNha?: IToaNha;
	}
}
