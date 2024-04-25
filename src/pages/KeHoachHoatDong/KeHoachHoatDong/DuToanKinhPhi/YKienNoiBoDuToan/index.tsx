import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import type { IColumn } from '@/components/Table/typing';
import { EYKienDuToanKinhPhi, colorYKienDuToanKinhPhi, mapYKienDuToanKinhPhi } from '@/services/KeHoachNam/constants';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Popconfirm, Tag } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';
import Form from './components/Form';

const YKienNoiBoDuToanPage = (props: { isYeuCauChinhSua?: boolean }) => {
	const { isYeuCauChinhSua } = props;
	const { record: recKHHĐ } = useModel('kehoachnam.kehoachhoatdong');
	const { page, limit, handleEdit, deleteModel, getModel } = useModel('kehoachnam.ykiendutoankinhphi');
	const condition = {
		trangThai: EYKienDuToanKinhPhi.NOI_BO,
	};

	const getData = () =>
		getModel(
			isYeuCauChinhSua ? condition : undefined,
			undefined,
			undefined,
			undefined,
			undefined,
			`ke-hoach-hoat-dong/${recKHHĐ?._id}`,
		);

	const columns: IColumn<KeHoachNam.IYKienDuToanKinhPhi>[] = [
		{
			title: 'Mã cán bộ',
			dataIndex: 'maCanBoNguoiGopY',
			width: 120,
		},
		{
			title: 'Tên cán bộ',
			dataIndex: 'tenNguoiChoGopY',
			width: 150,
		},
		{
			title: 'Dự toán',
			dataIndex: 'duToanKinhPhiId',
			width: 180,
			render: (val, rec) => <ExpandText>{rec?.duToanKinhPhi?.hoatDong}</ExpandText>,
		},
		{
			title: 'Nội dung',
			dataIndex: 'noiDung',
			width: 200,
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: 'Thời gian',
			dataIndex: 'thoiGianGopY',
			width: 150,
			render: (val, rec) => val && moment(val).format('HH:ss DD/MM/YYYY'),
		},
		{
			title: 'Trạng thái',
			dataIndex: 'trangThai',
			align: 'center',
			width: 120,
			fixed: 'right',
			render: (val, rec) => (
				<Tag color={colorYKienDuToanKinhPhi[val as EYKienDuToanKinhPhi]}>
					{mapYKienDuToanKinhPhi[val as EYKienDuToanKinhPhi]}
				</Tag>
			),
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend
						disabled={rec?.trangThai === EYKienDuToanKinhPhi.CONG_KHAI}
						tooltip='Chỉnh sửa'
						type='link'
						onClick={() => handleEdit(rec)}
						icon={<EditOutlined />}
					/>
					<Popconfirm
						onConfirm={() => deleteModel(rec?._id)}
						title='Bạn có chắc chắn muốn xóa dự toán này?'
						placement='topRight'
					>
						<ButtonExtend
							disabled={rec?.trangThai === EYKienDuToanKinhPhi.CONG_KHAI}
							tooltip='Xóa'
							danger
							type='link'
							icon={<DeleteOutlined />}
						/>
					</Popconfirm>
				</>
			),
			hide: isYeuCauChinhSua,
		},
	];

	return (
		<>
			<div className='fw500'>Danh sách ý kiến dự toán</div>
			<TableBase
				getData={getData}
				columns={columns}
				dependencies={[page, limit, recKHHĐ?._id]}
				Form={Form}
				formProps={{ getData }}
				buttons={{ create: false }}
				modelName='kehoachnam.ykiendutoankinhphi'
				title='Ý kiến dự toán kinh phí'
				hideCard
			/>
		</>
	);
};

export default YKienNoiBoDuToanPage;
