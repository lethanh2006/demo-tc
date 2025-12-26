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
import { useModel } from 'umi';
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
				notification.success({ message: 'Thành công', description: 'Thanh toán công nợ thành công' });
			else notification.warning({ message: 'Thất bại', description: 'Thanh toán thất bại' });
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
			title: 'Xác nhận cập nhật trạng thái thu',
			content: `Bạn có chắc chắn muốn cập nhật trạng thái phiếu thu "${rec.identityCode}" không?`,
			onOk: () => capNhatTrangThaiCallbackModel('bill', rec.identityCode),
		});
	};

	const columns: IColumn<HoaDon.IRecord>[] = [
		{
			title: 'Mã HĐ',
			dataIndex: 'identityCode',
			align: 'center',
			filterType: 'string',
			width: 130,
		},
		{
			title: 'Mã SV/CCCD',
			width: 130,
			dataIndex: 'userCode',
			align: 'center',
			filterType: 'string',
		},
		{
			title: 'Họ tên',
			width: 160,
			dataIndex: 'userFullname',
			filterType: 'string',
		},
		{
			title: 'Trạng thái',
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
			title: 'Số tiền phải thu',
			width: 120,
			align: 'right',
			render: (val, rec) => {
				const totalAmountDue = rec?.billItems
					?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
					?.reduce((acc, item) => acc + ((item.amountDue ?? 0) - (item.amountDiscount ?? 0)), 0);
				return `${inputFormat(totalAmountDue ?? 0)} VND`;
			},
		},
		{
			title: 'Số tiền đã thu',
			width: 120,
			align: 'right',
			render: (val, rec) => {
				const totalAmountDue = rec?.billItems
					?.filter((item) => item.status !== EMaTrangThaiThanhToan.DONG)
					?.reduce((acc, item) => acc + (item.amountPaid || 0), 0);
				return `${inputFormat(totalAmountDue ?? 0)} VND`;
			},
		},
		{
			title: 'Đợt thu',
			dataIndex: 'idDotThu',
			width: 180,
			render: (val, rec) => <ExpandText>{rec.dotThu?.tenDot}</ExpandText>,
			hide: !!dotThuCoDinh || !!recDotThu?._id,
			// filterType: 'customselect',
			// filterCustomSelect: <SelectDotThu multiple />,
		},
		{
			title: 'Loại khoản thu',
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
			title: 'Lớp',
			width: 120,
			dataIndex: 'userLopHanhChinh',
			filterType: 'string',
		},
		{
			title: 'Mã ngành',
			width: 120,
			dataIndex: 'userMaNganh',
			filterType: 'string',
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend
						tooltip='Thông tin thanh toán'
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
									label: 'Chỉnh sửa',
									onClick: () => handleEdit(rec),
									disabled: [EMaTrangThaiThanhToan.DONG].includes(rec.status),
								},
								{
									key: 'recall',
									icon: <ReloadOutlined />,
									label: 'Thông báo trạng thái',
									onClick: () => handleRecall(rec),
								},
								{
									key: 'close',
									icon: <CloseOutlined />,
									label: 'Đóng phiếu thu',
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
				title='Phiếu thu'
				Form={Form}
				formProps={{ getData, isDotThuCoDinh: !!dotThuCoDinh }}
				widthDrawer={1200}
				otherButtons={[
					<Dropdown
						menu={{
							items: [
								{
									key: 'invoice',
									label: 'Xuất hóa đơn',
									onClick: () => {
										setCheckHoaDon(true);
										setVisibleExport(true);
									},
								},
								{
									key: 'all',
									label: 'Toàn bộ dữ liệu',
									onClick: () => {
										setCheckHoaDon(undefined);
										setVisibleExport(true);
									},
								},
								{
									key: 'debt',
									label: 'Bảng công nợ chi tiết',
									onClick: () => setVisibleCongNo(true),
								},
								{
									key: 'debt_type',
									label: 'Bảng công nợ chi tiết (theo loại khoản thu)',
									onClick: () => setVisibleLoaiKhoanThu(true),
								},
								{
									key: 'debt_statistic',
									label: 'Thống kê theo loại khoản thu',
									onClick: () => setVisibleKhoanThu(true),
								},
							],
						}}
						key='1'
					>
						<ButtonExtend icon={<ExportOutlined />}>Xuất dữ liệu</ButtonExtend>
					</Dropdown>,

					<ButtonExtend
						key='2'
						icon={<IssuesCloseOutlined />}
						onClick={() => setVisibleTuDong(true)}
						disabled={!recDotThu?._id}
						className='btn-success'
						tooltip={
							!recDotThu?._id
								? 'Chưa chọn đợt thu'
								: 'Xem phiếu thu, số dư sinh viên và tự động thanh toán theo đợt thu'
						}
					>
						Tất toán công nợ
					</ButtonExtend>,

					<Dropdown
						menu={{
							items: [
								{ key: 'close', label: 'Theo danh sách', onClick: () => setVisibleCloseBill(true) },
								{
									key: 'end',
									label: 'Kết thúc đợt thu',
									danger: true,
									onClick: () => setVisibleKTDotThu(true),
									disabled: !recDotThu?._id,
								},
							],
						}}
						key='3'
					>
						<ButtonExtend danger icon={<CloseOutlined />} tooltip='Đóng phiếu thu' />
					</Dropdown>,

					<ButtonExtend
						key='4'
						icon={<SearchOutlined />}
						onClick={() => setVisibleKiemTraCongNo(true)}
						tooltip='Kiểm tra công nợ sinh viên'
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
				cancelText='Đóng'
				width={1100}
				title={`Thanh toán phiếu thu ${record?.identityCode ?? ''}`}
			>
				<ThongTinThanhToan getData={getData} />
			</ModalExpandable>

			<ModalExport
				visible={visibleExport}
				modelName='thu.hoadon'
				onCancel={() => setVisibleExport(false)}
				fileName='Danh sách phiếu thu.xlsx'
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
			title='Phiếu thu'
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
