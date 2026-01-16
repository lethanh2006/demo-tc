import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import SelectNamHoc from '@/pages/DaoTao/NamHoc/Select';
import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import { inputFormat } from '@/utils/utils';
import { CopyOutlined, DeleteOutlined, EditOutlined, SyncOutlined } from '@ant-design/icons';
import { Button, Popconfirm, Space, Switch, Tooltip } from 'antd';
import { useState } from 'react';
import { useIntl, useModel } from 'umi';
import SelectKhoanThu from '../KhoanThu/components/Select';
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
	const intl = useIntl();

	const getData = () => recNamHoc?.ma && getModel({ namHoc: recNamHoc?.ma, maKhoanThu });

	const handleKichHoat = (record: MucThu.IRecord) => kichHoatMucThuModel(record?._id, getData);

	const handleTatKichHoat = (record: MucThu.IRecord) => tatKichHoatMucThuModel(record?._id, getData);

	const handleCopy = (record: MucThu.IRecord) => {
		setRecord({ ...record, _id: '-' + record._id, name: '', ma: '' });
		setEdit(false);
		setVisibleForm(true);
	};

	const columns: IColumn<MucThu.IRecord>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.ma' }),
			dataIndex: 'ma',
			width: 120,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.ten' }),
			dataIndex: 'name',
			width: 200,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.loaikhoanthu' }),
			dataIndex: 'maKhoanThu',
			width: 120,
			render: (val, rec) => rec.khoanThu?.name ?? val,
			filterType: 'customselect',
			filterCustomSelect: <SelectKhoanThu multiple selectMa />,
			hide: !!maKhoanThu,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.mucthu' }),
			dataIndex: 'unitAmount',
			width: 120,
			align: 'right',
			sortable: true,
			filterType: 'number',
			render: (val, rec) => inputFormat(val) + ' ' + rec.currency,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.trangthai' }),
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
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.thaotac' }),
			align: 'center',
			width: 120,
			fixed: 'right',
			render: (val, record) => (
				<>
					<Tooltip title={intl.formatMessage({ id: 'thongtinthu.mucthu.saochep' })}>
						<Button type='link' onClick={() => handleCopy(record)} icon={<CopyOutlined />} />
					</Tooltip>
					<Tooltip title={intl.formatMessage({ id: 'global.button.chinhsua' })}>
						<Button onClick={() => handleEdit(record)} type='link' icon={<EditOutlined />} />
					</Tooltip>
					<Tooltip title={intl.formatMessage({ id: 'global.button.xoa' })}>
						<Popconfirm
							disabled={record?.active}
							onConfirm={() => deleteModel(record._id, getData)}
							title={intl.formatMessage({ id: 'global.button.xoa.confirm' })}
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
			title={
				maKhoanThu && recordKhoanThu
					? intl.formatMessage(
							{ id: 'thongtinthu.mucthu.title_cho_khoan_thu' },
							{ name: recordKhoanThu.name },
					  )
					: intl.formatMessage({ id: 'thongtinthu.mucthu.title' })
			}
			Form={CardFormItem}
			widthDrawer={800}
			formProps={{ maKhoanThu }}
			buttons={{ import: true, export: true }}
			otherButtons={[
				<Space key='1'>
					{!maKhoanThu ? (
						<Button icon={<SyncOutlined />} onClick={() => setViewDongBo(true)}>
							{intl.formatMessage({ id: 'thongtinthu.mucthu.dongbo' })}
						</Button>
					) : null}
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
