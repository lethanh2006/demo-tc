import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import { Card } from 'antd';
import { useIntl, useModel } from 'umi';
import FormItem from './Form';

const CardFormItem = (props: {
	maKhoanThu?: string;
	title?: string;
	[key: string]: any;
	onOk?: (val: MucThu.IRecord) => void;
}) => {
	const intl = useIntl();
	const { title, maKhoanThu } = props;
	const { edit } = useModel('thu.mucthu');

	return (
		<Card
			title={`${intl.formatMessage({
				id: edit ? 'global.button.chinhsua' : 'global.button.themmoi',
			})} ${title?.toLowerCase()}`}
		>
			<FormItem maKhoanThu={maKhoanThu} />
		</Card>
	);
};

export default CardFormItem;
