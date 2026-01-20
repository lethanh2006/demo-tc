import { ETrangThaiDuyetLuong, MapColorETrangThaiDuyetLuong } from '@/services/DanhMuc/LoaiBangLuong/constants';
import dayjs from '@/utils/dayjs';
import { InfoCircleOutlined } from '@ant-design/icons';
import { Space, Steps, Tag, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl } from 'umi';
const { Step } = Steps;

interface IProps {
	currentStep?: number;
	dataQuyTrinh?: Setting.IThongTinBuocQuyTrinhDetail[];
}

const ViewQuyTrinh = (props: IProps) => {
	const intl = useIntl();
	const { dataQuyTrinh } = props;
	const [currentStep, setCurrentStep] = useState<number>(0);
	// const { fetchSettingMapModel, settingMap, updateSettingModel } = useModel('danhmuc.loaibangluong');
	// const [dataQuyTrinh, setDataQuyTrinh] = useState<Setting.IRecordDataCauHinh[]>([]);
	//
	// const getData = () => {
	// 	fetchSettingMapModel(SettingKey.QUY_TRINH_DUYET_LUONG).then(() => {
	// 		const dataQuyTrinhRes = settingMap?.QUY_TRINH_DUYET_LUONG?.value ?? [];
	// 		setDataQuyTrinh(dataQuyTrinhRes);
	// 	});
	// };
	//
	// useEffect(() => {
	// 	getData();
	// }, []);

	const handleCalCurrentStep = () => {
		setCurrentStep(0);
		if (dataQuyTrinh) {
			for (let i = 0; i < dataQuyTrinh?.length; i++) {
				if (dataQuyTrinh?.[i]?.trangThaiDuyet) {
					if (i === dataQuyTrinh?.length - 1) setCurrentStep(i);
					else setCurrentStep(i + 1);
				} else {
					break;
				}
			}
		}
	};

	useEffect(() => {
		handleCalCurrentStep();
	}, [dataQuyTrinh]);

	return (
		<>
			<Steps current={currentStep}>
				{dataQuyTrinh?.map((val) => {
					return (
						<Step
							title={
								<>
									<div>{val?.tenDonVi}</div>
									{/*<Typography.Text italic style={{fontSize:11}}>({val?.yeuCauTruongDonVi ? 'Trưởng đơn vị duyệt' : 'Nhân sự duyệt'})</Typography.Text>*/}
								</>
							}
							description={
								<>
									<div>
										(
										{val?.yeuCauTruongDonVi
											? intl.formatMessage({ id: 'thongtinchi.bangluong.truongdonviduyet' })
											: intl.formatMessage({ id: 'thongtinchi.bangluong.nhansuduyet' })}
										)
									</div>
									{val?.trangThaiDuyet && (
										<Space>
											<div>
												{val?.trangThaiDuyet ? (
													<Tag color={MapColorETrangThaiDuyetLuong?.[val?.trangThaiDuyet as ETrangThaiDuyetLuong]}>
														{val?.trangThaiDuyet}
													</Tag>
												) : (
													''
												)}
											</div>
											<Tooltip
												title={
													<>
														<div>
															{intl.formatMessage({ id: 'thongtinchi.bangluong.nguoiduyet' })}: {val?.nguoiDuyet}
														</div>
														{val?.thoiGianDuyet && (
															<div>
																{intl.formatMessage({ id: 'thongtinchi.bangluong.thoigianduyet' })}:{' '}
																{dayjs(val?.thoiGianDuyet).format('DD/MM/YYYY HH:mm')}
															</div>
														)}

														{val?.ghiChu && (
															<div>
																{intl.formatMessage({ id: 'thongtinchi.bangluong.ghichu' })}: {val?.ghiChu}
															</div>
														)}
													</>
												}
											>
												<InfoCircleOutlined />
											</Tooltip>
										</Space>
									)}
								</>
							}
						/>
					);
				})}
			</Steps>
		</>
	);
};
export default ViewQuyTrinh;
