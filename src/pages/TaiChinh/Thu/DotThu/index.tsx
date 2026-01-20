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
import dayjs from '@/utils/dayjs';
import { currencyFormat } from '@/utils/utils';
import { DeleteOutlined, EditOutlined, MenuOutlined, PieChartOutlined, ReloadOutlined } from '@ant-design/icons';
import { Button, Card, Checkbox, Dropdown, message, Modal, Switch, Tag } from 'antd';
import { useState } from 'react';
import { useIntl, useModel } from 'umi';
import ModalDotThu from './components/Modal';
import ModalThongKeDotThu from './components/ModalThongKeDotThu';

const TaiChinhDotThu = () => {
	const intl = useIntl();
	const { record: recHocKy } = useModel('daotao.hocky');
	const { setRecord, getModel, page, limit, deleteModel, kichHoatDotThuModel, handleEdit, putModel, setDanhSach } =
		useModel('thu.dotthu');
	const { record: recPhanVung, danhSach: danhSachPhanVung, setRecord: setPhanVung } = useModel('core.phanvunguser');
	const { capNhatTrangThaiCallbackModel } = useModel('thu.hoadon');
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
		else message.error(intl.formatMessage({ id: 'thongtinthu.dotthu.chuacauhinh' }));
	};

	const handleTatKichHoat = (rec: DotThu.IRecord) => kichHoatDotThuModel(rec?._id, 'inactive', getData);

	const handleSoDuVi = (rec: DotThu.IRecord, suDungVi: boolean) =>
		rec._id && putModel(rec._id, { suDungVi }, getData).catch((er) => console.log(er));

	const handleReport = (record: DotThu.IRecord) => {
		setRecord(record);
		setVisibleModal(true);
	};

	const handleDelete = (rec: DotThu.IRecord) => {
		Modal.confirm({
			title: intl.formatMessage({ id: 'thongtinthu.dotthu.xoatitle' }),
			content: intl.formatMessage({ id: 'thongtinthu.dotthu.xoaconfirm' }, { val: rec.tenDot }),
			okText: intl.formatMessage({ id: 'global.button.xoa' }),
			okType: 'danger',
			onOk: () => deleteModel(rec._id, getData),
		});
	};

	const handleRecall = (rec: DotThu.IRecord) => {
		Modal.confirm({
			title: intl.formatMessage({ id: 'thongtinthu.dotthu.capnhattitle' }),
			content: intl.formatMessage({ id: 'thongtinthu.dotthu.capnhatconfirm' }, { val: rec.tenDot }),
			onOk: () => capNhatTrangThaiCallbackModel('dot', rec._id),
		});
	};

	const onCell = (rec: DotThu.IRecord) => ({
		onClick: () => handleReport(rec),
		style: { cursor: 'pointer' },
	});

	const columns: IColumn<DotThu.IRecord>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinthu.dotthu.ten' }),
			dataIndex: 'tenDot',
			width: 220,
			filterType: 'string',
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.dotthu.thoigian' }),
			width: 150,
			align: 'center',
			render: (val, rec) =>
				rec.thoiGianBatDau ? (
					[
						dayjs(rec.thoiGianBatDau).format('HH:mm DD/MM/YYYY'),
						dayjs(rec.thoiGianKetThuc).format('HH:mm DD/MM/YYYY'),
					].join(' - ')
				) : (
					<i style={{ color: 'red' }}>{intl.formatMessage({ id: 'thongtinthu.dotthu.chuacothoigian' })}</i>
				),
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.dotthu.trangthai' }),
			width: 150,
			render: (val, rec) =>
				rec.thoiGianBatDau && rec.thoiGianKetThuc ? (
					dayjs().isAfter(dayjs(rec.thoiGianKetThuc)) ? (
						<Tag color='orange'>{intl.formatMessage({ id: 'thongtinthu.dotthu.trangthaiketthuc' })}</Tag>
					) : dayjs().isBefore(dayjs(rec.thoiGianBatDau)) ? (
						<Tag color='yellow'>{intl.formatMessage({ id: 'thongtinthu.dotthu.trangthaichuabatdau' })}</Tag>
					) : rec.kichHoat ? (
						<Tag color='green'>{intl.formatMessage({ id: 'thongtinthu.dotthu.trangthaidangdienra' })}</Tag>
					) : (
						<Tag color='blue'>{intl.formatMessage({ id: 'thongtinthu.dotthu.trangthaitrongthoigian' })}</Tag>
					)
				) : null,
			align: 'center',
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.dotthu.kichhoat' }),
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
			title: intl.formatMessage({ id: 'thongtinthu.dotthu.sudungvi' }),
			dataIndex: 'suDungVi',
			align: 'center',
			width: 80,
			render: (val, rec) => <Checkbox checked={val} onChange={(i) => handleSoDuVi(rec, i.target.checked)} />,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.dotthu.nguonthu' }),
			dataIndex: 'danhSachNguonThu',
			render: (val: NguonThu.IRecord[]) => val?.map((item) => item.name)?.join(', '),
			width: 140,
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.dotthu.loaikhoanthu' }),
			dataIndex: 'danhSachKhoanThu',
			render: (val: KhoanThu.IRecord[]) => (
				<ExpandText>{val?.map((item) => <div key={item._id}>- {item.name}</div>)}</ExpandText>
			),
			width: 180,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.dotthu.mucthu' }),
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
			title: intl.formatMessage({ id: 'thongtinthu.dotthu.thaotac' }),
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (record: DotThu.IRecord) => (
				<>
					<ButtonExtend
						tooltip={intl.formatMessage({ id: 'thongtinthu.dotthu.thongke' })}
						type='link'
						className='text-success'
						onClick={() => handleReport(record)}
						icon={<PieChartOutlined />}
					/>
					<Dropdown
						menu={{
							items: [
								{
									key: 'edit',
									icon: <EditOutlined />,
									label: intl.formatMessage({ id: 'global.button.chinhsua' }),
									onClick: () => handleEdit(record),
								},
								{
									key: 'recall',
									icon: <ReloadOutlined />,
									label: intl.formatMessage({ id: 'thongtinthu.dotthu.thongbao' }),
									onClick: () => handleRecall(record),
								},
								{
									key: 'delete',
									icon: <DeleteOutlined />,
									label: intl.formatMessage({ id: 'thongtinthu.dotthu.xoa' }),
									onClick: () => handleDelete(record),
									disabled: !!record.thoiGianBatDau && dayjs().isAfter(record.thoiGianBatDau),
									danger: true,
								},
							],
						}}
					>
						<Button type='link' icon={<MenuOutlined />} />
					</Dropdown>
				</>
			),
		},
	];

	return (
		<Card
			title={intl.formatMessage({ id: 'thongtinthu.dotthu.title' })}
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
				title={intl.formatMessage({ id: 'thongtinthu.dotthu.title' })}
				hideCard
				Form={ModalDotThu}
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
