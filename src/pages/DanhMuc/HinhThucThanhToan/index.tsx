import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import type { HinhThucThanhToan } from '@/services/DanhMuc/HinhThucThanhToan/typing';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Popconfirm, Switch } from 'antd';
import { useIntl, useModel } from 'umi';
import Form from './components/Form';

const HinhThucThanhToanPage = () => {
	const intl = useIntl();
	const { page, limit, deleteModel, handleEdit, putModel } = useModel('danhmuc.hinhthucthanhtoan');

	const onChangeActive = (rec: HinhThucThanhToan.IRecord, isMacDinh: boolean) => {
		if (rec._id) putModel(rec._id, { ...rec, isMacDinh });
	};

	const columns: IColumn<HinhThucThanhToan.IRecord>[] = [
		{
			title: intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.tennganhang' }),
			dataIndex: 'maNganHang',
			width: 170,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.tentaikhoan' }),
			dataIndex: 'tenNganHang',
			width: 170,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.loaithanhtoan' }),
			dataIndex: 'loaiKenhThanhToan',
			align: 'center',
			width: 100,
		},
		{
			title: intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.macdinh' }),
			dataIndex: 'isMacDinh',
			align: 'center',
			width: 80,
			render: (val, rec) => <Switch checked={!!val} size='small' onChange={(active) => onChangeActive(rec, active)} />,
		},
		{
			title: intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.huongdantt' }),
			dataIndex: 'huongDanThanhToan',
			align: 'center',
			width: 120,
			render: (val, rec) =>
				val && (
					<a href={val} target='_blank' rel='noreferrer'>
						{intl.formatMessage({ id: 'global.button.xemchitiet' })}
					</a>
				),
		},
		{
			title: intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.thaotac' }),
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend
						tooltip={intl.formatMessage({ id: 'global.button.chinhsua' })}
						onClick={() => handleEdit(rec)}
						type='link'
						icon={<EditOutlined />}
					/>
					<Popconfirm
						disabled={rec.isMacDinh}
						onConfirm={() => deleteModel(rec._id)}
						title={intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.delete_confirm' })}
						placement='topRight'
					>
						<ButtonExtend
							disabled={rec.isMacDinh}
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
				columns={columns}
				dependencies={[page, limit]}
				modelName='danhmuc.hinhthucthanhtoan'
				title={intl.formatMessage({ id: 'danhmuc.hinhthucthanhtoan.title' })}
				Form={Form}
				widthDrawer={800}
			/>
		</>
	);
};

export default HinhThucThanhToanPage;
