import ButtonExtend from '@/components/Table/ButtonExtend';
import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDaiThanhToan/typing';
import { DeleteOutlined } from '@ant-design/icons';
import { Modal, Popconfirm } from 'antd';
import { useModel } from 'umi';

const UuDaiHoaDonModal = (props: { visible: boolean; onCancel: () => void; getData?: () => void }) => {
	const { record: recHoaDon } = useModel('thu.hoadon');
	const { getAllModel } = useModel('thu.hoadonchitiet');
	const { visible, onCancel } = props;

	const getHoaDonChiTiet = () =>
		recHoaDon?._id && getAllModel(undefined, undefined, { billIdentityCode: recHoaDon?.identityCode });

	const getDataHoaDon = () => {
		getHoaDonChiTiet();
		if (props.getData) props.getData();
	};

	const getData = () => {};

	const columns: IColumn<UuDaiThanhToan.IRecord>[] = [
		{
			title: 'Mã',
			dataIndex: 'ma',
			width: 120,
			filterType: 'string',
			sortable: true,
		},
		{
			title: 'Tên ưu đãi',
			dataIndex: 'ten',
			width: 170,
			filterType: 'string',
			sortable: true,
		},
		{
			title: 'Loại khoản thu áp dụng',
			dataIndex: 'maKhoanThuApDung',
			width: 150,
			render: (val, rec) => rec.khoanThuApDung?.name ?? val,
		},
		{
			title: 'Giá trị ưu đãi',
			dataIndex: 'phanTramUuDai',
			align: 'center',
			width: 80,
			filterType: 'number',
			sortable: true,
			render: (val) => val && `${val}%`,
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 60,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<Popconfirm
						// onConfirm={() => deleteModel(rec._id)}
						title='Bạn có chắc chắn muốn xóa ngôn ngữ này?'
						placement='topRight'
					>
						<ButtonExtend tooltip='Xóa' danger type='link' icon={<DeleteOutlined />} />
					</Popconfirm>
				</>
			),
		},
	];

	return (
		<Modal
			visible={visible}
			onCancel={() => onCancel()}
			width={800}
			title='Danh sách ưu đãi áp dụng'
			okButtonProps={{ hidden: true }}
			cancelText='Đóng'
		>
			<TableStaticData columns={columns} data={[]} size='small' addStt />
		</Modal>
	);
};

export default UuDaiHoaDonModal;
