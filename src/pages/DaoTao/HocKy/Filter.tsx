import { MinusOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Space, Tooltip } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import SelectNamHoc from '../NamHoc/Select';
import SelectHocKy from './Select';

const FilterHocKy = (props: {
	width?: number;
	isSetHocKy?: boolean;
	allowClear?: boolean;
	hideExpand?: boolean;
	children?: React.ReactNode;
}) => {
	const { record: recHocKy, danhSach: danhSachHocKy, setRecord: setHocKy } = useModel('daotao.hocky');
	const [namHocId, setNamHocId] = useState<string>();
	const [visibleOption, setVisibleOption] = useState(false);
	const width = props.width ?? 250;

	return (
		<Space wrap>
			{visibleOption ? (
				<>
					<Tooltip title='Ẩn bộ lọc'>
						<Button icon={<MinusOutlined />} onClick={() => setVisibleOption(false)} type='dashed' />
					</Tooltip>
					<SelectNamHoc
						style={{ width: 200 }}
						allowClear
						value={namHocId}
						onChange={(val) => setNamHocId(val)}
						hasDefault
					/>
				</>
			) : !props.hideExpand ? (
				<Tooltip title='Mở rộng bộ lọc'>
					<Button icon={<PlusOutlined />} onClick={() => setVisibleOption(true)} type='dashed' />
				</Tooltip>
			) : null}

			<SelectHocKy
				style={{ width }}
				allowClear={props.allowClear}
				condition={{ namHocId }}
				value={recHocKy?._id}
				onChange={(val) => setHocKy(danhSachHocKy.find((item) => item._id === val))}
				isSetRecord={props.isSetHocKy && (!!namHocId || !recHocKy?._id)}
			/>

			{props.children}
		</Space>
	);
};

export default FilterHocKy;
