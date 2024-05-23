import { useEffect, useState } from 'react';
import moment from 'moment';
import { useModel } from '@@/plugin-model/useModel';
import { history } from '@@/core/history';
import { SettingKey } from '@/services/Setting/constants';
import { Card, Space } from 'antd';
import MyDatePicker from '@/components/MyDatePicker';
import DanhSachQuyetToan from '@/pages/BangLuong/QuyetToan/components/DanhSachQuyetToan';

const QuyetToan = () => {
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
				history.push(`/chi/quyet-toan-luong-tang-them?thang=${dataThang}&nam=${dataNam}`);
			} else {
				history.push(`/chi/quyet-toan-luong-tang-them?thang=${dataThang + 1}&nam=${dataNam}`);
			}
		});
	}, [dataThang, dataNam]);

	return (
		<Card
			title={
				<>
					<div style={{ display: 'flex', justifyContent: 'space-between' }}>
						<div>Quyết toán lương tăng thêm</div>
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
								value={moment().set({ year: +(query?.nam ?? dataNam) })}
								pickerStyle={'year'}
								format={'YYYY'}
								onChange={(val) => {
									const year = moment(val).year();

									history.push(`/chi/quyet-toan-luong-tang-them?thang=${query?.thang}&nam=${year}`);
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
