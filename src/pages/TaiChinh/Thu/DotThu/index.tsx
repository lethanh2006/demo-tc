import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import useCheckAccess from '@/hooks/useCheckAccess';
import SelectPhanVungCuaToi from '@/pages/Core/PhanVungUser/Select';
import FilterHocKy from '@/pages/DaoTao/HocKy/Filter';
import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import type { MucThu } from '@/services/TaiChinh/Thu/MucThu/typings';
import { currencyFormat } from '@/utils/utils';
import { DeleteOutlined, EditOutlined, PieChartOutlined } from '@ant-design/icons';
import { Card, Checkbox, message, Popconfirm, Switch, Tag } from 'antd';
import moment from 'moment';
import { useState } from 'react';
import { useModel } from 'umi';
import Modal from './components/Modal';
import ModalThongKeDotThu from './components/ModalThongKeDotThu';

const TaiChinhDotThu = () => {
	const { record: recHocKy } = useModel('daotao.hocky');
	const { setRecord, getModel, page, limit, deleteModel, kichHoatDotThuModel, handleEdit, putModel, setDanhSach } =
		useModel('thu.dotthu');
	const { record: recPhanVung, danhSach: danhSachPhanVung, setRecord: setPhanVung } = useModel('core.phanvunguser');
	const [visibleModal, setVisibleModal] = useState<boolean>(false);
	const condition = { maHocKy: recHocKy?.ma };
	const allPhanVung = useCheckAccess('tai-chinh|all-partition');

	const getData = () => {
		if (!!allPhanVung || !!recPhanVung?.dataPartitionCode)
			getModel(
				condition,
				undefined,
				undefined,
				undefined,
				undefined,
				undefined,
				undefined,
				undefined,
				undefined,
				undefined,
				{ dataPartitionCode: recPhanVung?.dataPartitionCode },
			);
		else setDanhSach([]);
	};

	const handleKichHoat = (rec: DotThu.IRecord) => {
		if (rec.thoiGianBatDau && rec.thoiGianKetThuc) kichHoatDotThuModel(rec?._id, 'active', getData);
		else message.error('Chưa cấu hình thời gian thu');
	};

	const handleTatKichHoat = (rec: DotThu.IRecord) => kichHoatDotThuModel(rec?._id, 'inactive', getData);

	const handleSoDuVi = (rec: DotThu.IRecord, suDungVi: boolean) =>
		rec._id && putModel(rec._id, { suDungVi }, getData).catch((er) => console.log(er));

	const handleReport = (record: DotThu.IRecord) => {
		setRecord(record);
		setVisibleModal(true);
	};

	const onCell = (rec: DotThu.IRecord) => ({
		onClick: () => handleReport(rec),
		style: { cursor: 'pointer' },
	});

	const columns: IColumn<DotThu.IRecord>[] = [
		{
			title: 'Tên đợt thu',
			dataIndex: 'tenDot',
			width: 220,
			filterType: 'string',
			onCell,
		},
		{
			title: 'Thời gian',
			width: 150,
			align: 'center',
			render: (val, rec) =>
				rec.thoiGianBatDau ? (
					[
						moment(rec.thoiGianBatDau).format('HH:mm DD/MM/YYYY'),
						moment(rec.thoiGianKetThuc).format('HH:mm DD/MM/YYYY'),
					].join(' - ')
				) : (
					<i style={{ color: 'red' }}>Chưa có thời gian</i>
				),
			onCell,
		},
		{
			title: 'Trạng thái',
			width: 150,
			render: (val, rec) =>
				rec.thoiGianBatDau && rec.thoiGianKetThuc ? (
					moment().isAfter(moment(rec.thoiGianKetThuc)) ? (
						<Tag color='orange'>Đã kết thúc</Tag>
					) : moment().isBefore(moment(rec.thoiGianBatDau)) ? (
						<Tag color='yellow'>Chưa bắt đầu</Tag>
					) : rec.kichHoat ? (
						<Tag color='green'>Đang diễn ra</Tag>
					) : (
						<Tag color='blue'>Đang trong thời gian</Tag>
					)
				) : null,
			align: 'center',
			onCell,
		},
		{
			title: 'Kích hoạt',
			dataIndex: 'kichHoat',
			align: 'center',
			width: 80,
			render: (val, record) => (
				<Switch
					checked={record?.kichHoat}
					size='small'
					onChange={() => (!record?.kichHoat ? handleKichHoat(record) : handleTatKichHoat(record))}
				/>
			),
		},
		{
			title: 'Được sử dụng ví',
			dataIndex: 'suDungVi',
			align: 'center',
			width: 80,
			render: (val, rec) => <Checkbox checked={val} onChange={(i) => handleSoDuVi(rec, i.target.checked)} />,
		},
		{
			title: 'Nguồn thu',
			dataIndex: 'danhSachNguonThu',
			render: (val: NguonThu.IRecord[]) => val?.map((item) => item.name)?.join(', '),
			width: 140,
			onCell,
		},
		{
			title: 'Loại khoản thu',
			dataIndex: 'danhSachKhoanThu',
			render: (val: KhoanThu.IRecord[]) => (
				<ExpandText>
					{val?.map((item) => (
						<div key={item._id}>- {item.name}</div>
					))}
				</ExpandText>
			),
			width: 180,
		},
		{
			title: 'Mức thu',
			dataIndex: 'danhSachMucThu',
			width: 180,
			render: (val: MucThu.IRecord[]) => (
				<ExpandText>
					{val?.map((item) => (
						<div key={item._id}>
							- {item.name} ({currencyFormat(item.unitAmount)} {item.currency})
						</div>
					))}
				</ExpandText>
			),
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 120,
			fixed: 'right',
			render: (record: DotThu.IRecord) => (
				<>
					<ButtonExtend
						tooltip='Thống kê'
						type='link'
						className='text-success'
						onClick={() => handleReport(record)}
						icon={<PieChartOutlined />}
					/>
					<ButtonExtend
						tooltip='Chỉnh sửa'
						type='link'
						onClick={() => handleEdit(record)}
						// disabled={record?.kichHoat || moment().isAfter(record.thoiGianBatDau)}
						icon={<EditOutlined />}
					/>
					<Popconfirm
						onConfirm={() => deleteModel(record._id, getData)}
						title='Bạn có chắc chắn muốn xóa đợt thu này?'
						placement='topRight'
					>
						<ButtonExtend
							tooltip='Xóa'
							danger
							type='link'
							icon={<DeleteOutlined />}
							disabled={!!record.thoiGianBatDau && moment().isAfter(record.thoiGianBatDau)}
						/>
					</Popconfirm>
				</>
			),
		},
	];

	return (
		<Card
			title='Đợt thu'
			extra={
				<>
					<SelectPhanVungCuaToi
						style={{ width: 200 }}
						value={recPhanVung?.dataPartitionCode}
						isSetRecord
						onChange={(val) => setPhanVung(danhSachPhanVung.find((item) => item.dataPartitionCode === val))}
						size='small'
					/>
				</>
			}
		>
			<TableBase
				columns={columns}
				params={condition}
				getData={getData}
				dependencies={[page, limit, recHocKy?.ma, recPhanVung?.dataPartitionCode]}
				modelName='thu.dotthu'
				title='Đợt thu'
				hideCard
				Form={Modal}
				formProps={{ getData }}
				widthDrawer={1000}
			>
				<div style={{ marginBottom: 12 }}>
					<FilterHocKy isSetHocKy allowClear />
				</div>
			</TableBase>

			<ModalThongKeDotThu visible={visibleModal} setVisible={setVisibleModal} />
		</Card>
	);
};

export default TaiChinhDotThu;
