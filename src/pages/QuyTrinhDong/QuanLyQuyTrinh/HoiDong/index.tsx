import TableBase from '@/components/Table';
import type { IColumn } from '@/components/Table/typing';
import type { HoiDong } from '@/services/QuyTrinhDong/HoiDong/typings';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Modal, Popconfirm, Tooltip } from 'antd';
import moment from 'moment';
import { useCallback, useState } from 'react';
import { useModel } from 'umi';
import FormHoiDong from './components/Form';
import TableThanhVien from './components/TableThanhVien';
import SelectDotKhaiBao from '../components/DotKhaiBao/Select';

const QuanLyHoiDong = (props: { hasFilterDot?: boolean; hideCard?: boolean }) => {
	const { getModel, page, limit, condition, deleteModel, setRecord, setEdit, setVisibleForm } =
		useModel('quytrinh.hoidong');
	const { record: recordQuyTrinh } = useModel('quytrinh.quanlyquytrinh');
	const { quyTrinhSelect, maBuoc } = useModel('quytrinh.khaibaoquytrinh');
	const [visibleViewThanhVien, setVisibleViewThanhVien] = useState<boolean>(false);
	const [dotQuyTrinhId, setDotQuyTrinhId] = useState<string>();
	const onCancelViewThanhVien = useCallback(() => {
		setVisibleViewThanhVien(false);
	}, []);

	const getData = () => {
		getModel({ dotQuyTrinhId, maBuoc, quyTrinhId: quyTrinhSelect?._id });
	};

	const columns: IColumn<HoiDong.IRecord>[] = [
		{
			title: 'Tên hội đồng',
			dataIndex: 'ten',
			width: 150,
			filterType: 'string',
		},
		{
			title: 'Thời gian',
			width: 150,
			render: (record: HoiDong.IRecord) => (
				<div>
					{moment(record.startDate).format('HH:mm DD/MM/YYYY')} - {moment(record.endDate).format('HH:mm DD/MM/YYYY')}
				</div>
			),
		},
		{
			title: 'Danh sách thành viên',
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
					{record.danhSachThanhVien.length} thành viên
				</Button>
			),
		},
		{
			title: 'Bước',
			width: 200,
			align: 'center',
			render: (record: HoiDong.IRecord) =>
				recordQuyTrinh?.danhSachBuocXuLy?.find((item) => item.ma === record.maBuoc)?.ten,
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 120,
			fixed: 'right',
			render: (rec: HoiDong.IRecord) => (
				<>
					<Tooltip title='Chỉnh sửa'>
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
					<Tooltip title='Xóa'>
						<Popconfirm
							onConfirm={() => deleteModel(rec._id ?? '', getModel)}
							title='Bạn có chắc chắn muốn xóa?'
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
				otherProps={{ size: 'small' }}
				otherButtons={[
					<>
						{props.hasFilterDot && (
							<SelectDotKhaiBao
								allowClear
								placeholder='Lọc theo đợt'
								size={'small'}
								style={{ width: 170 }}
								idQuyTrinh={quyTrinhSelect?._id ?? ''}
								onChange={(val: any) => {
									setDotQuyTrinhId(val);
								}}
							/>
						)}
					</>,
				]}
				hideCard={props.hideCard}
				title={'Danh sách hội đồng'}
				modelName={'quytrinh.hoidong'}
				columns={columns}
				dependencies={[page, limit, condition, dotQuyTrinhId, maBuoc, quyTrinhSelect?._id]}
				Form={FormHoiDong}
				getData={getData}
				widthDrawer={1000}
				destroyModal
			/>
			<Modal
				width={900}
				title='Danh sách thành viên'
				footer={
					<Button type='primary' onClick={onCancelViewThanhVien}>
						Đóng
					</Button>
				}
				visible={visibleViewThanhVien}
				onCancel={onCancelViewThanhVien}
			>
				<TableThanhVien mode='view' />
			</Modal>
		</>
	);
};
export default QuanLyHoiDong;
