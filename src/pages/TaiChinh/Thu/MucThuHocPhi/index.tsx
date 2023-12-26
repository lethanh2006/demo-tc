import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import FilterKhoaNganh from '@/pages/DaoTao/KhoaNganh/Filter';
import SelectKhoaNganh from '@/pages/DaoTao/KhoaNganh/Select';
import SelectNamHoc from '@/pages/DaoTao/NamHoc/Select';
import { ETrangThaiDuyetMucHocPhi, titleMucThuTaiChinh } from '@/services/TaiChinh/Thu/MucThuHocPhi/constant';
import type { MucThuHocPhi } from '@/services/TaiChinh/Thu/MucThuHocPhi/typing';
import { inputFormat } from '@/utils/utils';
import { DeleteOutlined, EditOutlined, RetweetOutlined } from '@ant-design/icons';
import { Popconfirm, Space } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import ConfirmKhoiTao from './components/ConfirmKhoiTao';
import FormMucThuHocPhi from './components/Form';

const MucThuHocPhiPage = () => {
	const {
		page,
		limit,
		handleEdit,
		deleteModel,
		formSubmiting,
		khoiTaoMucThuHocPhiModel,
		getModel,
		setRecord,
		setEdit,
		setVisibleForm,
	} = useModel('thu.mucthuhocphi');
	const { record: recKhoa } = useModel('daotao.khoasinhvien');
	const { record: recNganh } = useModel('daotao.nganhdaotao');
	const {
		record: recNamHoc,
		danhSach: danhSachNamHoc,
		setRecord: setNamHoc,
		getAllModel: getModelNamHoc,
	} = useModel('daotao.namhoc');
	const [viewKhoiTao, setViewKhoiTao] = useState<boolean>(false);

	const getData = () =>
		recNamHoc?.ma && getModel({ maKhoaSinhVien: recKhoa?.ma, maNganh: recNganh?.ma, maNamHoc: recNamHoc?.ma });

	const handleKhoiTao = () => {
		if (recNamHoc?._id) {
			if (recNamHoc?.trangThaiDuyetMucHocPhi === ETrangThaiDuyetMucHocPhi.CHUA_KHOI_TAO)
				khoiTaoMucThuHocPhiModel(recNamHoc?.ma).then(() => {
					getData();
					getModelNamHoc(false).then((rec) => setNamHoc(rec.find((item) => item._id === recNamHoc._id)));
				});
			else setViewKhoiTao(true);
		}
	};

	const handleUpate = () => {
		setEdit(false);
		setRecord(undefined);
		setVisibleForm(true);
	};

	const columns: IColumn<MucThuHocPhi.IRecord>[] = [
		{
			title: 'Khóa ngành',
			dataIndex: 'maKhoaNganh',
			width: 220,
			render: (val, rec) => rec.khoaNganh?.ten ?? val,
			filterType: 'customselect',
			filterCustomSelect: <SelectKhoaNganh multiple />,
		},
		{
			title: 'Mức thu cơ bản',
			dataIndex: 'unitAmount',
			align: 'right',
			width: 120,
			sortable: true,
			render: (val, rec) => val && `${inputFormat(val)} ${rec.currency}`,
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
						title='Bạn có chắc chắn muốn mức thu học phí này?'
						placement='topRight'
					>
						<ButtonExtend tooltip='Xóa' danger type='link' icon={<DeleteOutlined />} />
					</Popconfirm>
				</>
			),
		},
	];

	const cols: IColumn<MucThuHocPhi.IRecord>[] = Object.entries(titleMucThuTaiChinh).map(([field, title]) => ({
		title,
		dataIndex: field as keyof MucThuHocPhi.IRecord,
		width: 100,
		sortable: true,
	}));
	columns.splice(2, 0, {
		title: 'Hệ số thu',
		width: cols.length * 100,
		children: cols,
	});

	return (
		<>
			<TableBase
				columns={columns}
				params={{ maKhoaSinhVien: recKhoa?.ma, maNganh: recNganh?.ma, maNamHoc: recNamHoc?.ma }}
				dependencies={[page, limit, recNamHoc?.ma, recKhoa?.ma, recNganh?.ma]}
				modelName='thu.mucthuhocphi'
				title='Mức thu học phí'
				Form={FormMucThuHocPhi}
				widthDrawer={1000}
				deleteMany
				rowSelection
				formProps={{ getData }}
				buttons={{ import: true, export: true, create: false }}
				otherButtons={[
					<>
						<ButtonExtend
							onClick={handleKhoiTao}
							icon={<RetweetOutlined />}
							loading={formSubmiting}
							key='khoiTao'
							tooltip='Khởi tạo mức thu'
						>
							Khởi tạo
						</ButtonExtend>

						<ButtonExtend
							onClick={handleUpate}
							icon={<EditOutlined />}
							loading={formSubmiting}
							type='primary'
							key='update'
							notHideText
						>
							Cập nhật mức thu
						</ButtonExtend>
					</>,
				]}
			>
				<Space style={{ marginBottom: 12 }}>
					<FilterKhoaNganh notDefault>
						<SelectNamHoc
							isSetRecord={!recNamHoc?._id}
							style={{ width: 200 }}
							value={recNamHoc?._id}
							onChange={(val) => setNamHoc(danhSachNamHoc.find((item) => item._id === val))}
						/>
					</FilterKhoaNganh>
				</Space>
			</TableBase>

			<ConfirmKhoiTao visibleForm={viewKhoiTao} setVisibleForm={setViewKhoiTao} onOk={() => getData()} />
		</>
	);
};

export default MucThuHocPhiPage;
