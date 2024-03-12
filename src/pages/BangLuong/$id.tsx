import { history, useModel } from 'umi';
import { Button, Card, Descriptions, Form, Input, Modal, Space, Steps, Tag } from 'antd';
import { LeftOutlined } from '@ant-design/icons';
import { useEffect, useState } from 'react';
import rules from '@/utils/rules';
import { ETrangThaiDuyetLuong, ETypeView, MapColorETrangThaiDuyetLuong } from '@/services/DanhMuc/LoaiBangLuong/constants';
import BangTongHop from '@/pages/BangLuong/components/BangTongHop';

const { Step } = Steps;
const DetailBangChamCong = ({
	match: {
		params: { id },
	},
}: {
	match: { params: { id: string } };
}) => {
	const {
		recordChamCong,
		handleCheckQuyenGiamDoc,
		dataQuyen,
		handleGetDetailData,
		dataBangLuong,
	} = useModel('tochucnhansu.bangluong');

	const [visibleModalChamCong, setVisibleModalChamCong] = useState<boolean>(false);
	const [visibleModalDuyet, setVisibleModalDuyet] = useState<boolean>(false);
	const [currentStep, setCurrenStep] = useState<number>(0);

	useEffect(() => {
		if (id && history?.location?.query) {
			const { query } = history?.location;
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
										history.push(`/bang-luong/bang-luong-page`);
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
					<Tag color={MapColorETrangThaiDuyetLuong?.[dataBangLuong?.trangThai as ETrangThaiDuyetLuong]}>
						{dataBangLuong?.trangThai}
					</Tag>
				</Descriptions.Item>
				{dataBangLuong?.ghiChu && dataBangLuong?.trangThai === ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA && (
					<Descriptions.Item label='Lý do' span={24}>
						{dataBangLuong?.ghiChu}
					</Descriptions.Item>
				)}
			</Descriptions>

			<Steps current={currentStep} onChange={(val) => setCurrenStep(val)} style={{ marginBottom: 16 }}>
				{Object.values(ETypeView)?.map((val) => (
					<Step title={val} />
				))}
				{/*<Step title='Lương theo ngạch bậc, phụ cấp' />*/}
				{/*<Step title='Bảng thanh toán tiền làm ngoài giờ' />*/}
				{/*<Step title='Bảng lương' />*/}
			</Steps>

			{currentStep === 0 && (
				<BangTongHop dataBangLuong={dataBangLuong} idDonVi={id} typeView={ETypeView.LUONG_NGACH_BAC_PHU_CAP} />
			)}
			{currentStep === 1 && (
				<BangTongHop dataBangLuong={dataBangLuong} idDonVi={id} typeView={ETypeView.BANG_THANH_TOAN_LAM_NGOAI_GIO} />
			)}
			{currentStep === 2 && <BangTongHop dataBangLuong={dataBangLuong} idDonVi={id} typeView={ETypeView.BANG_LUONG} />}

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
