import PhaseSecond from '@/pages/BangLuong/PhaseSecond';
import { Card, Select, Space } from 'antd';
import MyDatePicker from '@/components/MyDatePicker';
import moment from 'moment/moment';
import { useEffect, useState } from 'react';
import { history } from 'umi';
import { SettingKey } from '@/services/Setting/constants';
import { useModel } from '@@/plugin-model/useModel';

const LuongTangThem = () => {
  //@ts-ignore
	const [dataThang, setDataThang] = useState(moment().month());
  //@ts-ignore
	const [dataNam, setDataNam] = useState(moment().year());
	const { fetchSettingMapModel, settingMap } = useModel('danhmuc.loaibangluong');
	const query = history?.location?.query;
	useEffect(() => {
		fetchSettingMapModel(SettingKey.NGAY_QUYET_TOAN).then(() => {
			const ngayQuyetToan = settingMap?.NGAY_QUYET_TOAN?.value ?? 1;

			//nếu ngày hiện tại nhỏ hơn nagyf quyêết toán thì lấy tháng -1
			if (moment().date() < ngayQuyetToan) {
				history.push(`/chi/luong-tang-them?thang=${dataThang}&nam=${dataNam}`);
			} else {
				history.push(`/chi/luong-tang-them?thang=${dataThang + 1}&nam=${dataNam}`);
			}
		});
	}, [dataThang, dataNam]);

	return (
		<Card
			title={
				<>
					<div style={{ display: 'flex', justifyContent: 'space-between' }}>
						<div>Thanh toán lương tăng thêm</div>
						<Space>
							<Select
								style={{ width: 120 }}
								//@ts-ignore
								value={+query?.thang}
								onChange={(value) => {
									history.push(`/chi/luong-tang-them?thang=${value}&nam=${dataNam}`);
								}}
								placeholder={'Chọn tháng'}
								options={Array.from({ length: 12 }, (_, index) => index + 1)?.map((val) => ({
									value: val,
									label: `Tháng ${val}`,
								}))}
							/>
							<MyDatePicker
								value={moment().set({ year: +(query?.nam ?? dataNam) })}
								pickerStyle={'year'}
								format={'YYYY'}
								onChange={(val) => {
									const year = moment(val).year();

									history.push(`/chi/luong-tang-them?thang=${query?.thang}&nam=${year}`);
								}}
							/>
						</Space>
					</div>
				</>
			}
		>
			<PhaseSecond />
		</Card>
	);
};
export default LuongTangThem;
