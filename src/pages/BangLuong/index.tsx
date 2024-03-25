import { history, useModel } from 'umi';
import { Button, Card, Form, Input, Modal, Select, Space, Steps, Tabs } from 'antd';
import { useEffect, useState } from 'react';
import rules from '@/utils/rules';
import { ETypeView } from '@/services/DanhMuc/LoaiBangLuong/constants';
import BangTongHop from '@/pages/BangLuong/components/BangTongHop';
import { ELoaiBangLuong } from '@/services/ToChucNhanSu/BangLuong/constants';
import MyDatePicker from '@/components/MyDatePicker';
import moment from 'moment/moment';
import ViewQuyTrinh from '@/pages/BangLuong/QuyTrinh';

const { Step } = Steps;
const BangLuongPage = () => {
	const { recordChamCong, handleCheckQuyenGiamDoc, dataQuyen, handleGetDetailData, dataBangLuong, setPage } =
		useModel('tochucnhansu.bangluong');

	const [visibleModalChamCong, setVisibleModalChamCong] = useState<boolean>(false);
	const [visibleModalDuyet, setVisibleModalDuyet] = useState<boolean>(false);
	const [currentStep, setCurrenStep] = useState<ETypeView>(ETypeView.BANG_LUONG);

	const [dataThang, setDataThang] = useState<number>(moment().month());
	const [dataNam, setDataNam] = useState<number>(moment().year());

	const query = history?.location?.query;

	const dataGhiChu =
		query?.type === ELoaiBangLuong.LUONG_CO_BAN
			? dataBangLuong?.ghiChu
			: query?.type === ELoaiBangLuong.LAM_THEM_GIO
			? dataBangLuong?.ghiChuLamThemGio
			: dataBangLuong?.ghiChuLuongDotHai;

	const trangThaiBangLuong =
		query?.type === ELoaiBangLuong.LAM_THEM_GIO
			? dataBangLuong?.trangThaiDuyetLamThem
			: query?.type === ELoaiBangLuong.LUONG_CO_BAN
			? dataBangLuong?.trangThaiDuyet
			: dataBangLuong?.trangThaiDuyetDotHai;

	useEffect(() => {
		if (history?.location?.query) {
			// const { query } = history?.location;
			// @ts-ignore
			// handleGetDetailData(id, query?.thang, query?.nam);
		}
		if (!dataQuyen) {
			handleCheckQuyenGiamDoc();
		}
	}, []);

	return (
		<Card
			title={
				<>
					<Space style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
						<Space style={{ alignItems: 'center' }}>
							{/*<div>*/}
							{/*	<Button*/}
							{/*		type={'link'}*/}
							{/*		icon={<LeftOutlined />}*/}
							{/*		onClick={() => {*/}
							{/*			// history.push(`/bang-luong/bang-luong-page`);*/}
							{/*			window.history.back();*/}
							{/*		}}*/}
							{/*	>*/}
							{/*		Quay lại*/}
							{/*	</Button>*/}
							{/*</div>*/}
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
			{/*<Descriptions>*/}
			{/*	<Descriptions.Item label='Đơn vị'>{dataBangLuong?.ten}</Descriptions.Item>*/}
			{/*	<Descriptions.Item label='Thời gian'>*/}
			{/*		Tháng {dataBangLuong?.thang}/{dataBangLuong?.nam}*/}
			{/*	</Descriptions.Item>*/}
			{/*	<Descriptions.Item label='Trạng thái'>*/}
			{/*		<Tag*/}
			{/*			color={*/}
			{/*				MapColorETrangThaiDuyetLuong?.[*/}
			{/*					(query?.type === ELoaiBangLuong.LUONG_CO_BAN*/}
			{/*						? dataBangLuong?.trangThaiDuyet*/}
			{/*						: query?.type === ELoaiBangLuong.LAM_THEM_GIO*/}
			{/*						? dataBangLuong?.trangThaiDuyetLamThem*/}
			{/*						: dataBangLuong?.trangThaiDuyetDotHai) as ETrangThaiDuyetLuong*/}
			{/*				]*/}
			{/*			}*/}
			{/*		>*/}
			{/*			{query?.type === ELoaiBangLuong.LUONG_CO_BAN*/}
			{/*				? dataBangLuong?.trangThaiDuyet*/}
			{/*				: query?.type === ELoaiBangLuong.LAM_THEM_GIO*/}
			{/*				? dataBangLuong?.trangThaiDuyetLamThem*/}
			{/*				: dataBangLuong?.trangThaiDuyetDotHai}*/}
			{/*		</Tag>*/}
			{/*	</Descriptions.Item>*/}
			{/*	{dataGhiChu && trangThaiBangLuong === ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA && (*/}
			{/*		<Descriptions.Item label='Lý do' span={24}>*/}
			{/*			{query?.type === ELoaiBangLuong.LUONG_CO_BAN*/}
			{/*				? dataBangLuong?.ghiChu*/}
			{/*				: query?.type === ELoaiBangLuong.LAM_THEM_GIO*/}
			{/*				? dataBangLuong?.ghiChuLamThemGio*/}
			{/*				: dataBangLuong?.ghiChuLuongDotHai}*/}
			{/*		</Descriptions.Item>*/}
			{/*	)}*/}
			{/*</Descriptions>*/}
			<div style={{ marginBottom: 12 }}>
				<ViewQuyTrinh />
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
			{/*<Steps*/}
			{/*	current={currentStep}*/}
			{/*	onChange={(val) => {*/}
			{/*		setCurrenStep(val);*/}
			{/*		setPage(1);*/}
			{/*	}}*/}
			{/*	style={{ marginBottom: 16 }}*/}
			{/*>*/}
			{/*	{Object.values(ETypeView)?.map((val) => (*/}
			{/*		<Step title={val} />*/}
			{/*	))}*/}
			{/*</Steps>*/}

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
