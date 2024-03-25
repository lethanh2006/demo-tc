import { Steps, Tabs } from 'antd';
import { useState } from 'react';
import PhuCapAnTrua from '@/pages/BangLuong/PhuCap/PhuCapAnTrua';
import PhuCapTangThem from '@/pages/BangLuong/PhuCap/PhuCapTangThem';
import PhuCapHocVien from '@/pages/BangLuong/PhuCap/PhuCapHocVien';
import PhuCapKhoan from '@/pages/BangLuong/PhuCap/PhuCapKhoan';
import BangLuongP2 from '@/pages/BangLuong/PhaseSecond/components/BangLuong';
import { BangLuong } from '@/services/ToChucNhanSu/BangLuong/typings';
import ViewQuyTrinh from '@/pages/BangLuong/QuyTrinh';
import { EStepBangLuongHai, ETypeView } from '@/services/DanhMuc/LoaiBangLuong/constants';
const { Step } = Steps;
const PhaseSecond = (props: { idDonVi?: string; dataBangLuong?: BangLuong.IDsDonVi }) => {
	const [currentStep, setCurrenStep] = useState<EStepBangLuongHai>(EStepBangLuongHai.BANG_LUONG);

	return (
		<>
			<div style={{ marginBottom: 12 }}>
				<ViewQuyTrinh />
			</div>

			<Tabs
				onChange={(val) => {
					setCurrenStep(val as EStepBangLuongHai);
				}}
				defaultActiveKey={currentStep}
			>
				{Object.values(EStepBangLuongHai)?.map((val) => (
					<Tabs.TabPane tab={val} key={val} />
				))}
			</Tabs>

			{/*<Steps current={currentStep} onChange={(val) => setCurrenStep(val)} style={{ marginBottom: 16 }}>*/}
			{/*	<Step title='Phụ cấp ăn trưa' />*/}
			{/*	<Step title='Phụ cấp tăng thêm' />*/}
			{/*	<Step title='Phụ cấp học viện' />*/}
			{/*	<Step title='Phụ cấp quy chế, khoán' />*/}
			{/*	<Step title='Bảng lương' />*/}
			{/*</Steps>*/}

			{currentStep === EStepBangLuongHai.PHU_CAP_AN_TRUA && <PhuCapAnTrua idDonVi={props?.idDonVi} />}
			{currentStep === EStepBangLuongHai.PHU_CAP_TANG_THEM && <PhuCapTangThem idDonVi={props?.idDonVi} />}
			{currentStep === EStepBangLuongHai.PHU_CAP_HOC_VIEN && <PhuCapHocVien idDonVi={props?.idDonVi} />}
			{currentStep === EStepBangLuongHai.PHU_CAP_QUY_CHE_KHOAN && <PhuCapKhoan idDonVi={props?.idDonVi} />}
			{currentStep === EStepBangLuongHai.BANG_LUONG && (
				<BangLuongP2 idDonVi={props?.idDonVi} dataBangLuong={props?.dataBangLuong} />
			)}
		</>
	);
};
export default PhaseSecond;
