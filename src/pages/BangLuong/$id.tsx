import { history, useModel } from 'umi';
import { Button, Card, Form, Input, Modal, Space, Steps, Tag } from 'antd';
import {  LeftOutlined } from '@ant-design/icons';
import { useEffect, useState } from 'react';
import rules from '@/utils/rules';
import LuongTheoNgach from '@/pages/BangLuong/components/LuongTheoNgach/LuongTheoNgach';
import LuongNgoaiGio from '@/pages/BangLuong/components/LuongNgoaiGio/LuongNgoaiGio';
import BangLuongDetail from './components/BangLuong/BangLuong';
import {BangLuong} from "@/services/BangLuong/typings";
const { Step } = Steps;
const DetailBangChamCong = ({
	match: {
		params: { id },
	},
}: {
	match: { params: { id: string } };
}) => {
	const { getModel, setRecordChamCong, recordChamCong } = useModel('bangluong.bangluong');
	const [dataBangChamCong, setDataBangChamCong] = useState<BangLuong.Record>();

	const [visibleModalChamCong, setVisibleModalChamCong] = useState<boolean>(false);
	const [visibleModalDuyet, setVisibleModalDuyet] = useState<boolean>(false);
	const [currentStep, setCurrenStep] = useState<number>(0);
	const handleGetDetailData = async (idDonVi: string, thang?: string, nam?: string) => {
		try {
			// const res = await getDetailData(idDonVi, thang, nam);
			// if (res) {
			// 	setDataBangChamCong(res?.data?.data);
			// }
		} catch (e) {
			console.log(e);
		}
	};

	useEffect(() => {
		if (id && history?.location?.query) {
			const { query } = history?.location;
			// @ts-ignore
			handleGetDetailData(id, query?.thang, query?.nam);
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
										history.push(`/trien-khai-che-do-chinh-sach/bang-luong`);
									}}
								>
									Quay lại
								</Button>
							</div>
							<div>
								Bảng lương đơn vị {dataBangChamCong?.ten} tháng {dataBangChamCong?.thang} năm {dataBangChamCong?.nam}
							</div>
							{/*<Tag color={MapColorETrangThaiDuyetLuong?.[dataBangChamCong?.trangThai as ETrangThaiDuyetLuong]}>*/}
							{/*	{dataBangChamCong?.trangThai}*/}
							{/*</Tag>*/}
						</Space>
						{/*{dataBangChamCong?.trangThai === ETrangThaiDuyetLuong.CHO_DUYET && (*/}
						{/*  <Space>*/}
						{/*    <Popconfirm*/}
						{/*      title={'Bạn có chắc chắn muốn duyệt bảng chấm công này ?'}*/}
						{/*      onConfirm={() => {*/}
						{/*      */}
						{/*      }}*/}
						{/*    >*/}
						{/*      <Button icon={<CheckOutlined />} type={'primary'}>*/}
						{/*        Duyệt*/}
						{/*      </Button>*/}
						{/*    </Popconfirm>*/}
						{/*    <Button danger icon={<CloseOutlined />} onClick={() => setVisibleModalDuyet(true)}>*/}
						{/*      Không duyệt*/}
						{/*    </Button>*/}
						{/*  </Space>*/}
						{/*)}*/}
					</Space>
					{/*{dataBangChamCong?.ghiChu && dataBangChamCong?.trangThai === ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA && (*/}
					{/*  <div>Ghi chú: {dataBangChamCong?.ghiChu}</div>*/}
					{/*)}*/}
				</>
			}
		>
			<Steps current={currentStep} onChange={(val) => setCurrenStep(val)} style={{ marginBottom: 16 }}>
				<Step title='Lương theo ngạch bậc, phụ cấp' />
				<Step title='Bảng thanh toán tiền làm ngoài giờ' />
				<Step title='Bảng lương' />
			</Steps>
			{currentStep === 0 && <LuongTheoNgach idDonVi={id}/>}
			{currentStep === 1 && <LuongNgoaiGio idDonVi={id}/>}
			{currentStep === 2 && <BangLuongDetail idDonVi={id}/>}
			<Modal
				visible={visibleModalChamCong}
				title={`Chi tiết bảng chấm công tháng ${recordChamCong?.thang} năm ${recordChamCong?.nam}`}
				onCancel={() => setVisibleModalChamCong(false)}
				footer={null}
				width={1000}
			>

			</Modal>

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
