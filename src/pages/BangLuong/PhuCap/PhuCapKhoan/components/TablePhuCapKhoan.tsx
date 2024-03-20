import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import { useModel } from '@@/plugin-model/useModel';
import moment from 'moment';
import { ETrangThaiChinhSuaNhanSu } from '@/services/ToChucNhanSu/constant';
import { DienBienKhoan } from '@/services/ToChucNhanSu/Khoan/DienBienKhoan/typing';
import TableStaticData from '@/components/Table/TableStaticData';
import {inputFormat} from "@/utils/utils";

interface Props {
	disabled?: boolean;
	data?: DienBienKhoan.IRecord[];
}
export const TablePhuCapKhoan = ({ disabled, data }: Props) => {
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
			title: 'Loại khoán',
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
			title: 'Mức khoán',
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
			title: 'Hệ số/Phần trăm hưởng/Giá trị',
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
			<div>Diễn biến khoán</div>
			<TableStaticData data={data??[]} columns={columns} otherProps={{pagination:false}}/>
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
