import BangTongHop from '@/pages/BangLuong/components/BangTongHop';
import PhaseSecond from '@/pages/BangLuong/PhaseSecond';
import {
	ETrangThaiDuyetLuong,
	ETypeView,
	MapColorETrangThaiDuyetLuong,
} from '@/services/DanhMuc/LoaiBangLuong/constants';
import { ELoaiBangLuong } from '@/services/ToChucNhanSu/BangLuong/constants';
import rules from '@/utils/rules';
import { LeftOutlined } from '@ant-design/icons';
import { Button, Card, Descriptions, Form, Input, Modal, Space, Tag } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl, useModel, useParams, useSearchParams } from 'umi';

// const { Step } = Steps;
const DetailBangChamCong = () => {
	const intl = useIntl();
	const { id } = useParams<{ id: string }>();
	const [searchParams] = useSearchParams();
	const { recordChamCong, handleCheckQuyenGiamDoc, dataQuyen, handleGetDetailData, dataBangLuong } =
		useModel('tochucnhansu.bangluong');

	const [visibleModalChamCong, setVisibleModalChamCong] = useState<boolean>(false);
	const [visibleModalDuyet, setVisibleModalDuyet] = useState<boolean>(false);
	// const [currentStep, setCurrenStep] = useState<number>(0);

	const type = searchParams.get('type');
	const thang = Number(searchParams.get('thang'));
	const nam = Number(searchParams.get('nam'));

	const dataGhiChu =
		type === ELoaiBangLuong.LUONG_CO_BAN
			? dataBangLuong?.ghiChu
			: type === ELoaiBangLuong.LAM_THEM_GIO
				? dataBangLuong?.ghiChuLamThemGio
				: dataBangLuong?.ghiChuLuongDotHai;

	const trangThaiBangLuong =
		type === ELoaiBangLuong.LAM_THEM_GIO
			? dataBangLuong?.trangThaiDuyetLamThem
			: type === ELoaiBangLuong.LUONG_CO_BAN
				? dataBangLuong?.trangThaiDuyet
				: dataBangLuong?.trangThaiDuyetDotHai;

	useEffect(() => {
		if (id) {
			// const { query } = history?.location;
			// @ts-ignore
			handleGetDetailData(id, thang, nam);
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
									{intl.formatMessage({ id: 'thongtinchi.bangluong.quaylai' })}
								</Button>
							</div>
							<div>{intl.formatMessage({ id: 'thongtinchi.bangluong.genericTitle' })}</div>
						</Space>
					</Space>
				</>
			}
		>
			<Descriptions>
				<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.bangluong.donvi' })}>
					{dataBangLuong?.ten}
				</Descriptions.Item>
				<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.bangluong.tonghopchitiet.thoigian' })}>
					{intl.formatMessage({ id: 'thongtinchi.bangluong.thang' }, { val: dataBangLuong?.thang })}/
					{dataBangLuong?.nam}
				</Descriptions.Item>
				<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.bangluong.trangthai' })}>
					<Tag
						color={
							MapColorETrangThaiDuyetLuong?.[
								(type === ELoaiBangLuong.LUONG_CO_BAN
									? dataBangLuong?.trangThaiDuyet
									: type === ELoaiBangLuong.LAM_THEM_GIO
										? dataBangLuong?.trangThaiDuyetLamThem
										: dataBangLuong?.trangThaiDuyetDotHai) as ETrangThaiDuyetLuong
							]
						}
					>
						{type === ELoaiBangLuong.LUONG_CO_BAN
							? dataBangLuong?.trangThaiDuyet
							: type === ELoaiBangLuong.LAM_THEM_GIO
								? dataBangLuong?.trangThaiDuyetLamThem
								: dataBangLuong?.trangThaiDuyetDotHai}
					</Tag>
				</Descriptions.Item>
				{dataGhiChu && trangThaiBangLuong === ETrangThaiDuyetLuong.YEU_CAU_CHINH_SUA && (
					<Descriptions.Item label={intl.formatMessage({ id: 'thongtinchi.bangluong.lydo' })} span={24}>
						{type === ELoaiBangLuong.LUONG_CO_BAN
							? dataBangLuong?.ghiChu
							: type === ELoaiBangLuong.LAM_THEM_GIO
								? dataBangLuong?.ghiChuLamThemGio
								: dataBangLuong?.ghiChuLuongDotHai}
					</Descriptions.Item>
				)}
			</Descriptions>

			{type === ELoaiBangLuong.LUONG_CO_BAN && (
				<BangTongHop dataBangLuong={dataBangLuong} idDonVi={id} typeView={ETypeView.LUONG_NGACH_BAC_PHU_CAP} />
			)}
			{type === ELoaiBangLuong.LAM_THEM_GIO && (
				<BangTongHop dataBangLuong={dataBangLuong} idDonVi={id} typeView={ETypeView.BANG_THANH_TOAN_LAM_NGOAI_GIO} />
			)}
			{type === ELoaiBangLuong.LUONG_TANG_THEM && (
				<>
					<PhaseSecond idDonVi={id} />
				</>
			)}

			<Modal
				open={visibleModalChamCong}
				title={intl.formatMessage(
					{ id: 'thongtinchi.bangluong.chitietchamcong' },
					{ thang: recordChamCong?.thang, nam: recordChamCong?.nam },
				)}
				onCancel={() => setVisibleModalChamCong(false)}
				footer={null}
				width={1000}
			></Modal>

			<Modal
				title={intl.formatMessage({ id: 'thongtinchi.bangluong.khongduyetchamcong' })}
				open={visibleModalDuyet}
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
					<Form.Item
						name={'ghiChu'}
						label={intl.formatMessage({ id: 'thongtinchi.bangluong.ghichu' })}
						rules={[...rules.required]}
					>
						<Input.TextArea rows={3} />
					</Form.Item>

					<Form.Item>
						<div style={{ display: 'flex', justifyContent: 'center' }}>
							<Button style={{ marginRight: 8 }} type={'primary'} htmlType={'submit'}>
								{intl.formatMessage({ id: 'thongtinchi.bangluong.luu' })}
							</Button>
							<Button onClick={() => setVisibleModalDuyet(false)}>
								{intl.formatMessage({ id: 'global.button.dong' })}
							</Button>
						</div>
					</Form.Item>
				</Form>
			</Modal>
		</Card>
	);
};

export default DetailBangChamCong;
