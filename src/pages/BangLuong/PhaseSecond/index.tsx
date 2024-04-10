import {  Tabs } from 'antd';
import { useEffect, useState } from 'react';
import PhuCapAnTrua from '@/pages/BangLuong/PhuCap/PhuCapAnTrua';
import PhuCapTangThem from '@/pages/BangLuong/PhuCap/PhuCapTangThem';
import PhuCapHocVien from '@/pages/BangLuong/PhuCap/PhuCapHocVien';
import PhuCapKhoan from '@/pages/BangLuong/PhuCap/PhuCapKhoan';
import BangLuongP2 from '@/pages/BangLuong/PhaseSecond/components/BangLuong';
import { BangLuong } from '@/services/ToChucNhanSu/BangLuong/typings';
import ViewQuyTrinh from '@/pages/BangLuong/QuyTrinh';
import {EStepBangLuongHai, MapEStepBangLuongHai} from '@/services/DanhMuc/LoaiBangLuong/constants';
import { useModel } from '@@/plugin-model/useModel';
import { history } from 'umi';


const PhaseSecond = (props: { idDonVi?: string; dataBangLuong?: BangLuong.IDsDonVi }) => {
	const [currentStep, setCurrenStep] = useState<EStepBangLuongHai>(EStepBangLuongHai.BANG_LUONG);

	const { handleGetDetailData, dataBangLuong } = useModel('tochucnhansu.bangluong');
	const query = history?.location?.query;

	useEffect(() => {
		if (query?.thang && query?.nam) {
			//@ts-ignore
			handleGetDetailData(query?.thang, query?.nam);
		}
	}, [query]);

	return (
		<>
			<div style={{ marginBottom: 12 }}>
				<ViewQuyTrinh dataQuyTrinh={dataBangLuong?.duyetLanHai} currentStep={dataBangLuong?.buocHienTaiDotHai} />
			</div>

			<Tabs
				onChange={(val) => {
					setCurrenStep(val as EStepBangLuongHai);
				}}
				defaultActiveKey={currentStep}
			>
				{Object.values(EStepBangLuongHai)?.map((val) => (
					<Tabs.TabPane tab={MapEStepBangLuongHai?.[val]} key={val} />
				))}
			</Tabs>

			{currentStep === EStepBangLuongHai.PHU_CAP_AN_TRUA && <PhuCapAnTrua idDonVi={props?.idDonVi} />}
			{currentStep === EStepBangLuongHai.PHU_CAP_TANG_THEM && <PhuCapTangThem idDonVi={props?.idDonVi} />}
			{currentStep === EStepBangLuongHai.PHU_CAP_HOC_VIEN && <PhuCapHocVien idDonVi={props?.idDonVi} />}
			{currentStep === EStepBangLuongHai.PHU_CAP_QUY_CHE_KHOAN && <PhuCapKhoan idDonVi={props?.idDonVi} />}
			{currentStep === EStepBangLuongHai.BANG_LUONG && (
				<BangLuongP2 idDonVi={props?.idDonVi} />
			)}
		</>
	);
};
export default PhaseSecond;
