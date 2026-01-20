import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import type { IColumn } from '@/components/Table/typing';
import type { MucThuHocPhi } from '@/services/DaoTao/MucThuHocPhi/typing';
import { inputFormat } from '@/utils/utils';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Popconfirm, Space } from 'antd';
import { useIntl, useModel } from 'umi';
import SelectNamHoc from '../../NamHoc/Select';
import Form from './Form';

const HocPhiNhuCauPage = () => {
	const intl = useIntl();
	const { handleEdit, deleteModel, getModel, page, limit } = useModel('daotao.hocphinhucau');
	const { record: recNamHoc, setRecord: setNamHoc, danhSach: danhSachNamHoc } = useModel('daotao.namhoc');

	const getData = () => recNamHoc?.ma && getModel({ maNamHoc: recNamHoc.ma });

	const columns: IColumn<MucThuHocPhi.IHocPhiNhuCau>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.nganh' }),
			dataIndex: 'listMaNganh',
			width: 180,
			render: (val: string[]) => val?.join(', ') ?? <i>{intl.formatMessage({ id: 'thongtinthu.mucthu.macdinh' })}</i>,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.trinhdo' }),
			dataIndex: 'maTrinhDo',
			width: 100,
			render: (val, rec) => rec.trinhDo?.ten ?? val,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.hinhthuc' }),
			dataIndex: 'maHinhThuc',
			width: 100,
			render: (val, rec) => rec.hinhThuc?.ten ?? val,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.tinhchatctdt' }),
			dataIndex: 'maTinhChat',
			width: 100,
			render: (val, rec) => rec.tinhChat?.ten ?? val,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.csdt' }),
			dataIndex: 'maCSDT',
			width: 100,
			render: (val, rec) => rec.csdt?.ten ?? val,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.mucthuchuan' }),
			dataIndex: 'mucThuGoc',
			align: 'right',
			width: 150,
			render: (val) => val && `${inputFormat(val)} ${intl.formatMessage({ id: 'thongtinthu.hoadon.chitiet.vnd' })}`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.thaotac' }),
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
						onConfirm={() => deleteModel(rec._id, getData)}
						title={intl.formatMessage({ id: 'thongtinthu.button.xoa.confirm_nguonthu' })}
						placement='topLeft'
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
				columns={columns}
				getData={getData}
				dependencies={[page, limit, recNamHoc?.ma]}
				modelName='daotao.hocphinhucau'
				title={intl.formatMessage({ id: 'thongtinthu.mucthu.hocphinhucau' })}
				Form={Form}
				formProps={{ getData }}
				widthDrawer={1000}
			>
				<Space wrap style={{ marginBottom: 12 }}>
					<SelectNamHoc
						isSetRecord={!recNamHoc?._id}
						style={{ width: 200 }}
						value={recNamHoc?._id}
						onChange={(val) => setNamHoc(danhSachNamHoc.find((item) => item._id === val))}
					/>
				</Space>
			</TableBase>
		</>
	);
};

export default HocPhiNhuCauPage;
