import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import SelectNamHoc from '@/pages/DaoTao/NamHoc/Select';
import type { MucThuSlink } from '@/services/Slink/MucThu/typing';
import { ELoaiMucPhiSlink, loaiDinhKyMucPhi, type ELoaiDinhKyMucPhi } from '@/services/Slink/constant';
import { inputFormat } from '@/utils/utils';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Popconfirm, Space } from 'antd';
import { useModel } from 'umi';
import Form from './components/Form';

const MucThuHocPhiPage = () => {
	const { page, limit, handleEdit, deleteModel, getModel } = useModel('slink.mucthu');
	const { record: recNamHoc, danhSach: danhSachNamHoc, setRecord: setNamHoc } = useModel('daotao.namhoc');

	const getData = () => recNamHoc?.ma && getModel({ maNamHoc: recNamHoc?.ma, loai: ELoaiMucPhiSlink.KTX });

	const columns: IColumn<MucThuSlink.IRecord>[] = [
		{
			title: 'Nội dung',
			dataIndex: 'ten',
			width: 200,
			filterType: 'string',
		},
		{
			title: 'Mức thu',
			dataIndex: 'tenMucThu',
			width: 150,
		},
		{
			title: 'Đơn giá',
			dataIndex: 'unitAmount',
			align: 'right',
			width: 120,
			sortable: true,
			render: (val, rec) => val && `${inputFormat(val)} ${rec.currency}`,
		},
		{
			title: 'Định kỳ',
			dataIndex: ['cauHinh', 'loaiDinhKy'],
			width: 120,
			render: (val: ELoaiDinhKyMucPhi) => val && loaiDinhKyMucPhi[val],
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (rec) => (
				<>
					<ButtonExtend tooltip='Chỉnh sửa' onClick={() => handleEdit(rec)} type='link' icon={<EditOutlined />} />
					<Popconfirm
						onConfirm={() => deleteModel(rec._id, getData)}
						title='Bạn có chắc chắn muốn mức thu ký túc xá này?'
						placement='topRight'
					>
						<ButtonExtend tooltip='Xóa' danger type='link' icon={<DeleteOutlined />} />
					</Popconfirm>
				</>
			),
		},
	];

	return (
		<>
			<TableBase
				columns={columns}
				params={{ maNamHoc: recNamHoc?.ma, loai: ELoaiMucPhiSlink.KTX }}
				dependencies={[page, limit, recNamHoc?.ma]}
				modelName='slink.mucthu'
				title='Chính sách ký túc xá'
				Form={Form}
				widthDrawer={800}
				deleteMany
				rowSelection
				formProps={{ getData }}
				buttons={{ import: true, export: true }}
			>
				<Space style={{ marginBottom: 12 }}>
					<SelectNamHoc
						isSetRecord={!recNamHoc?._id}
						style={{ width: 200 }}
						value={recNamHoc?._id}
						onChange={(val) => setNamHoc(danhSachNamHoc.find((item) => item._id === val))}
					/>
				</Space>
			</TableBase>
		</>
	);
};

export default MucThuHocPhiPage;
