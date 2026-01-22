import TableBase from '@/components/Table';
import { IColumn } from '@/components/Table/typing';
import { DMBangLuong } from '@/services/DanhMuc/LoaiBangLuong/typing';
import FormThemMoi from '@/pages/DanhMuc/BangLuong/components/Form';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Checkbox, Popconfirm, Switch } from 'antd';
import { useIntl, useModel } from 'umi';

const Bangluong = () => {
    const intl = useIntl();
	const { handleEdit, deleteModel, handleChangeStatus, handleView } = useModel('danhmuc.loaibangluong');

	const onCell = (rec: DMBangLuong.IRecord) => ({
		onClick: () => {
			handleView(rec);
		},
		style: { cursor: 'pointer' },
	});

	const columns: IColumn<DMBangLuong.IRecord>[] = [
		{
			title: intl.formatMessage({ id: 'bangluong.field.ma' }),
			dataIndex: 'ma',
			width: 80,
			filterType: 'string',
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'bangluong.field.tenphucap' }),
			dataIndex: 'tenPhuCap',
			width: 120,
			filterType: 'string',
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'bangluong.field.loaiphucap' }),
			dataIndex: 'tenLoaiPhuCap',
			width: 120,
			filterType: 'string',
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'bangluong.field.khautru' }),
			dataIndex: 'khauTru',
			width: 60,
      align:'center',
			onCell,
			render: (val) => <Checkbox checked={val} />,
		},
		{
			title: intl.formatMessage({ id: 'bangluong.field.trangthai' }),
			dataIndex: 'active',
			width: 80,
			align: 'center',
			render: (val, recordVal) => {
				return <Switch checked={val} onChange={(value) => handleChangeStatus(recordVal?._id, value)} />;
			},
		},
		{
			title: intl.formatMessage({ id: 'bangluong.field.thaotac' }),
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend
						disabled={rec.active}
						tooltip={rec?.active ? intl.formatMessage({ id: 'bangluong.tooltip.active.edit' }) : intl.formatMessage({ id: 'global.button.chinhsua' })}
						onClick={() => handleEdit(rec)}
						type='link'
						icon={<EditOutlined />}
					/>
					<Popconfirm
						disabled={rec.active}
						onConfirm={() => deleteModel(rec._id)}
						title={intl.formatMessage({ id: 'bangluong.confirm.delete' })}
						placement='topRight'
					>
						<ButtonExtend
							disabled={rec.active}
							tooltip={rec?.active ? intl.formatMessage({ id: 'bangluong.tooltip.active.delete' }) : intl.formatMessage({ id: 'global.button.xoa' })}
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
				widthDrawer={1000}
				Form={FormThemMoi}
				title={intl.formatMessage({ id: 'bangluong.title' })}
				modelName={'danhmuc.loaibangluong'}
				columns={columns}
			/>
		</>
	);
};
export default Bangluong;
