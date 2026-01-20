import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import type { DotChi } from '@/services/TaiChinh/Chi/DotChi/typings';
import dayjs from '@/utils/dayjs';
import { DeleteOutlined, EditOutlined, MenuOutlined, PieChartOutlined } from '@ant-design/icons';
import { Button, Divider, Popconfirm, Popover, Switch, Tooltip } from 'antd';
import { useState } from 'react';
import { useIntl, useModel } from 'umi';
import SelectKhoanChi from '../KhoanChi/components/SelectKhoanChi';
import Form from './components/Form';
import ModalThongKeDotChi from './components/ModalThongKeDotChi';

const TaiChinhDotChi = () => {
	const intl = useIntl();
	const {
		setEdit,
		setVisibleForm,
		setRecord,
		getModel,
		page,
		limit,
		deleteModel,
		kichHoatDotChiModel,
		tatKichHoatDotChiModel,
	} = useModel('chi.dotchi');
	const [visibleModal, setVisibleModal] = useState<boolean>(false);

	const handleKichHoat = (record: DotChi.Record) => kichHoatDotChiModel(record?._id, getModel);

	const handleTatKichHoat = (record: DotChi.Record) => tatKichHoatDotChiModel(record?._id, getModel);

	const handleEdit = (record: DotChi.Record) => {
		setRecord(record);
		setVisibleForm(true);
		setEdit(true);
	};

	const handleReport = (record: DotChi.Record) => {
		setRecord(record);
		setVisibleModal(true);
	};

	const columns: IColumn<DotChi.Record>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinchi.dotchi.ten' }),
			dataIndex: 'tenDot',
			width: 150,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.dotchi.khoanchi' }),
			dataIndex: 'khoanChiId',
			width: 100,
			render: (val, rec) => rec.khoanChi?.ten,
			filterType: 'customselect',
			filterCustomSelect: <SelectKhoanChi hasCreate={false} multiple />,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.dotchi.thoigian' }),
			align: 'center',
			width: 150,
			render: (val, rec) =>
				[dayjs(rec.thoiGianBatDau).format('DD/MM/YYYY'), dayjs(rec.thoiGianKetThuc).format('DD/MM/YYYY')].join(' - '),
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.dotchi.trangthai' }),
			dataIndex: 'kichHoat',
			align: 'center',
			width: 60,
			render: (val, record) => (
				<Switch
					checked={record?.kichHoat}
					size='small'
					onChange={
						!record?.kichHoat
							? () => {
									handleKichHoat(record);
								}
							: () => {
									handleTatKichHoat(record);
								}
					}
				/>
			),
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.dotchi.thaotac' }),
			align: 'center',
			width: 60,
			fixed: 'right',
			render: (record: DotChi.Record) => (
				<Popover
					placement='left'
					content={
						<>
							<Tooltip title={intl.formatMessage({ id: 'thongtinchi.dotchi.thongke' })}>
								<Button onClick={() => handleReport(record)} shape={'circle'}>
									<PieChartOutlined />
								</Button>
							</Tooltip>
							<Divider type={'vertical'} />
							<Tooltip title={intl.formatMessage({ id: 'global.button.chinhsua' })}>
								<Button
									type={'primary'}
									shape={'circle'}
									onClick={() => handleEdit(record)}
									disabled={record?.kichHoat || dayjs().isAfter(record.thoiGianBatDau)}
								>
									<EditOutlined />
								</Button>
							</Tooltip>
							<Divider type={'vertical'} />
							<Tooltip title={intl.formatMessage({ id: 'global.button.xoa' })}>
								<Popconfirm
									disabled={record?.kichHoat || dayjs().isAfter(record.thoiGianBatDau)}
									onConfirm={() => deleteModel(record._id, getModel)}
									title={intl.formatMessage({ id: 'thongtinchi.dotchi.xoaconfirm' })}
									placement='topLeft'
								>
									<Button shape={'circle'} danger disabled={record?.kichHoat || dayjs().isAfter(record.thoiGianBatDau)}>
										<DeleteOutlined />
									</Button>
								</Popconfirm>
							</Tooltip>
						</>
					}
				>
					<Button icon={<MenuOutlined />} type='link' />
				</Popover>
			),
		},
	];

	return (
		<>
			<TableBase
				columns={columns}
				dependencies={[page, limit]}
				modelName='chi.dotchi'
				title={intl.formatMessage({ id: 'thongtinchi.dotchi.title' })}
				Form={Form}
				widthDrawer={600}
			/>

			<ModalThongKeDotChi visible={visibleModal} setVisible={setVisibleModal} />
		</>
	);
};

export default TaiChinhDotChi;
