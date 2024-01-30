import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import { Card } from 'antd';
import { useModel } from 'umi';
import FormItem from './Form';

const CardFormItem = (props: {
	maKhoanThu?: string;
	title?: string;
	[key: string]: any;
	onOk?: (val: MucThu.IRecord) => void;
}) => {
	const { title, maKhoanThu } = props;
	const { edit } = useModel('thu.mucthu');

	return (
		<Card title={`${edit ? 'Chỉnh sửa' : 'Thêm mới'} ${title?.toLowerCase()}`}>
			<FormItem maKhoanThu={maKhoanThu} />
		</Card>
	);
};

export default CardFormItem;
