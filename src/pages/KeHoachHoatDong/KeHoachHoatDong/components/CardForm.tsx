import { Card } from 'antd';
import { useModel } from 'umi';
import FormKeHoachHoatDong from './Form';

const CardFormKeHoachHoatDong = (props: any) => {
	const { title, getData } = props;
	const { edit, isView } = useModel('kehoachnam.kehoachhoatdong');
	return (
		<Card title={`${edit ? 'Chỉnh sửa' : isView ? 'Chi tiết' : 'Thêm mới'} ${title?.toLowerCase()}`}>
			<FormKeHoachHoatDong getData={getData} />
		</Card>
	);
};

export default CardFormKeHoachHoatDong;
