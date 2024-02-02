import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import FilterKhoaNganh from '@/pages/DaoTao/KhoaNganh/Filter';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import { EMaTrangThaiThanhToan, EMauTrangThaiThanhToanTable, ETrangThaiThanhToan } from '@/services/TaiChinh/constant';
import { inputFormat } from '@/utils/utils';
import { CloseOutlined, EditOutlined, TableOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { Modal, Popconfirm, Tag, notification } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import SelectDotThu from '../DotThu/components/SelectDotThu';
import ThongTinThanhToan from './ThanhToan/ThongTinThanhToan';
import Form from './components/Form';

const HoaDonThuPage = (props: { idDotThu?: string }) => {
	const { getModel, page, limit, handleEdit, deleteModel, record, setRecord } = useModel('thu.hoadon');
	const {
		record: recDotThu,
		setRecord: setRecDotThu,
		danhSach: danhSachDotThu,
		thongKeChiTietModel,
		loading,
	} = useModel('thu.dotthu');
	const { record: recKhoa } = useModel('daotao.khoasinhvien');
	const { record: recNganh } = useModel('daotao.nganhdaotao');
	const [visibleModal, setVisibleModal] = useState<boolean>(false);
	const { idDotThu: dotThuCoDinh } = props;

	// Callback from MOMO
	useEffect(() => {
		if (window.location.href.includes('orderType=momo_wallet'))
			if (window.location.href.includes('resultCode=0'))
				notification.success({ message: 'Thành công', description: 'Thanh toán công nợ thành công' });
			else notification.warn({ message: 'Thất bại', description: 'Thanh toán thất bại' });
	}, []);

	const getData = () =>
		getModel({
			idDotThu: dotThuCoDinh ?? recDotThu?._id,
			userMaKhoaSinhVien: recKhoa?.ma,
			userMaNganh: recNganh?.ma,
		}).then((res) => {
			// Sau khi thanh toán => Get lại danh sách và set lại record hóa đơn hiện tại
			if (record?._id) setRecord(res.find((item) => item._id === record._id));
		});

	const handleDetail = (rec: HoaDon.IRecord) => {
		setRecord(rec);
		setVisibleModal(true);
	};

	const onExportAll = () => recDotThu?._id && thongKeChiTietModel(recDotThu._id, recDotThu.tenDot);

	const columns: IColumn<HoaDon.IRecord>[] = [
		{
			title: 'Mã HĐ',
			dataIndex: 'identityCode',
			align: 'center',
			filterType: 'string',
			width: 120,
		},
		{
			title: 'Mã SV',
			width: 100,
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
			title: 'Đợt thu',
			dataIndex: 'idDotThu',
			width: 180,
			render: (val, rec) => rec.dotThu?.tenDot,
			hide: !!dotThuCoDinh || !!recDotThu?._id,
			filterType: 'customselect',
			filterCustomSelect: <SelectDotThu multiple hasCreate={false} />,
		},
		{
			title: 'Loại khoản thu',
			width: 280,
			render: (val, rec) => (
				<ExpandText>
					{rec?.billItems?.map((item) => (
						<div key={item._id}>- {item.ten ?? item?.tenKhoanThu}</div>
					))}
				</ExpandText>
			),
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
			title: 'Thao tác',
			align: 'center',
			width: 120,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend
						tooltip='Thông tin thanh toán'
						onClick={() => handleDetail(rec)}
						type='link'
						className='text-success'
						icon={<UnorderedListOutlined />}
					/>
					<ButtonExtend
						tooltip='Chỉnh sửa'
						onClick={() => handleEdit(rec)}
						type='link'
						icon={<EditOutlined />}
						disabled={[EMaTrangThaiThanhToan.DONG, EMaTrangThaiThanhToan.DA_THANH_TOAN_DU].includes(rec.status)}
					/>
					<Popconfirm
						onConfirm={() => deleteModel(rec._id, getData)}
						overlayStyle={{ maxWidth: 400 }}
						placement='topRight'
						title={
							<>
								Bạn có chắc chắn muốn đóng phiếu thu này?
								<br />
								Lưu ý: Nếu phiếu thu đã thanh toán (đủ hoặc một phần), thì số tiền thanh toán sẽ được <b>
									Hoàn trả
								</b>{' '}
								lại
							</>
						}
						disabled={rec.status === EMaTrangThaiThanhToan.DONG}
					>
						<ButtonExtend
							tooltip='Đóng'
							danger
							type='link'
							icon={<CloseOutlined />}
							disabled={rec.status === EMaTrangThaiThanhToan.DONG}
						/>
					</Popconfirm>
				</>
			),
		},
	];

	return (
		<>
			<TableBase
				columns={columns}
				getData={getData}
				params={{
					idDotThu: dotThuCoDinh ?? recDotThu?._id,
					userMaKhoaSinhVien: recKhoa?.ma,
					userMaNganh: recNganh?.ma,
				}}
				buttons={{ create: !dotThuCoDinh, import: true, export: true }}
				hideCard={!!dotThuCoDinh}
				dependencies={[page, limit, dotThuCoDinh, recDotThu?._id, recKhoa?.ma, recNganh?.ma]}
				modelName='thu.hoadon'
				title='Phiếu thu'
				Form={Form}
				formProps={{ getData }}
				widthDrawer={1100}
				otherButtons={[
					<ButtonExtend
						icon={<TableOutlined />}
						key='1'
						disabled={!recDotThu?._id}
						onClick={onExportAll}
						loading={loading}
					>
						Bảng công nợ chi tiết
					</ButtonExtend>,
				]}
			>
				<FilterKhoaNganh notDefault>
					{!dotThuCoDinh ? (
						<SelectDotThu
							hasCreate={false}
							value={recDotThu?._id}
							onChange={(val: any) => {
								setRecDotThu(danhSachDotThu.find((item) => item._id === val));
							}}
							style={{ width: 300 }}
							allowClear
							isSetRecord
						/>
					) : null}
				</FilterKhoaNganh>
			</TableBase>

			<Modal
				visible={visibleModal}
				onCancel={() => setVisibleModal(false)}
				footer={null}
				bodyStyle={{ padding: 0 }}
				width={1100}
			>
				<ThongTinThanhToan setVisible={setVisibleModal} getData={getData} />
			</Modal>
		</>
	);
};

export default HoaDonThuPage;
