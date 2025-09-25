import MyDatePicker from '@/components/MyDatePicker';
import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';
import dayjs from '@/utils/dayjs';
import { Button, Modal } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const ModalCongNoChiTiet = (props: { visible: boolean; setVisible: (val: boolean) => void }) => {
	const { record: recHocKy } = useModel('daotao.hocky');
	const { danhSach, selectedIds, setSelectedIds, thongKeDotThuChiTietModel, formSubmiting } = useModel('thu.dotthu');
	const [ketThuc, setKetThuc] = useState<string>();
	const { visible, setVisible } = props;

	useEffect(() => {
		return () => {
			setSelectedIds([]);
		};
	}, []);

	const onCancel = () => {
		setSelectedIds([]);
		setVisible(false);
	};

	const onExport = () => {
		if (selectedIds?.length)
			thongKeDotThuChiTietModel({ dotThuIds: selectedIds, thoiGianKetThuc: ketThuc })
				.then(() => onCancel())
				.catch((er) => console.log(er));
	};

	const columns: IColumn<DotThu.IRecord>[] = [
		{
			title: 'Tên đợt thu',
			dataIndex: 'tenDot',
			width: 200,
			filterType: 'string',
		},
		{
			title: 'Thời gian',
			width: 150,
			align: 'center',
			render: (val, rec) =>
				rec.thoiGianBatDau ? (
					[
						dayjs(rec.thoiGianBatDau).format('HH:mm DD/MM/YYYY'),
						dayjs(rec.thoiGianKetThuc).format('HH:mm DD/MM/YYYY'),
					].join(' - ')
				) : (
					<i style={{ color: 'red' }}>Chưa có thời gian</i>
				),
		},
	];

	return (
		<Modal open={visible} onCancel={onCancel} title='Xuất bảng công nợ chi tiết' width={800} footer={null}>
			<div style={{ marginBottom: 12 }}>
				Kỳ học: <span className='fw500'>{recHocKy?.ten ?? '--'}</span>
			</div>
			<div style={{ marginBottom: 12 }}>
				Thống kê tính đến thời điểm{' '}
				<MyDatePicker
					value={ketThuc as any}
					onChange={(val) => setKetThuc(val as any)}
					format='HH:mm DD/MM/YYYY'
					showTime={{ showHour: true, showMinute: true }}
					style={{ width: 200 }}
				/>
			</div>

			<div className='fw500' style={{ marginBottom: 8 }}>
				Chọn các đợt thu cần thống kê
			</div>
			<TableStaticData
				columns={columns}
				data={danhSach}
				addStt
				size='small'
				hasTotal
				otherProps={{
					scroll: { y: 450 },
					pagination: false,
					rowKey: (rec: DotThu.IRecord) => rec._id,
					rowSelection: {
						type: 'checkbox',
						selectedRowKeys: selectedIds ?? [],
						onChange: (selectedRowKeys: string[]) => setSelectedIds(selectedRowKeys),
						columnWidth: 40,
					},
				}}
			>
				<div>Đã chọn {selectedIds?.length ?? 0} đợt thu</div>
			</TableStaticData>

			<div className='form-footer'>
				<Button type='primary' disabled={!selectedIds?.length} loading={formSubmiting} onClick={onExport}>
					Xác nhận
				</Button>
				<Button onClick={onCancel}>Hủy</Button>
			</div>
		</Modal>
	);
};

export default ModalCongNoChiTiet;
