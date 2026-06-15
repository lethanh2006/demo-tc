declare module DanhMucBieuThue {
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
