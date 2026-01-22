import TableTiepNhanDieuPhoi from '@/pages/QuyTrinhDong/TiepNhanDieuPhoiQuyTrinh/components/TableTiepNhanDieuPhoi';
import ThongTinTongHop from '@/pages/QuyTrinhDong/TiepNhanDieuPhoiQuyTrinh/components/ThongTinTongHop/ThongTinTongHop';
import '../components/style.less';
import { useIntl } from 'umi';
const DieuPhoi = () => {
	const intl = useIntl();
	return (
		<>
			<ThongTinTongHop type={'dieu_phoi'}>
				<TableTiepNhanDieuPhoi title={intl.formatMessage({ id: 'quytrinhdong.dieuphoi' })} type={'dieu_phoi'} />
			</ThongTinTongHop>
		</>
	);
};
export default DieuPhoi;
