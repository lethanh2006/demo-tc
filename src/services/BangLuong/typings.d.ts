import type { EMaTrangThaiThanhToan } from '../../constant';
import { type ChiTietThu } from '../../Thu/ChiTietThu/typings';
import { type KhoanChi } from '../KhoanChi/typings';
import { type MucChi } from '../MucChi/typings';

declare module BangLuong {
	export interface Record {
		_id: string;
	[k:string]:any
	}

}
