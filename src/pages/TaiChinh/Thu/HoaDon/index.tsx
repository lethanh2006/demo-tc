import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import ModalExport from '@/components/Table/Export';
import ModalExpandable from '@/components/Table/ModalExpandable';
import { type IColumn } from '@/components/Table/typing';
import useCheckAccess from '@/hooks/useCheckAccess';
import SelectPhanVungCuaToi from '@/pages/Core/PhanVungUser/Select';
import FilterHocKy from '@/pages/DaoTao/HocKy/Filter';
import FilterKhoaNganh from '@/pages/DaoTao/KhoaNganh/Filter';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import { EMaTrangThaiThanhToan, EMauTrangThaiThanhToanTable, ETrangThaiThanhToan } from '@/services/TaiChinh/constant';
import { inputFormat } from '@/utils/utils';
import {
	AppstoreAddOutlined,
	CloseOutlined,
	EditOutlined,
	ExportOutlined,
	IssuesCloseOutlined,
	MenuOutlined,
	ReloadOutlined,
	SearchOutlined,
} from '@ant-design/icons';
import { Button, Card, Dropdown, Modal, Tag, notification } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';
import SelectDotThu from '../DotThu/components/Select';
import ModalThongKeChiTietKhoanThu from '../KhoanThu/components/ModalThongKe';
import ThongTinThanhToan from './ThanhToan/ThongTinThanhToan';
import ConfirmHuyHoaDon from './components/ConfirmHuy';
import ConfirmKetThucDotThu from './components/ConfirmKetThuc';
import Form from './components/Form';
import ImportCloseBill from './components/ImportPhieuThuDong';
import KiemTraCongNoSinhVien from './components/KiemTraCongNo';
import ModalCongNoChiTiet from './components/ModalCongNo';
import ModalCongNoChiTietLoaiKhoanThu from './components/ModalCongNoLoaiKhoanThu';
import ModalTuDongThanhToan from './components/ModalTuDong';

