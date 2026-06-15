declare module QuanLyBieuThue {
	interface IRecord {
		nam: number;
		dinhMucGiamTruNguoiPhuThuoc: number;
		dinhMucGiamTruCaNhan: number;
		bacThue: IFormBacThue[];
		_id: string;
	}

	interface IFormBacThue {
		threshold: number;
		taxRate: number;
		maxTax?: number;
	}
}
