import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import type { IColumn } from '@/components/Table/typing';
import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDaiThanhToan/typing';
import { DeleteOutlined } from '@ant-design/icons';
import { Popconfirm, Space } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';
import SelectUuDai from '../components/Select';

const UuDaiUserPage = () => {
	const { page, limit, deleteModel } = useModel('danhmuc.uudaiuser');
	const { record: recUuDai, danhSach: danhSachUuDai, setRecord: setUuDai } = useModel('danhmuc.uudai');

	const columns: IColumn<UuDaiThanhToan.IUuDaiUser>[] = [
		{
			title: 'Mã SV',
			dataIndex: 'userCode',
			width: 100,
			align: 'center',
			filterType: 'string',
		},
		{
			title: 'Họ tên',
			dataIndex: 'userFullname',
			width: 160,
			filterType: 'string',
		},
		{
			title: 'Ưu đãi',
			dataIndex: ['uuDai', 'ten'],
			width: 200,
			filterType: 'customselect',
			filterCustomSelect: <SelectUuDai multiple />,
			render: (val, rec) => `${rec.maUuDai} - ${val ?? ''}`,
			hide: !!recUuDai?.ma,
		},
		{
			title: 'Loại khoản thu áp dụng',
			dataIndex: ['uuDai', 'maKhoanThuApDung'],
			width: 140,
			render: (val, rec) => rec.uuDai?.khoanThuApDung?.name ?? val,
		},
		{
			title: 'Giá trị ưu đãi',
			dataIndex: ['uuDai', 'phanTramUuDai'],
			align: 'center',
			width: 80,
			render: (val) => val && `${val}%`,
		},
		{
			title: 'Thời gian áp dụng',
			align: 'center',
			width: 120,
			render: (val, rec) =>
				`${rec.uuDai?.thoiGianBatDau ? moment(rec.uuDai?.thoiGianBatDau).format('DD/MM/YYYY') : ''} - ${
					rec.uuDai?.thoiGianKetThuc ? moment(rec.uuDai?.thoiGianKetThuc).format('DD/MM/YYYY') : ''
				}`,
		},
		{
			title: 'Ngày nhận',
			dataIndex: 'createdAt',
			align: 'center',
			width: 100,
			filterType: 'date',
			sortable: true,
			render: (val) => val && moment(val).format('DD/MM/YYYY'),
		},
		{
			title: 'Thời gian sử dụng',
			dataIndex: 'thoiGianSuDung',
			align: 'center',
			width: 120,
			filterType: 'datetime',
			sortable: true,
			render: (val) => (val ? moment(val).format('HH:mm DD/MM/YYYY') : <i>Chưa sử dụng</i>),
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 60,
			fixed: 'right',
			render: (val, rec) => (
				<>
					{/* <ButtonExtend tooltip='Chỉnh sửa' onClick={() => handleEdit(rec)} type='link' icon={<EditOutlined />} /> */}
					<Popconfirm
						onConfirm={() => deleteModel(rec._id)}
						title='Bạn có chắc chắn muốn xóa sinh viên ưu đãi này?'
						placement='topRight'
						disabled={rec.daSuDung || !!rec.thoiGianSuDung}
					>
						<ButtonExtend
							tooltip='Xóa'
							danger
							type='link'
							icon={<DeleteOutlined />}
							disabled={rec.daSuDung || !!rec.thoiGianSuDung}
						/>
					</Popconfirm>
				</>
			),
		},
	];

	return (
		<TableBase
			buttons={{ import: true, create: false }}
			columns={columns}
			dependencies={[page, limit, recUuDai?.ma]}
			params={{ maUuDai: recUuDai?.ma }}
			modelName='danhmuc.uudaiuser'
			title='Sinh viên hưởng ưu đãi'
		>
			<Space style={{ marginBottom: 12 }}>
				<SelectUuDai
					value={recUuDai?._id}
					onChange={(val) => setUuDai(danhSachUuDai.find((item) => item._id === val))}
					style={{ width: 300 }}
					isSetRecord
					allowClear
				/>
			</Space>
		</TableBase>
	);
};

export default UuDaiUserPage;
