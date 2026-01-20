import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Popconfirm } from 'antd';
import { useIntl, useModel } from 'umi';
import ModalChiKHHD from './components/ModalForm';

const KeHoachHoatDongChi = () => {
	const intl = useIntl();
	const { handleEdit, page, limit, deleteModel } = useModel('kehoachnam.chikehoachhoatdong');

	const columns: IColumn<KeHoachNam.IChiKeHoachHoatDong>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.tenhoatdong' }),
			dataIndex: 'tenKeHoach',
			width: 220,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.thaotac' }),
			align: 'center',
			width: 60,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend
						tooltip={intl.formatMessage({ id: 'global.button.chinhsua' })}
						type='link'
						icon={<EditOutlined />}
						onClick={() => handleEdit(rec)}
					/>

					<Popconfirm
						title={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.xoaconfirm' })}
						onConfirm={() => deleteModel(rec._id)}
					>
						<ButtonExtend
							tooltip={intl.formatMessage({ id: 'global.button.xoa' })}
							type='link'
							icon={<DeleteOutlined />}
							danger
						/>
					</Popconfirm>
				</>
			),
		},
	];

	return (
		<>
			<TableBase
				columns={columns}
				dependencies={[page, limit]}
				modelName='kehoachnam.chikehoachhoatdong'
				title={intl.formatMessage({ id: 'thongtinchi.kehoachhoatdong.title' })}
				Form={ModalChiKHHD}
				widthDrawer={1000}
			/>
		</>
	);
};

export default KeHoachHoatDongChi;
