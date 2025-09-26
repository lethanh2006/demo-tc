import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import ModalExpandable from '@/components/Table/ModalExpandable';
import type { IColumn } from '@/components/Table/typing';
import type { HoaDon } from '@/services/TaiChinh/Thu/HoaDon/typing';
import { EMaTrangThaiThanhToan, EMauTrangThaiThanhToanTable, ETrangThaiThanhToan } from '@/services/TaiChinh/constant';
import { inputFormat } from '@/utils/utils';
import { CloseOutlined, EditOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { Popconfirm, Tabs, Tag } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import GiaoDichPage from '../GiaoDich';
import ThongTinThanhToan from '../HoaDon/ThanhToan/ThongTinThanhToan';
import Form from '../HoaDon/components/Form';

const CardSinhVien = () => {
	const { record: recSinhVien } = useModel('daotao.sinhvien');
	const { getModel, page, limit, handleEdit, deleteModel, setRecord, record: recHoaDon } = useModel('thu.hoadon');
	const [visibleModal, setVisibleModal] = useState<boolean>(false);
	const [tabActive, setTabActive] = useState('1');

	const getData = () => recSinhVien?.ssoId && getModel({ userSsoId: recSinhVien?.ssoId });

	const handleDetail = (rec: HoaDon.IRecord) => {
		setRecord(rec);
		setVisibleModal(true);
	};

	const columns: IColumn<HoaDon.IRecord>[] = [
		{
			title: 'Mã HĐ',
			dataIndex: 'identityCode',
			align: 'center',
			filterType: 'string',
			width: 120,
		},
		{
			title: 'Đợt thu',
			dataIndex: 'idDotThu',
			width: 180,
			render: (val, rec) => rec.dotThu?.tenDot,
		},
		{
			title: 'Loại khoản thu',
			width: 280,
			render: (val, rec) => (
				<ExpandText>
					{rec?.billItems?.map((item) => <div key={item._id}>- {item.ten ?? item?.tenKhoanThu}</div>)}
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
			<Tabs activeKey={tabActive} onChange={(tab) => setTabActive(tab)}>
				<Tabs.TabPane key='1' tab={<span style={{ fontSize: 16 }}>Danh sách phiếu thu</span>} />
				<Tabs.TabPane key='2' tab={<span style={{ fontSize: 16 }}>Lịch sử giao dịch</span>} />
			</Tabs>

			{tabActive === '1' ? (
				<>
					<TableBase
						columns={columns}
						getData={getData}
						params={{ userSsoId: recSinhVien?.ssoId }}
						buttons={{ create: false, export: true }}
						hideCard
						dependencies={[page, limit, recSinhVien?.ssoId]}
						modelName='thu.hoadon'
						title='Phiếu thu'
						Form={Form}
						formProps={{ getData }}
						widthDrawer={1100}
					/>

					<ModalExpandable
						open={visibleModal}
						onCancel={() => setVisibleModal(false)}
						okButtonProps={{ style: { display: 'none' } }}
						cancelText='Đóng'
						width={1100}
						title={`Thanh toán phiếu thu ${recHoaDon?.identityCode ?? ''}`}
					>
						<ThongTinThanhToan getData={getData} />
					</ModalExpandable>
				</>
			) : (
				<GiaoDichPage userSsoId={recSinhVien?.ssoId} hideCard />
			)}
		</>
	);
};

export default CardSinhVien;
