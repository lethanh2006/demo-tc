import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import type { IColumn } from '@/components/Table/typing';
import type { SvMienKhoanThu } from '@/services/DaoTao/SvMienKhoanThu/typing';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Popconfirm } from 'antd';
import { useIntl, useModel } from 'umi';
import FilterHocKy from '../HocKy/Filter';
import Form from './components/Form';
import ExpandText from '@/components/ExpandText';

const SvMienKhoanThuPage = () => {
	const intl = useIntl();
	const { page, limit, deleteModel, getModel, handleEdit } = useModel('daotao.svmienkhoanthu');
	const { record: recHocKy } = useModel('daotao.hocky');

	const getData = () => recHocKy?.ma && getModel({ maHocKy: recHocKy.ma });

	const columns: IColumn<SvMienKhoanThu.IRecord>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinthu.svmienkhoanthu.ma_sv' }),
			dataIndex: ['sinhVien', 'ma'],
			align: 'center',
			width: 120,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.svmienkhoanthu.ho_ten' }),
			dataIndex: ['sinhVien', 'ten'],
			width: 170,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.svmienkhoanthu.loai_khoan_thu_duoc_hoan_nop' }),
			dataIndex: 'dsMaKhoanThu',
			width: 170,
			render: (val: string[]) => val?.join(', '),
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.svmienkhoanthu.ghi_chu' }),
			dataIndex: 'ghiChu',
			width: 170,
			filterType: 'string',
			render: (val) => val && <ExpandText>{val}</ExpandText>,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.thaotac' }),
			align: 'center',
			width: 60,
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
						onConfirm={() => deleteModel(rec._id, getData)}
						title={intl.formatMessage({ id: 'thongtinthu.svmienkhoanthu.confirm_delete' })}
						placement='topRight'
					>
						<ButtonExtend tooltip={intl.formatMessage({ id: 'global.button.xoa' })} danger type='link' icon={<DeleteOutlined />} />
					</Popconfirm>
				</>
			),
		},
	];

	return (
		<TableBase
			columns={columns}
			dependencies={[page, limit, recHocKy?.ma]}
			getData={getData}
			formProps={{ getData }}
			params={{ maHocKy: recHocKy?.ma }}
			modelName='daotao.svmienkhoanthu'
			title={intl.formatMessage({ id: 'thongtinthu.svmienkhoanthu.title' })}
			Form={Form}
			buttons={{ import: true, export: true }}
		>
			<div style={{ marginBottom: 12 }}>
				<div style={{ marginBottom: 12 }}>
					{intl.formatMessage({ id: 'thongtinthu.svmienkhoanthu.description' })}
				</div>

				<FilterHocKy isSetHocKy />
			</div>
		</TableBase>
	);
};

export default SvMienKhoanThuPage;
