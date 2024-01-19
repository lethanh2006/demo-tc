import ButtonExtend from '@/components/Table/ButtonExtend';
import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDaiThanhToan/typing';
import { EMaTrangThaiThanhToan } from '@/services/TaiChinh/constant';
import { PlusCircleOutlined } from '@ant-design/icons';
import { Button, Modal } from 'antd';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import ModalUuDaiHoaDon from './Modal';

const UuDaiHoaDonModal = (props: { visible: boolean; onCancel: () => void; getData?: () => void }) => {
	const { record: recHoaDon } = useModel('thu.hoadon');
	const { getAllModel } = useModel('thu.hoadonchitiet');
	const { danhSachUuDaiHoaDon, getUuDaiHoaDonModel } = useModel('danhmuc.uudai');
	const { visible, onCancel } = props;
	const [visibleForm, setVisibleForm] = useState<boolean>(false);

	const getHoaDonChiTiet = () =>
		recHoaDon?._id && getAllModel(undefined, undefined, { billIdentityCode: recHoaDon?.identityCode });

	const getDataHoaDon = () => {
		getHoaDonChiTiet();
		if (props.getData) props.getData();
	};

	const getData = () => getUuDaiHoaDonModel(recHoaDon?.identityCode);

	useEffect(() => {
		if (visible) getData();
	}, [recHoaDon?.identityCode, visible]);

	const columns: IColumn<UuDaiThanhToan.IUuDaiUserBill>[] = [
		{
			title: 'Mã',
			width: 120,
			render: (val, rec) => rec.userUuDai?.maUuDai,
		},
		{
			title: 'Tên ưu đãi',
			width: 180,
			render: (val, rec) => rec.userUuDai?.uuDai?.ten,
		},
		{
			title: 'Loại khoản thu',
			width: 120,
			render: (val, rec) => rec.userUuDai?.uuDai?.maKhoanThuApDung,
		},
		{
			title: 'Giá trị',
			align: 'center',
			width: 80,
			render: (val, rec) => `${rec.userUuDai?.uuDai?.phanTramUuDai ?? 0}%`,
		},
		{
			title: 'Thời gian áp dụng',
			dataIndex: 'createdAt',
			align: 'center',
			width: 120,
			render: (val) => val && moment(val).format('HH:mm DD/MM/YYYY'),
		},
		// TODO: Xóa ưu đãi hóa đơn
		// {
		// 	title: 'Thao tác',
		// 	align: 'center',
		// 	width: 60,
		// 	fixed: 'right',
		// 	render: (val, rec) => (
		// 		<>
		// 			<Popconfirm
		// 				// onConfirm={() => deleteModel(rec._id)}
		// 				title='Bạn có chắc chắn muốn xóa ưu đãi này?'
		// 				placement='topRight'
		// 			>
		// 				<ButtonExtend tooltip='Xóa' danger type='link' icon={<DeleteOutlined />} />
		// 			</Popconfirm>
		// 		</>
		// 	),
		// 	hide: recHoaDon?.status === EMaTrangThaiThanhToan.DONG,
		// },
	];

	return (
		<>
			<Modal visible={visible} onCancel={() => onCancel()} width={1000} title='Danh sách ưu đãi áp dụng' footer={null}>
				<TableStaticData columns={columns} data={danhSachUuDaiHoaDon} size='small' addStt>
					{recHoaDon?.status !== EMaTrangThaiThanhToan.DONG ? (
						<ButtonExtend icon={<PlusCircleOutlined />} type='primary' onClick={() => setVisibleForm(true)}>
							Thêm mới
						</ButtonExtend>
					) : null}
				</TableStaticData>

				<div className='form-footer'>
					<Button onClick={() => onCancel()}>Đóng</Button>
				</div>
			</Modal>

			<ModalUuDaiHoaDon
				visible={visibleForm}
				setVisible={setVisibleForm}
				getData={() => {
					getDataHoaDon();
					onCancel();
				}}
			/>
		</>
	);
};

export default UuDaiHoaDonModal;
