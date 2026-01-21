import { Card } from 'antd';
import { useIntl, useModel } from 'umi';
import FormKeHoachHoatDong from './Form';

const CardFormKeHoachHoatDong = (props: any) => {
	const intl = useIntl();
	const { title, getData, isPhanChuyenVien } = props;
	const { edit, isView } = useModel('kehoachnam.kehoachhoatdong');
	return (
		<Card
			title={`${
				edit
					? intl.formatMessage({ id: 'global.button.chinhsua' })
					: isView
					? intl.formatMessage({ id: 'global.button.xemchitiet' })
					: intl.formatMessage({ id: 'global.button.themmoi' })
			} ${title?.toLowerCase()}`}
		>
			<FormKeHoachHoatDong getData={getData} isPhanChuyenVien={isPhanChuyenVien} />
		</Card>
	);
};

export default CardFormKeHoachHoatDong;
