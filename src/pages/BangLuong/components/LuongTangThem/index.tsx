import MyDatePicker from '@/components/MyDatePicker';
import PhaseSecond from '@/pages/BangLuong/PhaseSecond';
import { SettingKey } from '@/services/Setting/constants';
import dayjs from '@/utils/dayjs';
import { Card, Select, Space } from 'antd';
import { useEffect, useState } from 'react';
import { history, useIntl, useModel, useSearchParams } from 'umi';

const LuongTangThem = () => {
	const intl = useIntl();
	const [searchParams] = useSearchParams();
	//@ts-ignore
	const [dataThang, setDataThang] = useState(dayjs().month());
	//@ts-ignore
	const [dataNam, setDataNam] = useState(dayjs().year());
	const { fetchSettingMapModel, settingMap } = useModel('danhmuc.loaibangluong');

	const thang = Number(searchParams.get('thang'));
	const nam = Number(searchParams.get('nam'));

	useEffect(() => {
		fetchSettingMapModel(SettingKey.NGAY_QUYET_TOAN).then(() => {
			const ngayQuyetToan = settingMap?.NGAY_QUYET_TOAN?.value ?? 1;

			//nếu ngày hiện tại nhỏ hơn nagyf quyêết toán thì lấy tháng -1
			if (dayjs().date() < ngayQuyetToan) {
				history.push(`/chi/luong-tang-them?thang=${dataThang}&nam=${dataNam}`);
			} else {
				history.push(`/chi/luong-tang-them?thang=${dataThang + 1}&nam=${dataNam}`);
			}
		});
	}, [dataThang, dataNam]);

	return (
		<Card
			title={
				<div style={{ display: 'flex', justifyContent: 'space-between' }}>
					<div>{intl.formatMessage({ id: 'thongtinchi.bangluong.luongtangthem.title' })}</div>
					<Space>
						<Select
							style={{ width: 120 }}
							value={+thang}
							onChange={(value) => {
								history.push(`/chi/luong-tang-them?thang=${value}&nam=${dataNam}`);
							}}
							placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.chonthang' })}
							options={Array.from({ length: 12 }, (_, index) => index + 1).map((val) => ({
								value: val,
								label: intl.formatMessage({ id: 'thongtinchi.bangluong.thang' }, { val }),
							}))}
						/>

						<MyDatePicker
							value={dayjs().set('year', +(nam ?? dataNam)) as any}
							pickerStyle={'year'}
							format={'YYYY'}
							onChange={(val) => {
								const year = dayjs(val).year();
								history.push(`/chi/luong-tang-them?thang=${thang}&nam=${year}`);
							}}
						/>
					</Space>
				</div>
			}
		>
			<PhaseSecond />
		</Card>
	);
};

export default LuongTangThem;
