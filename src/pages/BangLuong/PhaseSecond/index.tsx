import { Card, Steps } from 'antd';
import { useState } from 'react';
import PhuCapAnTrua from '@/pages/BangLuong/PhuCap/PhuCapAnTrua';
import PhuCapTangThem from '@/pages/BangLuong/PhuCap/PhuCapTangThem';
import PhuCapHocVien from '@/pages/BangLuong/PhuCap/PhuCapHocVien';
import PhuCapKhoan from '@/pages/BangLuong/PhuCap/PhuCapKhoan';
import BangLuongP2 from "@/pages/BangLuong/PhaseSecond/components/BangLuong";
const { Step } = Steps;
const PhaseSecond = () => {
	const [currentStep, setCurrenStep] = useState<number>(0);

	return (
		<Card title={'Bảng lương (đợt 2)'}>
			<Steps current={currentStep} onChange={(val) => setCurrenStep(val)} style={{ marginBottom: 16 }}>
				<Step title='Phụ cấp ăn trưa' />
				<Step title='Phụ cấp tăng thêm' />
				<Step title='Phụ cấp học viện' />
				<Step title='Phụ cấp quy chế, khoán' />
				<Step title='Bảng lương' />
			</Steps>

			{currentStep === 0 && <PhuCapAnTrua />}
			{currentStep === 1 && <PhuCapTangThem />}
			{currentStep === 2 && <PhuCapHocVien />}
			{currentStep === 3 && <PhuCapKhoan />}
			{currentStep === 4 && <BangLuongP2 />}
		</Card>
	);
};
export default PhaseSecond;
