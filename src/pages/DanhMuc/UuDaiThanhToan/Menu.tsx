import { TabViewPage } from '@/components/TabViewPage';
import SelectNamHoc from '@/pages/DaoTao/NamHoc/Select';
import { OrderedListOutlined, UserOutlined } from '@ant-design/icons';
import { useModel } from 'umi';
import UuDaiThanhToanPage from '.';
import UuDaiUserPage from './UuDaiUser';

const UuDaiThanhToanMenuPage = () => {
	const { record: recNamHoc, setRecord: setNamHoc, danhSach: danhSachNamHoc } = useModel('daotao.namhoc');

	return (
		<TabViewPage
			cardTitle='Ưu đãi thanh toán'
			menu={[
				{ title: 'DS Ưu đãi', menuKey: 'danh-sach', icon: <OrderedListOutlined />, content: <UuDaiThanhToanPage /> },
				{ title: 'Sinh viên hưởng ưu đãi', menuKey: 'sinh-vien', icon: <UserOutlined />, content: <UuDaiUserPage /> },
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
