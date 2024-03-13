import TableStaticData from '@/components/Table/TableStaticData';
import { IColumn } from '@/components/Table/typing';
import { dataBangLuong } from '@/pages/BangLuong/PhaseSecond/data';
import { inputFormat } from '@/utils/utils';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { ExportOutlined } from '@ant-design/icons';
import { message } from 'antd';

const BangLuongP2 = () => {
	const columns: IColumn<any>[] = [
		{
			title: 'Mã cán bộ',
			dataIndex: 'maCanBo',
			width: 80,
			filterType: 'string',
		},
		{
			title: 'Họ và tên',
			dataIndex: 'hoTen',
			width: 120,
			filterType: 'string',
		},
		{
			title: 'Đơn vị',
			dataIndex: 'tenDonVi',
			width: 120,
			filterType: 'string',
		},
		{
			title: 'Phụ cấp ăn trưa',
			dataIndex: 'thanhTienPhuCapAn',
			width: 60,
			align: 'center',
			render: (val) => inputFormat(val ?? 0),
		},
		{
			title: 'Phụ cấp tăng thêm',
			dataIndex: 'thanhTienPhuCapTangThem',
			width: 60,
			align: 'center',
			render: (val) => inputFormat(val ?? 0),
		},
		{
			title: 'Phụ cấp học viện',
			dataIndex: 'thanhTienPhuCapHocVien',
			width: 60,
			align: 'center',
			render: (val) => inputFormat(val ?? 0),
		},
		{
			title: 'Phụ cấp quy chế, khoán',
			dataIndex: 'thanhTienPhuCapKhoan',
			width: 60,
			align: 'center',
			render: (val) => inputFormat(val ?? 0),
		},
		{
			title: 'Tổng tiền',
			dataIndex: 'thanhTien',
			width: 60,
			align: 'center',
			render: (val, recordVal) =>
				inputFormat(
					recordVal?.thanhTienPhuCapAn +
						recordVal?.thanhTienPhuCapTangThem +
						recordVal?.thanhTienPhuCapHocVien +
						recordVal?.thanhTienPhuCapKhoan ?? 0,
				),
		},
	];
	return (
		<>
			<TableStaticData
				hasCreate={false}
				hasTotal
				// showEdit={visibleForm}
				// setShowEdit={handleCreate}
				data={dataBangLuong ?? []}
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
			>
				<ButtonExtend
					icon={<ExportOutlined />}
					onClick={() => {
						message.info('Tính năng đang phát triển');
					}}
				>
					Xuất dữ liệu
				</ButtonExtend>
			</TableStaticData>
		</>
	);
};
export default BangLuongP2;
