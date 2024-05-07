import { ETrangThaiChinhSua } from '@/services/ToChucNhanSu/NhanSu/constants';
import type { ToChucNhanSu } from '@/services/ToChucNhanSu/typing';
import { Empty, Select, Spin } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

/**
 * Secect Căn cứ pháp lý để cho vào FormItem
 */
const SelectAllNhanSu = (props: {
	value?: string;
	onChange?: (val: string) => void;
	multiple?: boolean;
	disabled?: boolean;
	style?: React.CSSProperties;
	allowClear?: boolean;
	placeholder?: string;
	condition?: Partial<ToChucNhanSu.INhanSu>;
}) => {
	const { value, onChange, multiple, disabled, style, allowClear, placeholder, condition } = props;
	const { danhSach, getAllModel, loading } = useModel('tochucnhansu.nhansu');

	useEffect(() => {
		getAllModel(undefined, undefined, { ...condition, trangThaiChinhSua: ETrangThaiChinhSua.DUYET_DANG_AP_DUNG });
	}, []);

	return (
		<Select
			mode={multiple ? 'multiple' : undefined}
			value={value}
			allowClear={allowClear}
			onChange={onChange}
			disabled={disabled}
			notFoundContent={
				loading ? (
					<Spin spinning={true} tip='Đang tìm kiếm...' style={{ width: '100%', margin: 10 }} />
				) : (
					<Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description='Không có dữ liệu, hãy thử nhập từ khóa khác!' />
				)
			}
			options={danhSach.map((item) => ({
				key: item._id,
				value: item.ssoId,
				label: `${item.hoDem ?? ''} ${item.ten ?? ''} - ${item.maCanBo ?? ''}`,
			}))}
			showSearch
			showArrow
			optionFilterProp='label'
			placeholder={placeholder || 'Chọn nhân sự'}
			style={{ width: '100%', ...style }}
		/>
	);
};

export default SelectAllNhanSu;
