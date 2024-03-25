import { SettingKey } from '@/services/Setting/constants';
import { useModel } from '@@/plugin-model/useModel';
import { useEffect, useState } from 'react';
import { Steps } from 'antd';
const { Step } = Steps;

const ViewQuyTrinh = () => {
	const { fetchSettingMapModel, settingMap, updateSettingModel } = useModel('danhmuc.loaibangluong');
	const [dataQuyTrinh, setDataQuyTrinh] = useState<Setting.IRecordDataCauHinh[]>([]);

	const getData = () => {
		fetchSettingMapModel(SettingKey.QUY_TRINH_DUYET_LUONG).then(() => {
			const dataQuyTrinhRes = settingMap?.QUY_TRINH_DUYET_LUONG?.value ?? [];
			setDataQuyTrinh(dataQuyTrinhRes);
		});
	};

	useEffect(() => {
		getData();
	}, []);

	return (
		<>
			<Steps current={1}>
				{dataQuyTrinh?.map((val) => {
					return (
						<Step
							title={val?.tenDonVi}
							description={val?.yeuCauTruongDonVi ? 'Trưởng đơn vị duyệt' : 'Nhân sự duyệt'}
						/>
					);
				})}
			</Steps>
		</>
	);
};
export default ViewQuyTrinh;
