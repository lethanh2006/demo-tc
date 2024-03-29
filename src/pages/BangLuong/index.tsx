import {  useModel } from 'umi';
import { Button, Card, Form, Input, Modal, Select, Space, Tabs } from 'antd';
import { useEffect, useState } from 'react';
import rules from '@/utils/rules';
import { ETypeView } from '@/services/DanhMuc/LoaiBangLuong/constants';
import BangTongHop from '@/pages/BangLuong/components/BangTongHop';
import MyDatePicker from '@/components/MyDatePicker';
import moment from 'moment/moment';
import ViewQuyTrinh from '@/pages/BangLuong/QuyTrinh';

const BangLuongPage = () => {
	const { recordChamCong, handleGetDetailData, dataBangLuong } = useModel('tochucnhansu.bangluong');

	const [visibleModalChamCong, setVisibleModalChamCong] = useState<boolean>(false);
	const [visibleModalDuyet, setVisibleModalDuyet] = useState<boolean>(false);
	const [currentStep, setCurrenStep] = useState<ETypeView>(ETypeView.BANG_LUONG);

	const [dataThang, setDataThang] = useState<number>(moment().month());
	const [dataNam, setDataNam] = useState<number>(moment().year());

	useEffect(() => {
		// const { query } = history?.location;
		if (dataNam && dataThang) {
			//@ts-ignore
			handleGetDetailData(dataThang + 1, dataNam);
		}

		// if (!dataQuyen) {
		// 	handleCheckQuyenGiamDoc();
		// }
	}, [dataThang, dataNam]);

	return (
		<Card
			title={
				<>
					<Space style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
						<Space style={{ alignItems: 'center' }}>
							<div>Thanh toán lương cơ bản và làm thêm giờ</div>
						</Space>
						<Space>
							<Select
								style={{ width: 120 }}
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
								style={{ width: 120 }}
								value={moment().set({ year: dataNam })}
								pickerStyle={'year'}
								format={'YYYY'}
								onChange={(val) => {
									const year = moment(val).year();
									setDataNam(year);
								}}
							/>
						</Space>
					</Space>
				</>
			}
		>
			<div style={{ marginBottom: 12 }}>
				<ViewQuyTrinh currentStep={dataBangLuong?.buocHienTai ?? 1} dataQuyTrinh={dataBangLuong?.duyetLanMot} />
			</div>

			<Tabs
				onChange={(val) => {
					setCurrenStep(val as ETypeView);
				}}
				defaultActiveKey={currentStep}
			>
				{Object.values(ETypeView)?.map((val) => (
					<Tabs.TabPane tab={val} key={val} />
				))}
			</Tabs>

			{currentStep === ETypeView.LUONG_NGACH_BAC_PHU_CAP && (
				<BangTongHop
					hideSelectTime
					dataBangLuong={dataBangLuong}
					typeView={ETypeView.LUONG_NGACH_BAC_PHU_CAP}
					dataThangProps={dataThang}
					dataNamProps={dataNam}
				/>
			)}
			{currentStep === ETypeView.BANG_THANH_TOAN_LAM_NGOAI_GIO && (
				<BangTongHop
					hideSelectTime
					dataBangLuong={dataBangLuong}
					typeView={ETypeView.BANG_THANH_TOAN_LAM_NGOAI_GIO}
					dataThangProps={dataThang}
					dataNamProps={dataNam}
				/>
			)}
			{currentStep === ETypeView.BANG_LUONG && (
				<BangTongHop
					hideSelectTime
					dataBangLuong={dataBangLuong}
					typeView={ETypeView.BANG_LUONG}
					dataThangProps={dataThang}
					dataNamProps={dataNam}
				/>
			)}

			<Modal
				visible={visibleModalChamCong}
				title={`Chi tiết bảng chấm công tháng ${recordChamCong?.thang} năm ${recordChamCong?.nam}`}
				onCancel={() => setVisibleModalChamCong(false)}
				footer={null}
				width={1000}
			></Modal>

			<Modal
				title={'Không duyệt bảng chấm công'}
				visible={visibleModalDuyet}
				onCancel={() => setVisibleModalDuyet(false)}
				footer={null}
				destroyOnClose
			>
				<Form
					layout={'vertical'}
					onFinish={(values) => {
						// handleUpdateTrangThai(id ?? '', ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA, values?.ghiChu);
					}}
				>
					<Form.Item name={'ghiChu'} label={'Ghi chú'} rules={[...rules.required]}>
						<Input.TextArea rows={3} />
					</Form.Item>

					<Form.Item>
						<div style={{ display: 'flex', justifyContent: 'center' }}>
							<Button style={{ marginRight: 8 }} type={'primary'} htmlType={'submit'}>
								Lưu
							</Button>
							<Button onClick={() => setVisibleModalDuyet(false)}>Đóng</Button>
						</div>
					</Form.Item>
				</Form>
			</Modal>
		</Card>
	);
};

export default BangLuongPage;
