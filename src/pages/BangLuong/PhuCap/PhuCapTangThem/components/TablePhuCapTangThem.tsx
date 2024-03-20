import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import { DienBienPhuCapTangThem } from '@/services/ToChucNhanSu/PhuCap/DienBienPhuCapTangThem/typing';
import { useModel } from '@@/plugin-model/useModel';
import moment from 'moment';
import { ETrangThaiChinhSuaNhanSu } from '@/services/ToChucNhanSu/constant';
import TableStaticData from '@/components/Table/TableStaticData';

interface Props {
	disabled?: boolean;
	data?: DienBienPhuCapTangThem.IRecord[];
}
export const TablePhuCapTangThem = ({ disabled, data }: Props) => {
	const { record: recPhuCap } = useModel('tochucnhansu.phucap.phucaptangthem');
	const { getOneModel } = useModel('tochucnhansu.nhansu');
	const { getModel, page, limit, condition } = useModel('tochucnhansu.phucaptangthem.dienbienphucaptangthem');

	const getData = async () => {
		const dataNhanSu = await getOneModel({
			ssoId: recPhuCap?.ssoId,
			trangThaiChinhSua: ETrangThaiChinhSuaNhanSu.DUYET_DANG_AP_DUNG,
		});
		if (dataNhanSu) {
			getModel({ thongTinNhanSuId: dataNhanSu?._id });
		}
	};

	const onCell = (rec: DienBienPhuCapTangThem.IRecord) => ({
		onClick: () => {},
		style: {
			cursor: 'pointer',
		},
	});

	const columns: IColumn<DienBienPhuCapTangThem.IRecord>[] = [
		{
			title: 'Loại phụ cấp tăng thêm',
			// align: 'center',
			width: 120,
			dataIndex: 'loaiPhuCapTangThemId',
			filterType: 'customselect',
			// filterCustomSelect: (
			//   <SelectLoaiPhuCapTangThem
			//     value={condition?.loaiPhuCapTangThemId}
			//     onChange={(value) => {
			//       setCondition((state: any) => ({ ...state, loaiPhuCapTangThemId: isEmpty(value) ? undefined : value }));
			//     }}
			//     style={{ width: '100%', paddingRight: 8 }}
			//     hasCreate={false}
			//     multiple
			//   />
			// ),
			onCell: onCell,
			render: (_, record) => {
				return record?.loaiPhuCapTangThem?.ten;
			},
		},
		{
			title: 'Mức phụ cấp tăng thêm',
			// align: 'center',
			width: 150,
			dataIndex: 'mucPhuCapTangThemId',
			filterType: 'customselect',
			// filterCustomSelect: (
			//   <SelectMucPhuCapTangThem
			//     loaiPhuCapTangThemId={undefined}
			//     value={condition?.mucPhuCapTangThemId}
			//     onChange={(value) => {
			//       setCondition((state: any) => ({ ...state, mucPhuCapTangThemId: isEmpty(value) ? undefined : value }));
			//     }}
			//     style={{ width: '100%', paddingRight: 8 }}
			//     multiple
			//   />
			// ),
			onCell: onCell,
			render: (_, record) => {
				return record?.mucPhuCapTangThem?.ten;
			},
		},
		{
			title: 'Hệ số/Phần trăm hưởng/Giá trị',
			width: 120,
			dataIndex: 'heSo',
			align: 'center',
			onCell: onCell,
			render: (_, record) => {
				return record?.heSo;
			},
		},
		{
			title: 'Từ ngày',
			dataIndex: 'tuNgay',
			width: 120,
			filterType: 'date',
			onCell: onCell,
			sortable: true,
			align: 'center',
			render: (_, record) => {
				return record.tuNgay ? moment(record.tuNgay).format('DD/MM/YYYY') : null;
			},
		},

		{
			title: 'Đến ngày',
			dataIndex: 'denNgay',
			width: 120,
			filterType: 'date',
			onCell: onCell,
			sortable: true,
			align: 'center',
			render: (_, record) => {
				return record.denNgay ? moment(record.denNgay).format('DD/MM/YYYY') : null;
			},
		},

		{
			title: 'Mức hưởng (%)',
			// align: 'center',
			dataIndex: 'mucHuong',
			filterType: 'number',
			onCell: onCell,
			sortable: true,
			align: 'center',
			width: 120,
			render: (_, record) => {
				return record.mucHuong;
			},
		},
	];

	return (
		<>
			<div>Diễn biến phụ cấp tăng thêm</div>
			<TableStaticData data={data??[]} columns={columns} otherProps={{pagination:false}}/>
			{/*<TableBase*/}
			{/*	columns={columns}*/}
			{/*	dependencies={[page, limit, condition, recPhuCap?._id]}*/}
			{/*	modelName='tochucnhansu.phucaptangthem.dienbienphucaptangthem'*/}
			{/*	formProps={{ getData }}*/}
			{/*	getData={getData}*/}
			{/*	hideCard*/}
			{/*	buttons={{ create: false }}*/}
			{/*	widthDrawer={600}*/}
			{/*/>*/}
		</>
	);
};
