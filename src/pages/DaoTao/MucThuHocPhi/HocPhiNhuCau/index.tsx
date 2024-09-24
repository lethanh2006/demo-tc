import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import type { IColumn } from '@/components/Table/typing';
import type { MucThuHocPhi } from '@/services/DaoTao/MucThuHocPhi/typing';
import { inputFormat } from '@/utils/utils';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Popconfirm, Space } from 'antd';
import { useModel } from 'umi';
import SelectNamHoc from '../../NamHoc/Select';
import Form from './Form';

const HocPhiNhuCauPage = () => {
	const { handleEdit, deleteModel, getModel, page, limit } = useModel('daotao.hocphinhucau');
	const { record: recNamHoc, setRecord: setNamHoc, danhSach: danhSachNamHoc } = useModel('daotao.namhoc');

	const getData = () => recNamHoc?.ma && getModel({ maNamHoc: recNamHoc.ma });

	const columns: IColumn<MucThuHocPhi.IHocPhiNhuCau>[] = [
		{
			title: 'Ngành đào tạo',
			dataIndex: 'listMaNganh',
			width: 180,
			render: (val: string[]) => val?.join(', ') ?? <i>Mặc định</i>,
		},
		{
			title: 'Trình độ',
			dataIndex: 'maTrinhDo',
			width: 100,
			render: (val, rec) => rec.trinhDo?.ten ?? val,
		},
		{
			title: 'Hình thức',
			dataIndex: 'maHinhThuc',
			width: 100,
			render: (val, rec) => rec.hinhThuc?.ten ?? val,
		},
		{
			title: 'Tính chất CTĐT',
			dataIndex: 'maTinhChat',
			width: 100,
			render: (val, rec) => rec.tinhChat?.ten ?? val,
		},
		{
			title: 'CSĐT',
			dataIndex: 'maCSDT',
			width: 100,
			render: (val, rec) => rec.csdt?.ten ?? val,
		},
		{
			title: 'Mức thu chuẩn',
			dataIndex: 'mucThuGoc',
			align: 'right',
			width: 150,
			render: (val) => val && `${inputFormat(val)} VND`,
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend tooltip='Chỉnh sửa' onClick={() => handleEdit(rec)} type='link' icon={<EditOutlined />} />
					<Popconfirm
						onConfirm={() => deleteModel(rec._id, getData)}
						title='Bạn có chắc chắn muốn xóa nguồn thu này?'
						placement='topLeft'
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
				getData={getData}
				dependencies={[page, limit, recNamHoc?.ma]}
				modelName='daotao.hocphinhucau'
				title='Học phí học theo nhu cầu'
				Form={Form}
				formProps={{ getData }}
				widthDrawer={1000}
			>
				<Space wrap style={{ marginBottom: 12 }}>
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

export default HocPhiNhuCauPage;
