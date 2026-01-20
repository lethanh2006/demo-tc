import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
import { DienBienPhuCapTangThem } from '@/services/ToChucNhanSu/PhuCap/DienBienPhuCapTangThem/typing';
import { useModel } from 'umi';

import { ETrangThaiChinhSuaNhanSu } from '@/services/ToChucNhanSu/constant';
import dayjs from '@/utils/dayjs';
import { useIntl } from 'umi';

interface Props {
	disabled?: boolean;
	data?: DienBienPhuCapTangThem.IRecord[];
}
export const TablePhuCapTangThem = ({ disabled, data }: Props) => {
	const intl = useIntl();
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
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.loaiphucaptangthem' }),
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
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.mucphucaptangthem' }),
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
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.heso_phantram_giatri' }),
			width: 120,
			dataIndex: 'heSo',
			align: 'center',
			onCell: onCell,
			render: (_, record) => {
				return record?.heSo;
			},
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.tungay' }),
			dataIndex: 'tuNgay',
			width: 120,
			filterType: 'date',
			onCell: onCell,
			sortable: true,
			align: 'center',
			render: (_, record) => {
				return record.tuNgay ? dayjs(record.tuNgay).format('DD/MM/YYYY') : null;
			},
		},

		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.denngay' }),
			dataIndex: 'denNgay',
			width: 120,
			filterType: 'date',
			onCell: onCell,
			sortable: true,
			align: 'center',
			render: (_, record) => {
				return record.denNgay ? dayjs(record.denNgay).format('DD/MM/YYYY') : null;
			},
		},

		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.muchuong' }),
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
			<div>{intl.formatMessage({ id: 'thongtinchi.bangluong.dienbienphucaptangthem' })}</div>
			<TableStaticData data={data ?? []} columns={columns} otherProps={{ pagination: false }} />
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
