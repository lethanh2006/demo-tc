import { MapColorTrangThaiTiepNhan, TrangThaiTiepNhan } from '@/services/QuyTrinhDong/TiepNhanDeuPhoi/constants';
import { Descriptions, Tag } from 'antd';
import { useIntl } from 'umi';

const ThongTinTiepNhan = (props: { data: any }) => {
	const intl = useIntl();
	const { data } = props;
	return (
		<Descriptions column={2} bordered>
			<Descriptions.Item label={intl.formatMessage({ id: 'quytrinhdong.trangthai' })}>
				{' '}
				<Tag color={MapColorTrangThaiTiepNhan?.[data?.trangThaiTiepNhan as TrangThaiTiepNhan] ?? 'yellow'}>
					{data?.trangThaiTiepNhan}
				</Tag>
			</Descriptions.Item>
			<Descriptions.Item label={intl.formatMessage({ id: 'quytrinhdong.bophanxuly' })}>
				{data?.maBoPhanXuLy}
			</Descriptions.Item>
			<Descriptions.Item span={24} label={intl.formatMessage({ id: 'quytrinhdong.ghichu' })}>
				{' '}
			</Descriptions.Item>
		</Descriptions>
	);
};
export default ThongTinTiepNhan;
