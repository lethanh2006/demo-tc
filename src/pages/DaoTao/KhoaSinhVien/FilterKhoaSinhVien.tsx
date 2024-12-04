import { MinusOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Space, Tooltip } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import SelectHinhThuc from '../HinhThuc/Select';
import SelectNganhCoSo from '../Nganh/Select';
import SelectTrinhDo from '../TrinhDo/Select';
import SelectKhoaSinhVien from './Select';

const FilterKhoaSinhVien = (props: {
	width?: number;
	allowClear?: boolean;
	hideExpand?: boolean;
	hasSelectNganh?: boolean;
}) => {
	const { record: recKhoa, danhSach: danhSachKhoa, setRecord: setKhoa } = useModel('daotao.khoasinhvien');
	const { record: recNganh, danhSach: danhSachNganh, setRecord: setNganh } = useModel('daotao.nganhdaotao');
	const { record: recTrinhDo, setRecord: setTrinhDo, danhSach: danhSachTrinhDo } = useModel('daotao.trinhdo');
	const { record: recHinhThuc, setRecord: setHinhThuc, danhSach: danhSachHinhThuc } = useModel('daotao.hinhthucdaotao');
	const [visibleOption, setVisibleOption] = useState(false);
	const width = props.width ?? 200;

	return (
		<Space wrap>
			{visibleOption ? (
				<>
					<Tooltip title='Ẩn bộ lọc'>
						<Button icon={<MinusOutlined />} onClick={() => setVisibleOption(false)} type='dashed' />
					</Tooltip>
					<SelectTrinhDo
						style={{ width }}
						allowClear
						value={recTrinhDo?.ma}
						onChange={(val) => setTrinhDo(danhSachTrinhDo.find((item) => item.ma === val))}
						selectMa
					/>
					<SelectHinhThuc
						style={{ width }}
						allowClear
						value={recHinhThuc?.ma}
						onChange={(val) => setHinhThuc(danhSachHinhThuc.find((item) => item.ma === val))}
						selectMa
					/>
				</>
			) : !props.hideExpand ? (
				<Tooltip title='Mở rộng bộ lọc'>
					<Button icon={<PlusOutlined />} onClick={() => setVisibleOption(true)} type='dashed' />
				</Tooltip>
			) : null}

			<SelectKhoaSinhVien
				style={{ width: 200 }}
				allowClear={props.allowClear}
				condition={{ maHinhThucDaoTao: recHinhThuc?.ma, maTrinhDoDaoTao: recTrinhDo?.ma }}
				value={recKhoa?.ma}
				onChange={(val) => setKhoa(danhSachKhoa.find((item) => item.ma === val))}
				// isSetRecord={!visibleOption}
				selectMa
			/>

			{props.hasSelectNganh ? (
				<SelectNganhCoSo
					style={{ width: 250 }}
					allowClear={props.allowClear}
					maKhoaSinhVien={recKhoa?.ma}
					value={recNganh?.ma}
					selectMa
					onChange={(val) => setNganh(danhSachNganh.find((item) => item.ma === val))}
				/>
			) : null}
		</Space>
	);
};

export default FilterKhoaSinhVien;
