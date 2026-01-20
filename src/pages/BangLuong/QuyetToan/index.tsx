import { useEffect, useState } from 'react';
import { useIntl, useModel, useSearchParams } from 'umi';

import MyDatePicker from '@/components/MyDatePicker';
import DanhSachQuyetToan from '@/pages/BangLuong/QuyetToan/components/DanhSachQuyetToan';
import { SettingKey } from '@/services/Setting/constants';
import dayjs from '@/utils/dayjs';
import { history } from '@@/core/history';
import { Card, Space } from 'antd';

const QuyetToan = () => {
	const intl = useIntl();
	const [searchParams] = useSearchParams();
	//@ts-ignore
	const [dataThang, setDataThang] = useState(dayjs().month());
	//@ts-ignore
	const [dataNam, setDataNam] = useState(dayjs().year());
	const { fetchSettingMapModel, settingMap } = useModel('danhmuc.loaibangluong');

	useEffect(() => {
		fetchSettingMapModel(SettingKey.NGAY_QUYET_TOAN).then(() => {
			const ngayQuyetToan = settingMap?.NGAY_QUYET_TOAN?.value ?? 1;

			//nếu ngày hiện tại nhỏ hơn nagyf quyêết toán thì lấy tháng -1
			if (dayjs().date() < ngayQuyetToan) {
				history.push(`/chi/quyet-toan-luong-tang-them?thang=${dataThang}&nam=${dataNam}`);
			} else {
				history.push(`/chi/quyet-toan-luong-tang-them?thang=${dataThang + 1}&nam=${dataNam}`);
			}
		});
	}, [dataThang, dataNam]);

	const thang = Number(searchParams.get('thang'));
	const nam = Number(searchParams.get('nam'));

	return (
		<Card
			title={
				<>
					<div style={{ display: 'flex', justifyContent: 'space-between' }}>
						<div>{intl.formatMessage({ id: 'thongtinchi.bangluong.quyettoanluongtangthem.title' })}</div>
						<Space>
							{/*<Select*/}
							{/*	style={{ width: 120 }}*/}
							{/*	//@ts-ignore*/}
							{/*	value={+query?.thang}*/}
							{/*	onChange={(value) => {*/}
							{/*		history.push(`/chi/quyet-toan-luong-tang-them?thang=${value}&nam=${dataNam}`);*/}
							{/*	}}*/}
							{/*	placeholder={'Chọn tháng'}*/}
							{/*	options={Array.from({ length: 12 }, (_, index) => index + 1)?.map((val) => ({*/}
							{/*		value: val,*/}
							{/*		label: `Tháng ${val}`,*/}
							{/*	}))}*/}
							{/*/>*/}
							<MyDatePicker
								value={dayjs().set('year', +(nam ?? dataNam))}
								pickerStyle={'year'}
								format={'YYYY'}
								onChange={(val) => {
									const year = dayjs(val).year();

									history.push(`/chi/quyet-toan-luong-tang-them?thang=${thang}&nam=${year}`);
								}}
							/>
						</Space>
					</div>
				</>
			}
		>
			<DanhSachQuyetToan />
		</Card>
	);
};
export default QuyetToan;
