import TableStaticData from '@/components/Table/TableStaticData';
import { IColumn } from '@/components/Table/typing';
import moment from 'moment';

const TablePhuCapKhoan = (props: { data: any }) => {
	const { data } = props;
	const columns: IColumn<any>[] = [
		{
			title: 'Loại khoán',
			width: 120,
			dataIndex: ['loaiKhoan', 'ten'],
			filterType: 'string',
		},
		{
			title: 'Mức khoán',
			// align: 'center',
			width: 120,
			dataIndex: ['mucKhoan', 'ten'],
		},
		{
			title: 'Hệ số/Phần trăm hưởng/Giá trị',
			width: 120,
			dataIndex: 'heSo',
			align: 'center',
		},
		{
			title: 'Từ ngày',
			dataIndex: 'tuNgay',
			width: 120,
			filterType: 'date',
			sortable: true,
			align: 'center',
			render: (_, tableRecord) => {
				return tableRecord.tuNgay ? moment(tableRecord.tuNgay).format('DD/MM/YYYY') : null;
			},
		},

		{
			title: 'Đến ngày',
			dataIndex: 'denNgay',
			width: 120,
			filterType: 'date',
			sortable: true,
			align: 'center',
			render: (_, tableRecord) => {
				return tableRecord.denNgay ? moment(tableRecord.denNgay).format('DD/MM/YYYY') : null;
			},
		},

		{
			title: 'Mức hưởng (%)',
			// align: 'center',
			dataIndex: 'mucHuong',
			filterType: 'number',
			sortable: true,
			align: 'center',
			width: 120,
			render: (_, tableRecord) => {
				return tableRecord.mucHuong;
			},
		},
	];
	return (
		<>
			<TableStaticData
				hasCreate={false}
				hasTotal
				// showEdit={visibleForm}
				// setShowEdit={handleCreate}
				data={data ?? []}
				columns={columns}
				addStt
				widthDrawer={700}
				// Form={FormDienBienPhuCap}
				// formProps={
				//   {
				//     record,
				//     isEdit,
				//     isView,
				//     onCancel: handleCloseModal,
				//     onFinish: handleSubmitForm,
				//   } as FormDienBienPhuCapProps
				// }
			/>
		</>
	);
};
export default TablePhuCapKhoan;
