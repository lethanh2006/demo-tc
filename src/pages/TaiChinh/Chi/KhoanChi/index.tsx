import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import type { KhoanChi } from '@/services/TaiChinh/Chi/KhoanChi/typings';
import { EDinhKy } from '@/services/TaiChinh/constant';
import { DeleteOutlined, EditOutlined, MenuOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Divider, Modal, Popconfirm, Popover } from 'antd';
import { useState } from 'react';
import { useIntl, useModel } from 'umi';
import MucChiPage from '../MucChi';
import SelectNguonChi from '../TaiChinhNguonChi/components/SelectnguonChi';
import Form from './components/Form';

const KhoanChiPage = () => {
	const intl = useIntl();
	const { setEdit, setVisibleForm, setRecord, getModel, record, page, limit, deleteModel } = useModel('chi.khoanchi');
	const [visibleModal, setVisibleModal] = useState<boolean>(false);

	const handleEdit = (rec: KhoanChi.IRecord) => {
		setRecord(rec);
		setVisibleForm(true);
		setEdit(true);
	};

	const columns: IColumn<KhoanChi.IRecord>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinchi.khoanchi.ma' }),
			dataIndex: 'ma',
			align: 'center',
			width: 80,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.khoanchi.ten' }),
			dataIndex: 'ten',
			width: 150,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.khoanchi.nguonchi' }),
			dataIndex: 'maNguonChi',
			width: 150,
			render: (val, rec) => rec.nguonChi?.ten,
			filterType: 'customselect',
			filterCustomSelect: <SelectNguonChi hasCreate={false} multiple />,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.khoanchi.dinhky' }),
			dataIndex: 'dinhKy',
			width: 80,
			filterType: 'select',
			filterData: Object.values(EDinhKy),
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.khoanchi.thaotac' }),
			align: 'center',
			width: 60,
			fixed: 'right',
			render: (val, rec) => (
				<Popover
					placement='left'
					content={
						<>
							<ButtonExtend
								tooltip={intl.formatMessage({ id: 'thongtinchi.khoanchi.themmucchi' })}
								onClick={() => {
									setRecord(rec);
									setVisibleModal(true);
								}}
								shape={'circle'}
								icon={<PlusOutlined />}
							/>
							<Divider type='vertical' />

							<ButtonExtend
								tooltip={intl.formatMessage({ id: 'global.button.chinhsua' })}
								type={'primary'}
								shape={'circle'}
								icon={<EditOutlined />}
								onClick={() => handleEdit(rec)}
							/>
							<Divider type='vertical' />

							<Popconfirm
								onConfirm={() => deleteModel(rec._id, getModel)}
								title={intl.formatMessage({ id: 'thongtinchi.khoanchi.xoaconfirm' })}
							>
								<ButtonExtend
									tooltip={intl.formatMessage({ id: 'global.button.xoa' })}
									shape={'circle'}
									icon={<DeleteOutlined />}
									danger
								/>
							</Popconfirm>
						</>
					}
				>
					<Button type='link' icon={<MenuOutlined />} />
				</Popover>
			),
		},
	];

	return (
		<>
			<TableBase
				columns={columns}
				dependencies={[page, limit]}
				modelName='chi.khoanchi'
				title={intl.formatMessage({ id: 'thongtinchi.khoanchi.titlepage' })}
				Form={Form}
				widthDrawer={600}
			/>

			<Modal
				open={visibleModal}
				onCancel={() => setVisibleModal(false)}
				footer={null}
				style={{ padding: 0 }}
				width={1000}
			>
				<MucChiPage maKhoanChi={record?.ma} />
			</Modal>
		</>
	);
};

export default KhoanChiPage;
