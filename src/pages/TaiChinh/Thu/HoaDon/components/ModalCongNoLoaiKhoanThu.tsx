import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';
import dayjs from '@/utils/dayjs';
import { Button, Modal } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const ModalCongNoChiTietLoaiKhoanThu = (props: { visible: boolean; setVisible: (val: boolean) => void }) => {
	const { record: recHocKy } = useModel('daotao.hocky');
	const { danhSach, selectedIds, setSelectedIds, thongKeDotThuChiTietLoaiKhoanThuModel, formSubmiting } =
		useModel('thu.dotthu');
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
			thongKeDotThuChiTietLoaiKhoanThuModel({ dotThuId: selectedIds[0] })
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
		<Modal
			open={visible}
			onCancel={onCancel}
			title='Xuất bảng công nợ chi tiết theo loại khoản thu'
			width={800}
			footer={null}
		>
			<div style={{ marginBottom: 12 }}>
				Kỳ học: <span className='fw500'>{recHocKy?.ten ?? '--'}</span>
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
						type: 'radio',
						selectedRowKeys: selectedIds ?? [],
						onChange: (selectedRowKeys: string[]) => {
							setSelectedIds(selectedRowKeys.slice(0, 1));
						},
						columnWidth: 40,
					},
				}}
			>
				<div className='fw500'>Chọn các đợt thu cần thống kê</div>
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

export default ModalCongNoChiTietLoaiKhoanThu;
