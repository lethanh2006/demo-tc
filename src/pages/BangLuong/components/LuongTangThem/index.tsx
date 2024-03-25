import PhaseSecond from '@/pages/BangLuong/PhaseSecond';
import { Card, Select, Space } from 'antd';
import MyDatePicker from '@/components/MyDatePicker';
import moment from 'moment/moment';
import { useEffect, useState } from 'react';
import { history } from 'umi';

const LuongTangThem = () => {
	const [dataThang, setDataThang] = useState(moment().month());
	const [dataNam, setDataNam] = useState(moment().year());

	useEffect(() => {
		history.push(`/chi/luong-tang-them?thang=${dataThang+1}&nam=${dataNam}`);
	}, [dataThang,dataNam]);

	return (
		<Card
			title={
				<>
					<div style={{ display: 'flex', justifyContent: 'space-between' }}>
						<div>Thanh toán lương tăng thêm</div>
						<Space>
							<Select
								value={dataThang + 1}
								onChange={(value) => {
									setDataThang(value - 1);
								}}
								placeholder={'Chọn tháng'}
								options={Array.from({ length: 12 }, (_, index) => index + 1)?.map((val) => ({
									value: val,
									label: `Tháng ${val}`,
								}))}
							/>
							<MyDatePicker
								value={moment().set({ year: dataNam })}
								pickerStyle={'year'}
								format={'YYYY'}
								onChange={(val) => {
									const year = moment(val).year();
									setDataNam(year);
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
