import { TabViewPage } from '@/components/TabViewPage';
import SelectNamHoc from '@/pages/DaoTao/NamHoc/Select';
import { OrderedListOutlined, UserOutlined } from '@ant-design/icons';
import { useIntl, useModel } from 'umi';
import UuDaiThanhToanPage from '.';
import UuDaiUserPage from './UuDaiUser';

const UuDaiThanhToanMenuPage = () => {
	const intl = useIntl();
	const { record: recNamHoc, setRecord: setNamHoc, danhSach: danhSachNamHoc } = useModel('daotao.namhoc');

	return (
		<TabViewPage
			cardTitle={intl.formatMessage({ id: 'danhmuc.uudai.title' })}
			menu={[
				{
					title: intl.formatMessage({ id: 'danhmuc.uudai.ds_uu_dai' }),
					menuKey: 'danh-sach',
					icon: <OrderedListOutlined />,
					content: <UuDaiThanhToanPage />,
				},
				{
					title: intl.formatMessage({ id: 'danhmuc.uudai.sinh_vien_huong_uu_dai' }),
					menuKey: 'sinh-vien',
					icon: <UserOutlined />,
					content: <UuDaiUserPage />,
				},
			]}
		>
			<div style={{ marginBottom: 12 }}>
				<SelectNamHoc
					selectMa
					isSetRecord
					style={{ width: 250 }}
					value={recNamHoc?.ma}
					onChange={(val) => setNamHoc(danhSachNamHoc.find((item) => item.ma === val))}
				/>
			</div>
		</TabViewPage>
	);
};

export default UuDaiThanhToanMenuPage;
