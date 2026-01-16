import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import type { KhoanThu } from '@/services/TaiChinh/Thu/KhoanThu/typings';
import { maKhoanThuHocPhi } from '@/services/TaiChinh/Thu/constant';
import { ELoaiXuatHoaDon, EMaLoaiTinhThueKhoanThu } from '@/services/TaiChinh/constant';
import { DeleteOutlined, EditOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { Button, Modal, Popconfirm, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl, useModel } from 'umi';
import MucThuPage from '../MucThu';
import SelectNguonThu from '../NguonThu/components/Select';
import Form from './components/Form';

const KhoanThuPage = () => {
	const intl = useIntl();
	const { setRecord, getModel, record, page, limit, deleteModel, handleEdit } = useModel('thu.khoanthu');
	const [visibleModal, setVisibleModal] = useState<boolean>(false);

	useEffect(() => {
		return () => {
			setRecord(undefined);
		};
	}, []);

	const columns: IColumn<KhoanThu.IRecord>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinthu.khoanthu.ma' }),
			dataIndex: 'ma',
			width: 120,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.khoanthu.ten' }),
			dataIndex: 'name',
			width: 200,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.khoanthu.nguonthu' }),
			dataIndex: 'maNguonThu',
			width: 160,
			render: (val, rec) => rec.nguonThuChiTiet?.name ?? val,
			filterType: 'customselect',
			filterCustomSelect: <SelectNguonThu multiple selectMa />,
		},
		// {
		// 	title: 'Định kỳ',
		// 	dataIndex: 'dinhKy',
		// 	width: 120,
		// 	filterType: 'select',
		// 	filterData: Object.values(EDinhKy),
		// },
		{
			title: intl.formatMessage({ id: 'thongtinthu.khoanthu.loaidichvu' }),
			dataIndex: 'loaiTinhThue',
			width: 120,
			filterType: 'select',
			filterData: Object.values(EMaLoaiTinhThueKhoanThu),
			render: (val, rec) => `${val} ${val === EMaLoaiTinhThueKhoanThu.TINH_THUE ? `(${rec.mucThue}%)` : ''}`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.khoanthu.xuathoadon' }),
			dataIndex: 'xuatHoaDon',
			width: 120,
			filterType: 'select',
			filterData: Object.values(ELoaiXuatHoaDon),
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.khoanthu.thaotac' }),
			align: 'center',
			width: 120,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<Tooltip title={intl.formatMessage({ id: 'thongtinthu.khoanthu.themmucthu' })}>
						<Button
							onClick={() => {
								setRecord(rec);
								setVisibleModal(true);
							}}
							type='link'
							icon={<PlusCircleOutlined />}
						/>
					</Tooltip>
					<Tooltip title={intl.formatMessage({ id: 'global.button.chinhsua' })}>
						<Button onClick={() => handleEdit(rec)} type='link' icon={<EditOutlined />} />
					</Tooltip>
					<Tooltip title={intl.formatMessage({ id: 'global.button.xoa' })}>
						<Popconfirm
							onConfirm={() => deleteModel(rec._id, getModel)}
							title={intl.formatMessage({ id: 'thongtinthu.khoanthu.confirmxoa' })}
						>
							<Button disabled={rec.ma === maKhoanThuHocPhi} type='link' danger icon={<DeleteOutlined />} />
						</Popconfirm>
					</Tooltip>
				</>
			),
		},
	];

	return (
		<>
			<TableBase
				columns={columns}
				dependencies={[page, limit]}
				modelName='thu.khoanthu'
				title={intl.formatMessage({ id: 'thongtinthu.khoanthu.title' })}
				Form={Form}
				widthDrawer={800}
				buttons={{ export: true, import: true }}
			/>

			<Modal
				open={visibleModal}
				onCancel={() => setVisibleModal(false)}
				footer={null}
				style={{ padding: 0 }}
				width={1000}
			>
				<MucThuPage maKhoanThu={record?.ma} />
			</Modal>
		</>
	);
};

export default KhoanThuPage;
