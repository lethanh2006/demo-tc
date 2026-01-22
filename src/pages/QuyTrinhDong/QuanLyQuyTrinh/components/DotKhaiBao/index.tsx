import TableBase from '@/components/Table';
import type { IColumn } from '@/components/Table/typing';
import FormDotQuyTrinh from '@/pages/QuyTrinhDong/QuanLyQuyTrinh/components/DotKhaiBao/components/Form';
import { activeDot } from '@/services/QuyTrinhDong/DotQuyTrinh/dotquytrinh';
import type { DotQuyTrinh } from '@/services/QuyTrinhDong/DotQuyTrinh/typing';
import dayjs from '@/utils/dayjs';
import { DeleteOutlined, EditOutlined, TeamOutlined } from '@ant-design/icons';
import { Button, message, Modal, Popconfirm, Switch, Tooltip } from 'antd';
import { useState } from 'react';
import { useIntl, useModel } from 'umi';
import QuanLyHoiDong from '../../HoiDong';

const DotKhaiBao = () => {
	const intl = useIntl();
	const { getModel, page, limit, condition, setRecord, deleteModel, setEdit, setVisibleForm } =
		useModel('quytrinh.dotquytrinh');
	const { record: recordKhaiBao } = useModel('quytrinh.quanlyquytrinh');
	const getData = async () => {
		getModel({ quyTrinhId: recordKhaiBao?._id });
	};

	const [visibleHoiDong, setVisibleHoiDong] = useState<boolean>(false);

	const handleCancelHoiDong = () => {
		setVisibleHoiDong(false);
	};

	const columns: IColumn<DotQuyTrinh.IRecord>[] = [
		{
			title: intl.formatMessage({ id: 'quytrinhdong.tendot' }),
			dataIndex: 'ten',
			width: 280,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'quytrinhdong.thoigianbatdau' }),
			dataIndex: 'thoiGianBatDau',
			width: 150,
			align: 'center',
			render: (val) => {
				return <>{val ? dayjs(val).format('DD/MM/YYYY') : intl.formatMessage({ id: 'quytrinhdong.khongcodulieu' })}</>;
			},
		},
		{
			title: intl.formatMessage({ id: 'quytrinhdong.thoigianketthuc' }),
			dataIndex: 'thoiGianKetThuc',
			width: 150,
			align: 'center',
			render: (val) => {
				return <>{val ? dayjs(val).format('DD/MM/YYYY') : intl.formatMessage({ id: 'quytrinhdong.khongcodulieu' })}</>;
			},
		},
		{
			title: intl.formatMessage({ id: 'quytrinhdong.trangthai' }),
			dataIndex: 'active',
			width: 150,
			align: 'center',
			render: (val, recordVal) => {
				return (
					<Switch
						checked={val}
						onChange={async () => {
							const res = await activeDot(recordVal?._id);
							if (res) {
								message.success(intl.formatMessage({ id: 'quytrinhdong.chuyentrangthaithanhcong' }));
								getData();
							}
						}}
					/>
				);
			},
		},
		{
			title: intl.formatMessage({ id: 'quytrinhdong.thaotac' }),
			align: 'center',
			width: 120,
			fixed: 'right',
			render: (recordVal: DotQuyTrinh.IRecord) => (
				<>
					<Tooltip title={intl.formatMessage({ id: 'global.button.chinhsua' })}>
						<Button
							onClick={() => {
								setRecord(recordVal);
								setEdit(true);
								setVisibleForm(true);
							}}
							type='link'
							icon={<EditOutlined />}
						/>
					</Tooltip>
					<Tooltip title={intl.formatMessage({ id: 'quytrinhdong.xoatruong' })}>
						<Popconfirm
							onConfirm={() => deleteModel(recordVal._id ?? '', getData)}
							title={intl.formatMessage({ id: 'quytrinhdong.xacnhanxoa' })}
							placement='topLeft'
						>
							<Button danger type='link' icon={<DeleteOutlined />} />
						</Popconfirm>
					</Tooltip>
					<Tooltip title={intl.formatMessage({ id: 'quytrinhdong.hoidong' })}>
						<Button
							type='link'
							shape={'circle'}
							icon={<TeamOutlined />}
							onClick={() => {
								setVisibleHoiDong(true);
								setRecord(recordVal);
							}}
						/>
					</Tooltip>
				</>
			),
		},
	];
	return (
		<>
			<TableBase
				hideCard
				modelName={'quytrinh.dotquytrinh'}
				columns={columns}
				dependencies={[page, limit, condition]}
				getData={getData}
				Form={FormDotQuyTrinh}
				widthDrawer={800}
				destroyModal
			/>
			<Modal
				width={1300}
				style={{ padding: 0 }}
				onCancel={handleCancelHoiDong}
				open={visibleHoiDong}
				footer={<Button onClick={handleCancelHoiDong}>{intl.formatMessage({ id: 'global.button.dong' })}</Button>}
			>
				<QuanLyHoiDong />
			</Modal>
		</>
	);
};
export default DotKhaiBao;
