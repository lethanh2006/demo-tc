import MyDatePicker from '@/components/MyDatePicker';
import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import type { DotThu } from '@/services/TaiChinh/Thu/DotThu/typings';
import dayjs from '@/utils/dayjs';
import { Button, Modal } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';

const ModalCongNoChiTiet = (props: { visible: boolean; setVisible: (val: boolean) => void }) => {
	const intl = useIntl();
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
			title: intl.formatMessage({ id: 'thongtinthu.phieuthu.ten_dot_thu' }),
			dataIndex: 'tenDot',
			width: 200,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.phieuthu.thoi_gian' }),
			width: 150,
			align: 'center',
			render: (val, rec) =>
				rec.thoiGianBatDau ? (
					[
						dayjs(rec.thoiGianBatDau).format('HH:mm DD/MM/YYYY'),
						dayjs(rec.thoiGianKetThuc).format('HH:mm DD/MM/YYYY'),
					].join(' - ')
				) : (
					<i style={{ color: 'red' }}>{intl.formatMessage({ id: 'thongtinthu.phieuthu.chua_co_thoi_gian' })}</i>
				),
		},
	];

	return (
		<Modal
			open={visible}
			onCancel={onCancel}
			title={intl.formatMessage({ id: 'thongtinthu.phieuthu.congno.title' })}
			width={800}
			footer={null}
		>
			<div style={{ marginBottom: 12 }}>
				{intl.formatMessage({ id: 'thongtinthu.phieuthu.ky_hoc' })}:{' '}
				<span className='fw500'>{recHocKy?.ten ?? '--'}</span>
			</div>
			<div style={{ marginBottom: 12 }}>
				{intl.formatMessage({ id: 'thongtinthu.phieuthu.congno.thong_ke_den' })}{' '}
				<MyDatePicker
					value={ketThuc as any}
					onChange={(val) => setKetThuc(val as any)}
					format='HH:mm DD/MM/YYYY'
					showTime={{ showHour: true, showMinute: true }}
					style={{ width: 200 }}
				/>
			</div>

			<div className='fw500' style={{ marginBottom: 8 }}>
				{intl.formatMessage({ id: 'thongtinthu.phieuthu.chon_dot_thu' })}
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
						onChange: (selectedRowKeys) => setSelectedIds(selectedRowKeys as string[]),
						columnWidth: 40,
					},
				}}
			>
				<div>
					{intl.formatMessage({ id: 'thongtinthu.phieuthu.congno.da_chon' }, { val: selectedIds?.length ?? 0 })}
				</div>
			</TableStaticData>

			<div className='form-footer'>
				<Button type='primary' disabled={!selectedIds?.length} loading={formSubmiting} onClick={onExport}>
					{intl.formatMessage({ id: 'global.button.xacnhan' })}
				</Button>
				<Button onClick={onCancel}>{intl.formatMessage({ id: 'global.button.huy' })}</Button>
			</div>
		</Modal>
	);
};

export default ModalCongNoChiTiet;
