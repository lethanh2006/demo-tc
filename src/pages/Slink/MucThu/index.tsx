import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import SelectNamHoc from '@/pages/DaoTao/NamHoc/Select';
import type { MucThuSlink } from '@/services/Slink/MucThu/typing';
import { ELoaiMucPhiSlink, loaiDinhKyMucPhi, type ELoaiDinhKyMucPhi } from '@/services/Slink/constant';
import { inputFormat } from '@/utils/utils';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Popconfirm, Space } from 'antd';
import { useIntl, useModel } from 'umi';
import Form from './components/Form';

const MucThuHocPhiPage = () => {
	const intl = useIntl();
	const { page, limit, handleEdit, deleteModel, getModel } = useModel('slink.mucthu');
	const { record: recNamHoc, danhSach: danhSachNamHoc, setRecord: setNamHoc } = useModel('daotao.namhoc');

	const getData = () => recNamHoc?.ma && getModel({ maNamHoc: recNamHoc?.ma, loai: ELoaiMucPhiSlink.KTX });

	const columns: IColumn<MucThuSlink.IRecord>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.noidung' }),
			dataIndex: 'ten',
			width: 200,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.mucthu' }),
			dataIndex: 'tenMucThu',
			width: 150,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.dongia' }),
			dataIndex: 'unitAmount',
			align: 'right',
			width: 120,
			sortable: true,
			render: (val, rec) => val && `${inputFormat(val)} ${rec.currency}`,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.dinhky' }),
			dataIndex: ['cauHinh', 'loaiDinhKy'],
			width: 120,
			render: (val: ELoaiDinhKyMucPhi) => val && loaiDinhKyMucPhi[val],
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.mucthu.thaotac' }),
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (rec) => (
				<>
					<ButtonExtend
						tooltip={intl.formatMessage({ id: 'global.button.chinhsua' })}
						onClick={() => handleEdit(rec)}
						type='link'
						icon={<EditOutlined />}
					/>
					<Popconfirm
						onConfirm={() => deleteModel(rec._id, getData)}
						title={intl.formatMessage({ id: 'thongtinthu.mucthu.kytucxa.confirm' })}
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
				columns={columns}
				params={{ maNamHoc: recNamHoc?.ma, loai: ELoaiMucPhiSlink.KTX }}
				dependencies={[page, limit, recNamHoc?.ma]}
				modelName='slink.mucthu'
				title={intl.formatMessage({ id: 'thongtinthu.mucthu.kytucxa.chinhsach' })}
				Form={Form}
				widthDrawer={800}
				deleteMany
				rowSelection
				formProps={{ getData }}
				buttons={{ import: true, export: true }}
			>
				<Space style={{ marginBottom: 12 }}>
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

export default MucThuHocPhiPage;
