declare module LinhVuc {
	export interface IRecord {
		_id: string;
		ma: string;
		maLinhVucCha: string;
		linhVucCha: IRecord;
		ten: string;
	}
}
