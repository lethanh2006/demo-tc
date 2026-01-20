import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { inputFormat } from '@/utils/utils';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Popconfirm } from 'antd';
import { useIntl, useModel } from 'umi';
import FormMucChi from './components/Form';

const DanhSachMucChiPage = () => {
	const intl = useIntl();
	const { record: recChi } = useModel('kehoachnam.chikehoachhoatdong');
	const { getModel, handleEdit, page, limit, deleteModel } = useModel('kehoachnam.danhsachchi');

	const getData = () => {
		getModel({ chiKeHoachHoatDongId: recChi?._id });
	};

	const columns: IColumn<KeHoachNam.IDanhSachChi>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.mucchi' }),
			dataIndex: 'mucChi',
			width: 150,
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.trinhdo' }),
			dataIndex: 'trinhDo',
			width: 150,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.hinhthuc' }),
			dataIndex: 'hinhThuc',
			width: 150,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.tinhchat' }),
			dataIndex: 'tinhChat',
			width: 120,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.doituong' }),
			dataIndex: 'doiTuong',
			width: 150,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.donvi' }),
			dataIndex: 'donVi',
			width: 150,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.dinhmuc' }),
			dataIndex: 'dinhMuc',
			align: 'center',
			width: 120,
			render: (val, rec) => val && `${inputFormat(val)} VNĐ`,
			filterType: 'number',
			sortable: true,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.ghichu' }),
			dataIndex: 'ghiChu',
			width: 220,
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.thaotac' }),
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend
						tooltip={intl.formatMessage({ id: 'global.button.chinhsua' })}
						type='link'
						onClick={() => handleEdit(rec)}
						icon={<EditOutlined />}
					/>
					<Popconfirm
						onConfirm={() => deleteModel(rec._id, getData)}
						title={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.xoamucchiconfirm' })}
						placement='topRight'
					>
						<ButtonExtend
							tooltip={intl.formatMessage({ id: 'global.button.xoa' })}
							danger
							type='link'
							icon={<DeleteOutlined />}
						/>
					</Popconfirm>
				</>
			),
		},
	];

	return (
		<>
			<TableBase
				getData={getData}
				columns={columns}
				params={{ chiKeHoachHoatDongId: recChi?._id }}
				dependencies={[page, limit, recChi?._id]}
				modelName='kehoachnam.danhsachchi'
				title={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.mucchititle' })}
				Form={FormMucChi}
				formProps={{ getData }}
				widthDrawer={800}
				hideCard
				// buttons={{ import: true, export: true }}
			/>
		</>
	);
};

export default DanhSachMucChiPage;
