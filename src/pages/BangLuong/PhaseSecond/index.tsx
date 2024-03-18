import { Steps } from 'antd';
import { useState } from 'react';
import PhuCapAnTrua from '@/pages/BangLuong/PhuCap/PhuCapAnTrua';
import PhuCapTangThem from '@/pages/BangLuong/PhuCap/PhuCapTangThem';
import PhuCapHocVien from '@/pages/BangLuong/PhuCap/PhuCapHocVien';
import PhuCapKhoan from '@/pages/BangLuong/PhuCap/PhuCapKhoan';
import BangLuongP2 from '@/pages/BangLuong/PhaseSecond/components/BangLuong';
import {BangLuong} from "@/services/ToChucNhanSu/BangLuong/typings";
const { Step } = Steps;
const PhaseSecond = (props: { idDonVi?: string; dataBangLuong?: BangLuong.IDsDonVi }) => {
	const [currentStep, setCurrenStep] = useState<number>(0);

	return (
		<>
			<Steps current={currentStep} onChange={(val) => setCurrenStep(val)} style={{ marginBottom: 16 }}>
				<Step title='Phụ cấp ăn trưa' />
				<Step title='Phụ cấp tăng thêm' />
				<Step title='Phụ cấp học viện' />
				<Step title='Phụ cấp quy chế, khoán' />
				<Step title='Bảng lương' />
			</Steps>

			{currentStep === 0 && <PhuCapAnTrua idDonVi={props?.idDonVi} />}
			{currentStep === 1 && <PhuCapTangThem idDonVi={props?.idDonVi} />}
			{currentStep === 2 && <PhuCapHocVien idDonVi={props?.idDonVi} />}
			{currentStep === 3 && <PhuCapKhoan idDonVi={props?.idDonVi} />}
			{currentStep === 4 && <BangLuongP2 idDonVi={props?.idDonVi} dataBangLuong={props?.dataBangLuong} />}
		</>
	);
};
export default PhaseSecond;
