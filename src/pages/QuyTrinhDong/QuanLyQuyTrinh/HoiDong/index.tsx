import TableBase from '@/components/Table';
import type { IColumn } from '@/components/Table/typing';
import { HoiDong } from '@/services/QuyTrinhDong/HoiDong/typings';
import dayjs from '@/utils/dayjs';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Modal, Popconfirm, Tooltip } from 'antd';
import { useCallback, useState } from 'react';
import { useIntl, useModel } from 'umi';
import FormHoiDong from './components/Form';
import TableThanhVien from './components/TableThanhVien';

const QuanLyHoiDong = () => {
	const intl = useIntl();
	const { getModel, page, limit, condition, deleteModel, setRecord, setEdit, setVisibleForm } =
		useModel('quytrinh.hoidong');
	const { record: recordQuyTrinh } = useModel('quytrinh.quanlyquytrinh');

	const [visibleViewThanhVien, setVisibleViewThanhVien] = useState<boolean>(false);

	const onCancelViewThanhVien = useCallback(() => {
		setVisibleViewThanhVien(false);
	}, []);

	const columns: IColumn<HoiDong.IRecord>[] = [
		{
			title: intl.formatMessage({ id: 'quytrinhdong.tenhoidong' }),
			dataIndex: 'ten',
			width: 150,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'quytrinhdong.thoigian' }),
			width: 150,
			render: (record: HoiDong.IRecord) => (
				<div>
					{dayjs(record.startDate).format('HH:mm DD/MM/YYYY')} - {dayjs(record.endDate).format('HH:mm DD/MM/YYYY')}
				</div>
			),
		},
		{
			title: intl.formatMessage({ id: 'quytrinhdong.danhsachthanhvien' }),
			width: 150,
			align: 'center',
			render: (record: HoiDong.IRecord) => (
				<Button
					onClick={() => {
						setRecord(record);
						setVisibleViewThanhVien(true);
					}}
					type='link'
				>
					{record.danhSachThanhVien.length} {intl.formatMessage({ id: 'quytrinhdong.thanhvien' })}
				</Button>
			),
		},
		{
			title: intl.formatMessage({ id: 'quytrinhdong.buoc' }),
			width: 200,
			align: 'center',
			render: (record: HoiDong.IRecord) =>
				recordQuyTrinh?.danhSachBuocXuLy?.find((item) => item.ma === record.maBuoc)?.ten,
		},
		{
			title: intl.formatMessage({ id: 'quytrinhdong.thaotac' }),
			align: 'center',
			width: 120,
			fixed: 'right',
			render: (rec: HoiDong.IRecord) => (
				<>
					<Tooltip title={intl.formatMessage({ id: 'global.button.chinhsua' })}>
						<Button
							onClick={() => {
								setRecord(rec);
								setEdit(true);
								setVisibleForm(true);
							}}
							type='link'
							icon={<EditOutlined />}
						/>
					</Tooltip>
					<Tooltip title={intl.formatMessage({ id: 'global.button.xoa' })}>
						<Popconfirm
							onConfirm={() => deleteModel(rec._id ?? '', getModel)}
							title={intl.formatMessage({ id: 'quytrinhdong.xacnhanxoa' })}
							placement='topLeft'
						>
							<Button danger type='link' icon={<DeleteOutlined />} />
						</Popconfirm>
					</Tooltip>
				</>
			),
		},
	];
	return (
		<>
			<TableBase
				title={intl.formatMessage({ id: 'quytrinhdong.danhsachhoidong' })}
				modelName={'quytrinh.hoidong'}
				columns={columns}
				dependencies={[page, limit, condition]}
				Form={FormHoiDong}
				getData={getModel}
				widthDrawer={1000}
				destroyModal
			/>
			<Modal
				width={900}
				title={intl.formatMessage({ id: 'quytrinhdong.danhsachthanhvien' })}
				footer={
					<Button type='primary' onClick={onCancelViewThanhVien}>
						{intl.formatMessage({ id: 'global.button.dong' })}
					</Button>
				}
				open={visibleViewThanhVien}
				onCancel={onCancelViewThanhVien}
			>
				<TableThanhVien mode='view' />
			</Modal>
		</>
	);
};
export default QuanLyHoiDong;
