import { Space } from 'antd';
import React from 'react';
import { useModel } from 'umi';
import SelectKhoaSinhVien from '../KhoaSinhVien/Select';
import SelectNganhCoSo from '../Nganh/Select';

const FilterKhoaNganh = (props: { width?: number; children?: React.ReactNode; notDefault?: boolean }) => {
	const { record: recKhoa, setRecord: setKhoa, danhSach: danhSachKhoa } = useModel('daotao.khoasinhvien');
	const { record: recNganh, setRecord: setNganh, danhSach: danhSachNganh } = useModel('daotao.nganhdaotao');
	const width = props.width ?? 250;

	return (
		<Space wrap style={{ marginBottom: 12 }}>
			{props.children}

			<SelectNganhCoSo
				value={recNganh?.ma}
				onChange={(val) => setNganh(danhSachNganh.find((item) => item.ma === val))}
				allowClear
				style={{ width }}
				selectMa
				// maKhoaSinhVien={recKhoa?.ma}
				hasDefault={!props.notDefault}
			/>

			<SelectKhoaSinhVien
				value={recKhoa?.ma}
				onChange={(val) => setKhoa(danhSachKhoa.find((item) => item.ma === val))}
				allowClear
				style={{ width: 200 }}
				selectMa
				isSetRecord={!props.notDefault}
			/>
		</Space>
	);
};

export default FilterKhoaNganh;
