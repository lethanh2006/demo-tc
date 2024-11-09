import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import type { IColumn } from '@/components/Table/typing';
import SelectNamHoc from '@/pages/DaoTao/NamHoc/Select';
import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDai/typing';
import { inputFormat } from '@/utils/utils';
import { DeleteOutlined } from '@ant-design/icons';
import { Popconfirm, Space } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';
import SelectUuDai from '../components/Select';

const UuDaiUserPage = (props: { idDotThu?: string }) => {
	const { page, limit, deleteModel } = useModel('danhmuc.uudaiuser');
	const { record: recUuDai, danhSach: danhSachUuDai, setRecord: setUuDai } = useModel('danhmuc.uudai');
	const { record: recNamHoc, setRecord: setNamHoc, danhSach: danhSachNamHoc } = useModel('daotao.namhoc');
	const { idDotThu } = props; // Xem từ thống kê đợt thu

	const columns: IColumn<UuDaiThanhToan.IUuDaiUser>[] = [
		{
			title: 'Mã SV',
			dataIndex: 'userCode',
			width: 120,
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
			dataIndex: 'maUuDai',
			width: 200,
			filterType: 'customselect',
			filterCustomSelect: <SelectUuDai multiple selectMa />,
			render: (val, rec) => `${val} - ${rec.uuDai?.ten ?? ''}`,
			hide: !!recUuDai?.ma && !idDotThu,
		},
		{
			title: 'Loại khoản thu',
			dataIndex: ['uuDai', 'maKhoanThuApDung'],
			width: 120,
			render: (val, rec) => rec.uuDai?.khoanThuApDung?.name ?? val,
		},
		{
			title: 'Giá trị',
			dataIndex: ['uuDai', 'phanTramUuDai'],
			align: 'center',
			width: 80,
			render: (val) => val && `${val}%`,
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
			title: 'Số lần áp dụng',
			dataIndex: 'soLanApDungToiDa',
			align: 'center',
			width: 80,
		},
		{
			title: 'Tổng tiền ưu đãi tối đa',
			dataIndex: 'tongTienUuDai',
			align: 'right',
			width: 140,
			render: (val) => val && `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Sử dụng',
			dataIndex: 'thoiGianSuDung',
			align: 'center',
			width: 120,
			filterType: 'datetime',
			sortable: true,
			render: (val, rec) =>
				val ? moment(val).format('HH:mm DD/MM/YYYY') : rec.daSuDung ? 'Đã sử dụng' : <i>Chưa sử dụng</i>,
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
			hide: !!idDotThu,
		},
	];

	return (
		<TableBase
			buttons={{ import: !idDotThu, create: false, export: true }}
			columns={columns}
			dependencies={[page, limit, recUuDai?.ma, idDotThu]}
			params={idDotThu ? { idDotThu } : { maUuDai: recUuDai?.ma }}
			modelName='danhmuc.uudaiuser'
			title='Sinh viên hưởng ưu đãi'
			hideCard={!!idDotThu}
		>
			{!idDotThu ? (
				<Space style={{ marginBottom: 12 }}>
					<SelectNamHoc
						selectMa
						isSetRecord
						style={{ width: 250 }}
						value={recNamHoc?.ma}
						onChange={(val) => setNamHoc(danhSachNamHoc.find((item) => item.ma === val))}
						allowClear
					/>
					<SelectUuDai
						value={recUuDai?._id}
						onChange={(val) => setUuDai(danhSachUuDai.find((item) => item._id === val))}
						style={{ width: 300 }}
						isSetRecord
						allowClear
						condition={{ maNamHoc: recNamHoc?.ma }}
					/>
				</Space>
			) : null}
		</TableBase>
	);
};

export default UuDaiUserPage;
