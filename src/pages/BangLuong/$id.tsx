import { history, useModel } from 'umi';
import { Button, Card, Descriptions, Form, Input, Modal, Space, Tag } from 'antd';
import { LeftOutlined } from '@ant-design/icons';
import { useEffect, useState } from 'react';
import rules from '@/utils/rules';
import {
	ETrangThaiDuyetLuong,
	ETypeView,
	MapColorETrangThaiDuyetLuong,
} from '@/services/DanhMuc/LoaiBangLuong/constants';
import BangTongHop from '@/pages/BangLuong/components/BangTongHop';
import { ELoaiBangLuong } from '@/services/ToChucNhanSu/BangLuong/constants';
import PhaseSecond from '@/pages/BangLuong/PhaseSecond';

// const { Step } = Steps;
const DetailBangChamCong = ({
	match: {
		params: { id },
	},
}: {
	match: { params: { id: string } };
}) => {
	const { recordChamCong, handleCheckQuyenGiamDoc, dataQuyen, handleGetDetailData, dataBangLuong } =
		useModel('tochucnhansu.bangluong');

	const [visibleModalChamCong, setVisibleModalChamCong] = useState<boolean>(false);
	const [visibleModalDuyet, setVisibleModalDuyet] = useState<boolean>(false);
	// const [currentStep, setCurrenStep] = useState<number>(0);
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
		if (id && history?.location?.query) {
			// const { query } = history?.location;
			// @ts-ignore
			handleGetDetailData(id, query?.thang, query?.nam);
		}
		if (!dataQuyen) {
			handleCheckQuyenGiamDoc();
		}
	}, [id]);

	return (
		<Card
			title={
				<>
					<Space style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
						<Space style={{ alignItems: 'center' }}>
							<div>
								<Button
									type={'link'}
									icon={<LeftOutlined />}
									onClick={() => {
										// history.push(`/bang-luong/bang-luong-page`);
										window.history.back();
									}}
								>
									Quay lại
								</Button>
							</div>
							<div>Bảng lương</div>
						</Space>
					</Space>
				</>
			}
		>
			<Descriptions>
				<Descriptions.Item label='Đơn vị'>{dataBangLuong?.ten}</Descriptions.Item>
				<Descriptions.Item label='Thời gian'>
					Tháng {dataBangLuong?.thang}/{dataBangLuong?.nam}
				</Descriptions.Item>
				<Descriptions.Item label='Trạng thái'>
					<Tag
						color={
							MapColorETrangThaiDuyetLuong?.[
								(query?.type === ELoaiBangLuong.LUONG_CO_BAN
									? dataBangLuong?.trangThaiDuyet
									: query?.type === ELoaiBangLuong.LAM_THEM_GIO
									? dataBangLuong?.trangThaiDuyetLamThem
									: dataBangLuong?.trangThaiDuyetDotHai) as ETrangThaiDuyetLuong
							]
						}
					>
						{query?.type === ELoaiBangLuong.LUONG_CO_BAN
							? dataBangLuong?.trangThaiDuyet
							: query?.type === ELoaiBangLuong.LAM_THEM_GIO
							? dataBangLuong?.trangThaiDuyetLamThem
							: dataBangLuong?.trangThaiDuyetDotHai}
					</Tag>
				</Descriptions.Item>
				{dataGhiChu && trangThaiBangLuong === ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA && (
					<Descriptions.Item label='Lý do' span={24}>
						{query?.type === ELoaiBangLuong.LUONG_CO_BAN
							? dataBangLuong?.ghiChu
							: query?.type === ELoaiBangLuong.LAM_THEM_GIO
							? dataBangLuong?.ghiChuLamThemGio
							: dataBangLuong?.ghiChuLuongDotHai}
					</Descriptions.Item>
				)}
			</Descriptions>

			{/*<Steps current={currentStep} onChange={(val) => setCurrenStep(val)} style={{ marginBottom: 16 }}>*/}
			{/*	{Object.values(ETypeView)?.map((val) => (*/}
			{/*		<Step title={val} />*/}
			{/*	))}*/}
			{/*</Steps>*/}

			{/*{currentStep === 0 && (*/}
			{/*	<BangTongHop dataBangLuong={dataBangLuong} idDonVi={id} typeView={ETypeView.LUONG_NGACH_BAC_PHU_CAP} />*/}
			{/*)}*/}
			{/*{currentStep === 1 && (*/}
			{/*	<BangTongHop dataBangLuong={dataBangLuong} idDonVi={id} typeView={ETypeView.BANG_THANH_TOAN_LAM_NGOAI_GIO} />*/}
			{/*)}*/}
			{/*{currentStep === 2 && <BangTongHop dataBangLuong={dataBangLuong} idDonVi={id} typeView={ETypeView.BANG_LUONG} />}*/}

			{query?.type === ELoaiBangLuong.LUONG_CO_BAN && (
				<BangTongHop dataBangLuong={dataBangLuong} idDonVi={id} typeView={ETypeView.LUONG_NGACH_BAC_PHU_CAP} />
			)}
			{query?.type === ELoaiBangLuong.LAM_THEM_GIO && (
				<BangTongHop dataBangLuong={dataBangLuong} idDonVi={id} typeView={ETypeView.BANG_THANH_TOAN_LAM_NGOAI_GIO} />
			)}
			{query?.type === ELoaiBangLuong.LUONG_TANG_THEM && (
				<>
					<PhaseSecond idDonVi={id} dataBangLuong={dataBangLuong} />
				</>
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

export default DetailBangChamCong;