const HoaDonThuPage = (props: { idDotThu?: string }) => {
	const intl = useIntl();
	const { record: recHocKy } = useModel('daotao.hocky');
	const { getModel, page, limit, handleEdit, record, setRecord, capNhatTrangThaiCallbackModel } =
		useModel('thu.hoadon');
	const { record: recDotThu, setRecord: setRecDotThu, danhSach: danhSachDotThu } = useModel('thu.dotthu');
	const { record: recKhoa } = useModel('daotao.khoasinhvien');
	const { record: recNganh } = useModel('daotao.nganhdaotao');
	const { record: recPhanVung, danhSach: danhSachPhanVung, setRecord: setPhanVung } = useModel('core.phanvunguser');
	const [visibleModal, setVisibleModal] = useState<boolean>(false);
	const [visibleExport, setVisibleExport] = useState<boolean>(false);
	const [visibleCongNo, setVisibleCongNo] = useState<boolean>(false);
	const [visibleLoaiKhoanThu, setVisibleLoaiKhoanThu] = useState<boolean>(false);
	const [visibleTuDong, setVisibleTuDong] = useState<boolean>(false);
	const [visibleKhoanThu, setVisibleKhoanThu] = useState<boolean>(false);
	const [checkHoaDon, setCheckHoaDon] = useState<any>(undefined);
	const [visibleCancel, setVisibleCancel] = useState<boolean>(false);
	const [visibleCloseBill, setVisibleCloseBill] = useState<boolean>(false);
	const [visibleKiemTraCongNo, setVisibleKiemTraCongNo] = useState<boolean>(false);
	const [visibleKTDotThu, setVisibleKTDotThu] = useState<boolean>(false);
	const { idDotThu: dotThuCoDinh } = props;
	const allPhanVung = useCheckAccess('tai-chinh|all-partition');

	// Callback from MOMO
	useEffect(() => {
		if (window.location.href.includes('orderType=momo_wallet'))
			if (window.location.href.includes('resultCode=0'))
				notification.success({
					message: intl.formatMessage({ id: 'thongtinthu.phieuthu.thanh_cong' }),
					description: intl.formatMessage({ id: 'thongtinthu.phieuthu.thanh_toan_success' }),
				});
			else
				notification.warning({
					message: intl.formatMessage({ id: 'thongtinthu.phieuthu.that_bai' }),
					description: intl.formatMessage({ id: 'thongtinthu.phieuthu.thanh_toan_fail' }),
				});
	}, []);

	const getData = () =>
		(!!allPhanVung || !!recPhanVung?.dataPartitionCode) &&
		getModel(
			{
				idDotThu: dotThuCoDinh ?? recDotThu?._id,
				userMaKhoaSinhVien: recKhoa?.ma,
				userMaNganh: recNganh?.ma,
			},
			undefined,
			undefined,
			undefined,
			undefined,
			undefined,
			undefined,
			undefined,
			undefined,
			undefined,
			{ dataPartitionCode: recPhanVung?.dataPartitionCode },
		).then((res) => {
			// Sau khi thanh toán => Get lại danh sách và set lại record hóa đơn hiện tại
			if (record?._id) setRecord(res.find((item) => item._id === record._id));
		});

	const handleDetail = (rec: HoaDon.IRecord) => {
		setRecord(rec);
		setVisibleModal(true);
	};

	const onDelete = (rec: HoaDon.IRecord) => () => {
		setRecord(rec);
		setVisibleCancel(true);
	};

	const handleRecall = (rec: HoaDon.IRecord) => {
		Modal.confirm({
			title: intl.formatMessage({ id: 'thongtinthu.phieuthu.capnhat_trangthai.title' }),
			content: intl.formatMessage({ id: 'thongtinthu.phieuthu.capnhat_trangthai.confirm' }, { val: rec.identityCode }),
			onOk: () => capNhatTrangThaiCallbackModel('bill', rec.identityCode),
		});
	};

	const columns: IColumn<HoaDon.IRecord>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinthu.phieuthu.ma_hd' }),
			dataIndex: 'identityCode',
			align: 'center',
			filterType: 'string',
			width: 130,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.phieuthu.ma_sv' }),
			width: 130,
			dataIndex: 'userCode',
			align: 'center',
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.phieuthu.ho_ten' }),
			width: 160,
			dataIndex: 'userFullname',
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.phieuthu.trang_thai' }),
			dataIndex: 'status',
			align: 'center',
			width: 150,
			render: (val: EMaTrangThaiThanhToan) =>
				val && <Tag color={EMauTrangThaiThanhToanTable?.[val]}>{ETrangThaiThanhToan?.[val] ?? ''}</Tag>,
			filterType: 'select',
			filterData: Object.values(EMaTrangThaiThanhToan).map((item) => ({
				label: ETrangThaiThanhToan[item],
				value: item,
			})),
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.phieuthu.so_tien_phai_thu' }),
			width: 120,
			align: 'right',
			render: (val, rec) => {
				const totalAmountDue = rec?.billItems
					?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
					?.reduce((acc, item) => acc + ((item.amountDue ?? 0) - (item.amountDiscount ?? 0)), 0);
				return `${inputFormat(totalAmountDue ?? 0)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`;
			},
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.phieuthu.so_tien_da_thu' }),
			width: 120,
			align: 'right',
			render: (val, rec) => {
				const totalAmountDue = rec?.billItems
					?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
					?.reduce((acc, item) => acc + (item.amountPaid || 0), 0);
				return `${inputFormat(totalAmountDue ?? 0)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`;
			},
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.phieuthu.dot_thu' }),
			dataIndex: 'idDotThu',
			width: 180,
			render: (val, rec) => <ExpandText>{rec.dotThu?.tenDot}</ExpandText>,
			hide: !!dotThuCoDinh || !!recDotThu?._id,
			// filterType: 'customselect',
			// filterCustomSelect: <SelectDotThu multiple />,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.phieuthu.loai_khoan_thu' }),
			width: 280,
			render: (val, rec) => (
				<ExpandText>
					{rec?.billItems
						?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
						?.map((item) => <div key={item._id}>- {item.ten ?? item?.tenKhoanThu}</div>)}
				</ExpandText>
			),
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.phieuthu.lop' }),
			width: 120,
			dataIndex: 'userLopHanhChinh',
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.phieuthu.ma_nganh' }),
			width: 120,
			dataIndex: 'userMaNganh',
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.phieuthu.thao_tac' }),
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend
						tooltip={intl.formatMessage({ id: 'thongtinthu.phieuthu.thong_tin_thanh_toan' })}
						onClick={() => handleDetail(rec)}
						type='link'
						className='text-success'
						icon={<AppstoreAddOutlined />}
					/>
					<Dropdown
						menu={{
							items: [
								{
									key: 'edit',
									icon: <EditOutlined />,
									label: intl.formatMessage({ id: 'global.button.chinhsua' }),
									onClick: () => handleEdit(rec),
									disabled: [EMaTrangThaiThanhToan.DONG].includes(rec.status),
								},
								{
									key: 'recall',
									icon: <ReloadOutlined />,
									label: intl.formatMessage({ id: 'thongtinthu.phieuthu.thong_bao_trang_thai' }),
									onClick: () => handleRecall(rec),
								},
								{
									key: 'close',
									icon: <CloseOutlined />,
									label: intl.formatMessage({ id: 'thongtinthu.phieuthu.dong_phieu_thu' }),
									onClick: onDelete(rec),
									disabled: rec.status === EMaTrangThaiThanhToan.DONG,
									danger: true,
								},
							],
						}}
					>
						<Button type='link' icon={<MenuOutlined />} />
					</Dropdown>
				</>
			),
		},
	];

	const mainContent = () => (
		<>
			<TableBase
				columns={columns}
				getData={getData}
				params={{
					idDotThu: dotThuCoDinh ?? recDotThu?._id,
					userMaKhoaSinhVien: recKhoa?.ma,
					userMaNganh: recNganh?.ma,
				}}
				buttons={{ import: !!dotThuCoDinh || !!recDotThu?._id }}
				hideCard
				dependencies={[
					page,
					limit,
					dotThuCoDinh,
					recDotThu?._id,
					recKhoa?.ma,
					recNganh?.ma,
					recPhanVung?.dataPartitionCode,
				]}
				modelName='thu.hoadon'
				title={intl.formatMessage({ id: 'thongtinthu.phieuthu.title' })}
				Form={Form}
				formProps={{ getData, isDotThuCoDinh: !!dotThuCoDinh }}
				widthDrawer={1200}
				otherButtons={[
					<Dropdown
						menu={{
							items: [
								{
									key: 'invoice',
									label: intl.formatMessage({ id: 'thongtinthu.phieuthu.xuat_hoa_don' }),
									onClick: () => {
										setCheckHoaDon(true);
										setVisibleExport(true);
									},
								},
								{
									key: 'all',
									label: intl.formatMessage({ id: 'thongtinthu.phieuthu.toan_bo_du_lieu' }),
									onClick: () => {
										setCheckHoaDon(undefined);
										setVisibleExport(true);
									},
								},
								{
									key: 'debt',
									label: intl.formatMessage({ id: 'thongtinthu.phieuthu.bang_cong_no' }),
									onClick: () => setVisibleCongNo(true),
								},
								{
									key: 'debt_type',
									label: intl.formatMessage({ id: 'thongtinthu.phieuthu.bang_cong_no_loai_khoan_thu' }),
									onClick: () => setVisibleLoaiKhoanThu(true),
								},
								{
									key: 'debt_statistic',
									label: intl.formatMessage({ id: 'thongtinthu.phieuthu.thong_ke_loai_khoan_thu' }),
									onClick: () => setVisibleKhoanThu(true),
								},
							],
						}}
						key='1'
					>
						<ButtonExtend icon={<ExportOutlined />}>
							{intl.formatMessage({ id: 'global.button.xuatdulieu' })}
						</ButtonExtend>
					</Dropdown>,

					<ButtonExtend
						key='2'
						icon={<IssuesCloseOutlined />}
						onClick={() => setVisibleTuDong(true)}
						disabled={!recDotThu?._id}
						className='btn-success'
						tooltip={
							!recDotThu?._id
								? intl.formatMessage({ id: 'thongtinthu.phieuthu.chua_chon_dot_thu' })
								: intl.formatMessage({ id: 'thongtinthu.phieuthu.tooltip_tu_dong' })
						}
					>
						{intl.formatMessage({ id: 'thongtinthu.phieuthu.tat_toan' })}
					</ButtonExtend>,

					<Dropdown
						menu={{
							items: [
								{
									key: 'close',
									label: intl.formatMessage({ id: 'thongtinthu.phieuthu.theo_danh_sach' }),
									onClick: () => setVisibleCloseBill(true),
								},
								{
									key: 'end',
									label: intl.formatMessage({ id: 'thongtinthu.phieuthu.ket_thuc_dot_thu' }),
									danger: true,
									onClick: () => setVisibleKTDotThu(true),
									disabled: !recDotThu?._id,
								},
							],
						}}
						key='3'
					>
						<ButtonExtend
							danger
							icon={<CloseOutlined />}
							tooltip={intl.formatMessage({ id: 'thongtinthu.phieuthu.dong_phieu_thu' })}
						/>
					</Dropdown>,

					<ButtonExtend
						key='4'
						icon={<SearchOutlined />}
						onClick={() => setVisibleKiemTraCongNo(true)}
						tooltip={intl.formatMessage({ id: 'thongtinthu.phieuthu.kiem_tra_cong_no' })}
						hidden={!!dotThuCoDinh}
					/>,
				]}
			>
				<FilterKhoaNganh notDefault>
					{!dotThuCoDinh ? (
						<FilterHocKy isSetHocKy allowClear>
							<SelectDotThu
								value={recDotThu?._id}
								onChange={(val: any) => {
									setRecDotThu(danhSachDotThu.find((item) => item._id === val));
								}}
								style={{ width: 300 }}
								allowClear
								// isSetRecord
								condition={{ maHocKy: recHocKy?.ma }}
							/>
						</FilterHocKy>
					) : null}
				</FilterKhoaNganh>
			</TableBase>

			<ModalExpandable
				open={visibleModal}
				onCancel={() => setVisibleModal(false)}
				okButtonProps={{ style: { display: 'none' } }}
				cancelText={intl.formatMessage({ id: 'thongtinthu.phieuthu.close' })}
				width={1100}
				title={`${intl.formatMessage({ id: 'thongtinthu.phieuthu.thanh_toan_title' })} ${record?.identityCode ?? ''}`}
			>
				<ThongTinThanhToan getData={getData} />
			</ModalExpandable>

			<ModalExport
				visible={visibleExport}
				modelName='thu.hoadon'
				onCancel={() => setVisibleExport(false)}
				fileName={intl.formatMessage({ id: 'thongtinthu.phieuthu.file_name' })}
				condition={{
					idDotThu: dotThuCoDinh ?? recDotThu?._id,
					userMaKhoaSinhVien: recKhoa?.ma,
					userMaNganh: recNganh?.ma,
					xuatKhoanThuCanXuatHoaDon: checkHoaDon,
				}}
			/>

			<ModalCongNoChiTiet visible={visibleCongNo} setVisible={setVisibleCongNo} />

			<ModalCongNoChiTietLoaiKhoanThu visible={visibleLoaiKhoanThu} setVisible={setVisibleLoaiKhoanThu} />

			<ModalTuDongThanhToan visible={visibleTuDong} setVisible={setVisibleTuDong} getData={getData} />

			<ModalThongKeChiTietKhoanThu visible={visibleKhoanThu} setVisible={setVisibleKhoanThu} />

			<ConfirmHuyHoaDon visible={visibleCancel} setVisible={setVisibleCancel} getData={getData} />

			<ImportCloseBill visible={visibleCloseBill} setVisible={setVisibleCloseBill} getData={getData} />

			<KiemTraCongNoSinhVien visible={visibleKiemTraCongNo} setVisible={setVisibleKiemTraCongNo} />

			<ConfirmKetThucDotThu visible={visibleKTDotThu} setVisible={setVisibleKTDotThu} getData={getData} />
		</>
	);

	if (!!dotThuCoDinh) return mainContent();
	return (
		<Card
			title={intl.formatMessage({ id: 'thongtinthu.phieuthu.title' })}
			extra={
				<>
					<SelectPhanVungCuaToi
						style={{ width: 200 }}
						value={recPhanVung?.dataPartitionCode}
						isSetRecord
						onChange={(val) => setPhanVung(danhSachPhanVung.find((item) => item.dataPartitionCode === val))}
						size='small'
					/>
				</>
			}
		>
			{mainContent()}
		</Card>
	);
};

export default HoaDonThuPage;
