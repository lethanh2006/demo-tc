import ButtonExtend from '@/components/Table/ButtonExtend';
import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDai/typing';
import { EMaTrangThaiThanhToan } from '@/services/TaiChinh/constant';
import dayjs from '@/utils/dayjs';
import { DeleteOutlined } from '@ant-design/icons';
import { Button, Modal, Popconfirm } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';
import ApDungUuDaiHoaDon from './ApDung';

const UuDaiHoaDonModal = (props: { visible: boolean; onCancel: () => void; getData?: () => void }) => {
	const { record: recHoaDon } = useModel('thu.hoadon');
	const { getAllModel } = useModel('thu.hoadonchitiet');
	const { danhSach, getUuDaiHoaDonModel, deleteModel, loading } = useModel('danhmuc.uudaiuserbill');
	const { getUuDaiByHoaDonModel, setSelectedIds } = useModel('danhmuc.uudaiuser');
	const { visible, onCancel } = props;

	const getHoaDonChiTiet = () =>
		recHoaDon?._id && getAllModel(undefined, undefined, { billIdentityCode: recHoaDon?.identityCode });

	const getData = () => getUuDaiHoaDonModel(recHoaDon?.identityCode);

	const getUuDaiKhaDung = () => visible && recHoaDon?._id && getUuDaiByHoaDonModel(recHoaDon._id);

	const getDataHoaDon = () => {
		getHoaDonChiTiet();
		getData();
		getUuDaiKhaDung();
		if (props.getData) props.getData();
	};

	useEffect(() => {
		if (!visible) setSelectedIds([]);
	}, [visible]);

	useEffect(() => {
		if (visible) {
			getData();
			getUuDaiKhaDung();
		}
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
			render: (val) => val && dayjs(val).format('HH:mm DD/MM/YYYY'),
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 60,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<Popconfirm
						onConfirm={() => deleteModel(rec._id, getDataHoaDon)}
						title='Bạn có chắc chắn muốn xóa ưu đãi này?'
						placement='topRight'
					>
						<ButtonExtend tooltip='Xóa' danger type='link' icon={<DeleteOutlined />} />
					</Popconfirm>
				</>
			),
			hide: recHoaDon?.status === EMaTrangThaiThanhToan.DONG,
		},
	];

	return (
		<>
			<Modal open={visible} onCancel={() => onCancel()} width={1000} title='Ưu đãi áp dụng' footer={null}>
				<TableStaticData columns={columns} data={danhSach} size='small' addStt loading={loading} />

				{recHoaDon?.status !== EMaTrangThaiThanhToan.DONG ? (
					<>
						<ApDungUuDaiHoaDon
							onCancel={onCancel}
							getData={() => {
								getHoaDonChiTiet();
								if (props.getData) props.getData();
							}}
						/>
					</>
				) : (
					<div className='form-footer'>
						<Button onClick={() => onCancel()}>Đóng</Button>
					</div>
				)}
			</Modal>
		</>
	);
};

export default UuDaiHoaDonModal;
