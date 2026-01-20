import { type IColumn } from '@/components/Table/typing';
import { useModel } from 'umi';

import TableStaticData from '@/components/Table/TableStaticData';
import { ETrangThaiChinhSuaNhanSu } from '@/services/ToChucNhanSu/constant';
import { DienBienKhoan } from '@/services/ToChucNhanSu/Khoan/DienBienKhoan/typing';
import dayjs from '@/utils/dayjs';
import { inputFormat } from '@/utils/utils';
import { useIntl } from 'umi';

interface Props {
	disabled?: boolean;
	data?: DienBienKhoan.IRecord[];
}
export const TablePhuCapKhoan = ({ disabled, data }: Props) => {
	const intl = useIntl();
	const { record: recPhuCap } = useModel('tochucnhansu.phucap.phucapkhoan');
	const { getOneModel } = useModel('tochucnhansu.nhansu');
	const { getModel, page, limit, condition } = useModel('tochucnhansu.khoan.dienbiekhoan');

	const getData = async () => {
		const dataNhanSu = await getOneModel({
			ssoId: recPhuCap?.ssoId,
			trangThaiChinhSua: ETrangThaiChinhSuaNhanSu.DUYET_DANG_AP_DUNG,
		});
		if (dataNhanSu) {
			getModel({ thongTinNhanSuId: dataNhanSu?._id });
		}
	};

	const onCell = (rec: DienBienKhoan.IRecord) => ({
		onClick: () => {},
		style: {
			cursor: 'pointer',
		},
	});

	const columns: IColumn<DienBienKhoan.IRecord>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.loaikhoan' }),
			// align: 'center',
			width: 120,
			dataIndex: 'loaiKhoanId',
			filterType: 'customselect',
			// filterCustomSelect: (
			//   <SelectLoaiPhuCap
			//     value={condition?.loaiKhoanId}
			//     onChange={(value) => {
			//       setCondition((state: any) => ({ ...state, loaiKhoanId: isEmpty(value) ? undefined : value }));
			//     }}
			//     style={{ width: '100%', paddingRight: 8 }}
			//     hasCreate={false}
			//     multiple
			//   />
			// ),
			onCell: onCell,
			render: (_, record) => {
				return record?.loaiKhoan?.ten;
			},
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.muckhoan' }),
			// align: 'center',
			width: 120,
			dataIndex: 'mucKhoanId',
			filterType: 'customselect',
			// filterCustomSelect: (
			//   <SelectMucKhoan
			//     loaiKhoanId={undefined}
			//     value={condition?.mucKhoanId}
			//     onChange={(value) => {
			//       setCondition((state: any) => ({ ...state, mucKhoanId: isEmpty(value) ? undefined : value }));
			//     }}
			//     style={{ width: '100%', paddingRight: 8 }}
			//     multiple
			//   />
			// ),
			onCell: onCell,
			render: (_, record) => {
				return record?.mucKhoan?.ten;
			},
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.bangluong.heso_phantram_giatri' }),
			width: 120,
			dataIndex: 'heSo',
			align: 'center',
			onCell: onCell,
			// render: (_, record) => {
			// 	return record?.heSo;
			//
			// },
			render: (val) => `${inputFormat(val ?? 0)} VND`,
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
			<div>{intl.formatMessage({ id: 'thongtinchi.bangluong.dienbienkhoan' })}</div>
			<TableStaticData data={data ?? []} columns={columns} otherProps={{ pagination: false }} />
			{/*<TableBase*/}
			{/*	columns={columns}*/}
			{/*	dependencies={[page, limit, condition, recPhuCap?._id]}*/}
			{/*	modelName='tochucnhansu.khoan.dienbiekhoan'*/}
			{/*	formProps={{ getData }}*/}
			{/*	getData={getData}*/}
			{/*	hideCard*/}
			{/*	buttons={{ create: false }}*/}
			{/*	widthDrawer={600}*/}
			{/*/>*/}
		</>
	);
};
