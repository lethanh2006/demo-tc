import { IColumn } from '@/components/Table/typing';
import { inputFormat } from '@/utils/utils';
import { Select, Space } from 'antd';
import MyDatePicker from '@/components/MyDatePicker';
import moment from 'moment/moment';
import { useState } from 'react';
import TableBase from '@/components/Table';
import { useModel } from 'umi';
import { BangLuongPhaseSecond } from '@/services/ToChucNhanSu/BangLuongPhaseSecond/typing';

const BangLuongP2 = () => {
	const { getModel, page, limit, condition } = useModel('tochucnhansu.bangluongphasesecond');
	const [dataThang, setDataThang] = useState<any>(moment().month() + 1);
	const [dataNam, setDataNam] = useState<any>(moment().year());

	const getData = () => {
		getModel({ thang: dataThang, nam: dataNam });
	};

	const columns: IColumn<BangLuongPhaseSecond.IRecord>[] = [
		{
			title: 'Mã cán bộ',
			dataIndex: 'maCanBo',
			width: 120,
			filterType: 'string',
		},
		{
			title: 'Họ và tên',
			dataIndex: 'hoTen',
			width: 150,
			filterType: 'string',
		},
		{
			title: 'Đơn vị',
			dataIndex: 'tenDonVi',
			width: 220,
			filterType: 'string',
		},
		{
			title: 'Phụ cấp ăn trưa',
			dataIndex: 'tienPhuCapAnTrua',
			width: 120,
			align: 'right',
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Phụ cấp tăng thêm',
			dataIndex: 'tienPhuCapTangThem',
			width: 150,
			align: 'right',
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Phụ cấp học viện',
			dataIndex: 'tienPhuCapHocVien',
			width: 120,
			align: 'right',
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Phụ cấp quy chế, khoán',
			dataIndex: 'tienPhuCapQuyCheKhoan',
			width: 160,
			align: 'right',
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Tổng tiền',
			dataIndex: 'tongTien',
			width: 120,
			align: 'right',
			fixed: 'right',
			render: (val, recordVal) => `${inputFormat(val)} VND`,
		},
	];
	return (
		<>
			<TableBase
        hideCard
				columns={columns}
				modelName={'tochucnhansu.bangluongphasesecond'}
				buttons={{ create: false, export: true }}
				getData={getData}
				dependencies={[dataNam, dataThang, page, limit, condition]}
			>
				<div>
					<Space style={{ marginBottom: 12 }}>
						<Select
							style={{ width: 120 }}
							value={dataThang}
							onChange={(value) => {
								setDataThang(value);
							}}
							placeholder={'Chọn tháng'}
							options={Array.from({ length: 12 }, (_, index) => index + 1)?.map((val) => ({
								value: val,
								label: `Tháng ${val}`,
							}))}
						/>
						<MyDatePicker
							value={moment().add(dataNam)}
							picker={'year'}
							pickerStyle={'year'}
							format={'YYYY'}
							style={{ width: 120 }}
							onChange={(val) => {
								setDataNam(moment(val).year());
							}}
						/>
					</Space>
				</div>
			</TableBase>
		</>
	);
};
export default BangLuongP2;
