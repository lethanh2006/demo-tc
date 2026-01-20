import MyDatePicker from '@/components/MyDatePicker';
import BangTongHop from '@/pages/BangLuong/components/BangTongHop';
import ViewQuyTrinh from '@/pages/BangLuong/QuyTrinh';
import { ETypeView, MapETypeView } from '@/services/DanhMuc/LoaiBangLuong/constants';
import dayjs from '@/utils/dayjs';
import rules from '@/utils/rules';
import { history } from '@@/core/history';
import { Button, Card, Form, Input, Modal, Select, Space, Tabs } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl, useModel, useSearchParams } from 'umi';

const BangLuongPage = () => {
	const intl = useIntl();
	const [searchParams] = useSearchParams();
	const { recordChamCong, handleGetDetailData, dataBangLuong } = useModel('tochucnhansu.bangluong');

	const [visibleModalChamCong, setVisibleModalChamCong] = useState<boolean>(false);
	const [visibleModalDuyet, setVisibleModalDuyet] = useState<boolean>(false);
	const [currentStep, setCurrenStep] = useState<ETypeView>(ETypeView.BANG_LUONG);

	const [dataThang, setDataThang] = useState<number>(dayjs().month() + 1);
	const [dataNam, setDataNam] = useState<number>(dayjs().year());

	const thang = searchParams.get('thang');
	const nam = searchParams.get('nam');

	const thangNumber = Number(thang);
	const namNumber = Number(nam);

	useEffect(() => {
		if (thangNumber && namNumber) {
			setDataThang(thangNumber);
			setDataNam(namNumber);
		}
	}, [thangNumber, namNumber]);

	useEffect(() => {
		if (thang && nam) {
			handleGetDetailData(thang, nam);
		}
	}, [thang, nam]);

	return (
		<Card
			title={
				<>
					<Space style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
						<Space style={{ alignItems: 'center' }}>
							<div>{intl.formatMessage({ id: 'thongtinchi.bangluong.bangluong.title' })}</div>
						</Space>
						<Space>
							<Select
								style={{ width: 120 }}
								value={dataThang}
								onChange={(value) => {
									history.push(`/chi/bang-luong?thang=${value}&nam=${dataNam}`);
								}}
								placeholder={intl.formatMessage({ id: 'thongtinchi.bangluong.chonthang' })}
								options={Array.from({ length: 12 }, (_, index) => index + 1).map((val) => ({
									value: val,
									label: intl.formatMessage({ id: 'thongtinchi.bangluong.thang' }, { val }),
								}))}
							/>

							<MyDatePicker
								style={{ width: 120 }}
								value={dayjs().set('year', dataNam)}
								pickerStyle='year'
								format='YYYY'
								onChange={(val) => {
									const year = dayjs(val).year();
									history.push(`/chi/bang-luong?thang=${dataThang}&nam=${year}`);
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
				{Object.values(ETypeView)?.map((val) => <Tabs.TabPane tab={MapETypeView?.[val]} key={val} />)}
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
					notHasInit
				/>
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

export default BangLuongPage;
