import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import SelectNamHoc from '@/pages/DaoTao/NamHoc/Select';
import { getTemplateImportMucThu } from '@/services/TaiChinh/Thu/MucThu/mucthu';
import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import { inputFormat } from '@/utils/utils';
import { CopyOutlined, DeleteOutlined, EditOutlined, ImportOutlined, SyncOutlined } from '@ant-design/icons';
import { Button, Dropdown, Menu, Popconfirm, Space, Switch, Tooltip } from 'antd';
import fileDownload from 'js-file-download';
import { useState } from 'react';
import { useModel } from 'umi';
import SelectKhoanThu from '../KhoanThu/components/SelectKhoanThu';
import ModalDongBoMucThu from './DongBoMucThu/ModalDongBo';
import CardFormItem from './components/CardForm';
import ModalImportMucThu from './components/ModalImportMucThu';

const MucThuPage = (props: { maKhoanThu?: string }) => {
	const {
		setEdit,
		setVisibleForm,
		setRecord,
		getModel,
		page,
		limit,
		deleteModel,
		kichHoatMucThuModel,
		tatKichHoatMucThuModel,
		handleEdit,
	} = useModel('thu.mucthu');
	const { record: recordKhoanThu } = useModel('thu.khoanthu');
	const { record: recNamHoc, danhSach: danhSachNamHoc, setRecord: setNamHoc } = useModel('daotao.namhoc');
	const { maKhoanThu } = props;
	const [visibleImport, setVisibleImport] = useState<boolean>(false);
	const [viewDongBo, setViewDongBo] = useState<boolean>(false);

	const getData = () => getModel({ namHoc: recNamHoc?.ma, maKhoanThu });

	const handleKichHoat = (record: MucThu.Record) => kichHoatMucThuModel(record?._id, getData);

	const handleTatKichHoat = (record: MucThu.Record) => tatKichHoatMucThuModel(record?._id, getData);

	const handleCopy = (record: MucThu.Record) => {
		setRecord({ ...record, _id: '-' + record._id, name: '', ma: '' });
		setEdit(false);
		setVisibleForm(true);
	};

	const columns: IColumn<MucThu.Record>[] = [
		{
			title: 'Mã',
			dataIndex: 'ma',
			align: 'center',
			width: 100,
			filterType: 'string',
		},
		{
			title: 'Tên mức thu',
			dataIndex: 'name',
			width: 250,
			filterType: 'string',
		},
		{
			title: 'Loại khoản thu',
			dataIndex: 'maKhoanThu',
			width: 120,
			render: (val, rec) => rec.khoanThu?.name ?? val,
			filterType: 'customselect',
			filterCustomSelect: <SelectKhoanThu hasCreate={false} multiple selectMa />,
			hide: !!maKhoanThu,
		},
		{
			title: 'Mức thu',
			dataIndex: 'unitAmount',
			width: 120,
			align: 'right',
			sortable: true,
			filterType: 'number',
			render: (val, rec) => inputFormat(val) + ' ' + rec.currency,
		},
		{
			title: 'Trạng thái',
			dataIndex: 'active',
			align: 'center',
			width: 80,
			render: (val, record) => (
				<Switch
					checked={record?.active}
					size='small'
					onChange={() => (!record?.active ? handleKichHoat(record) : handleTatKichHoat(record))}
				/>
			),
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 120,
			fixed: 'right',
			render: (val, record) => (
				<>
					<Tooltip title='Sao chép'>
						<Button type='link' onClick={() => handleCopy(record)} icon={<CopyOutlined />} />
					</Tooltip>
					<Tooltip title='Chỉnh sửa'>
						<Button onClick={() => handleEdit(record)} type='link' icon={<EditOutlined />} />
					</Tooltip>
					<Tooltip title='Xóa'>
						<Popconfirm
							disabled={record?.active}
							onConfirm={() => deleteModel(record._id, getData)}
							title='Bạn có chắc chắn muốn xóa mức thu này?'
							placement='topLeft'
						>
							<Button type='link' danger disabled={record?.active} icon={<DeleteOutlined />} />
						</Popconfirm>
					</Tooltip>
				</>
			),
		},
	];

	return (
		<TableBase
			columns={columns}
			getData={getData}
			dependencies={[page, limit, recNamHoc?._id, maKhoanThu]}
			modelName='thu.mucthu'
			title={`Danh sách mức thu ${maKhoanThu && recordKhoanThu ? 'cho "' + recordKhoanThu.name + '"' : ''}`}
			Form={CardFormItem}
			widthDrawer={800}
			formProps={{ maKhoanThu }}
			otherButtons={[
				<Space key='1'>
					{!maKhoanThu ? (
						<Button icon={<SyncOutlined />} onClick={() => setViewDongBo(true)}>
							Đồng bộ từ năm cũ
						</Button>
					) : null}
					<Dropdown
						overlay={
							<Menu>
								<Menu.Item
									key='1'
									onClick={() =>
										getTemplateImportMucThu().then((response) => {
											fileDownload(response.data, 'Biểu mẫu import Mức thu.xlsx');
										})
									}
								>
									Tải biểu mẫu
								</Menu.Item>
								<Menu.Item key='2' onClick={() => setVisibleImport(true)}>
									Nhập dữ liệu
								</Menu.Item>
							</Menu>
						}
					>
						<Button icon={<ImportOutlined />}>Nhập dữ liệu</Button>
					</Dropdown>
					{/* <Button icon={<ExportOutlined />}>Xuất dữ liệu</Button> */}
				</Space>,
			]}
		>
			<div style={{ marginBottom: 12 }}>
				<SelectNamHoc
					value={recNamHoc?._id}
					onChange={(val) => setNamHoc(danhSachNamHoc.find((item) => item._id === val))}
					isSetRecord={!recNamHoc?._id}
					style={{ width: 200 }}
				/>
			</div>

			<ModalImportMucThu visible={visibleImport} setVisible={setVisibleImport} />

			<ModalDongBoMucThu visible={viewDongBo} setVisible={setViewDongBo} getData={getData} />
		</TableBase>
	);
};

export default MucThuPage;
