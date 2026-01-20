import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import SelectKhoanThu from '@/pages/TaiChinh/Thu/KhoanThu/components/Select';
import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDai/typing';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Popconfirm, Switch } from 'antd';
import { useIntl, useModel } from 'umi';
import Form from './components/Form';

const UuDaiThanhToanPage = () => {
	const intl = useIntl();
	const { getModel, page, limit, deleteModel, handleEdit, putModel } = useModel('danhmuc.uudai');
	const { record: recNamHoc } = useModel('daotao.namhoc');

	const getData = () => {
		if (recNamHoc?.ma) getModel({ maNamHoc: recNamHoc?.ma });
	};

	const onChangeActive = (rec: UuDaiThanhToan.IRecord, active: boolean) => {
		if (rec._id) putModel(rec._id, { active });
	};

	const columns: IColumn<UuDaiThanhToan.IRecord>[] = [
		{
			title: intl.formatMessage({ id: 'danhmuc.uudai.ma' }),
			dataIndex: 'ma',
			width: 120,
			filterType: 'string',
			sortable: true,
		},
		{
			title: intl.formatMessage({ id: 'danhmuc.uudai.ten' }),
			dataIndex: 'ten',
			width: 170,
			filterType: 'string',
			sortable: true,
		},
		{
			title: intl.formatMessage({ id: 'danhmuc.uudai.loai_khoan_thu_ap_dung' }),
			dataIndex: 'maKhoanThuApDung',
			width: 150,
			filterType: 'customselect',
			filterCustomSelect: <SelectKhoanThu multiple selectMa />,
			render: (val, rec) => rec.khoanThuApDung?.name ?? val,
		},
		{
			title: intl.formatMessage({ id: 'danhmuc.uudai.gia_tri_uu_dai' }),
			dataIndex: 'phanTramUuDai',
			align: 'center',
			width: 80,
			filterType: 'number',
			sortable: true,
			render: (val) => val && `${val}%`,
		},
		// {
		// 	title: 'Mức phí áp dụng',
		// 	dataIndex: 'mucPhiApDung',
		// 	width: 120,
		// 	align: 'right',
		// 	filterType: 'number',
		// 	sortable: true,
		// 	render: (val, rec) => val && `${inputFormat(val)} VND`,
		// },
		{
			title: intl.formatMessage({ id: 'danhmuc.uudai.mo_ta' }),
			dataIndex: 'moTa',
			width: 220,
			render: (val) => val && <ExpandText>{val}</ExpandText>,
		},
		{
			title: intl.formatMessage({ id: 'danhmuc.uudai.trang_thai' }),
			dataIndex: 'active',
			align: 'center',
			width: 80,
			render: (val, rec) => <Switch checked={!!val} size='small' onChange={(active) => onChangeActive(rec, active)} />,
		},
		{
			title: intl.formatMessage({ id: 'danhmuc.uudai.user.thaotac' }),
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend
						disabled={rec.active}
						tooltip={intl.formatMessage({ id: 'global.button.chinhsua' })}
						onClick={() => handleEdit(rec)}
						type='link'
						icon={<EditOutlined />}
					/>
					<Popconfirm
						disabled={rec.active}
						onConfirm={() => deleteModel(rec._id)}
						title={intl.formatMessage({ id: 'danhmuc.uudai.confirm_delete' })}
						placement='topRight'
					>
						<ButtonExtend
							disabled={rec.active}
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
		<TableBase
			getData={getData}
			columns={columns}
			dependencies={[page, limit, recNamHoc?._id]}
			modelName='danhmuc.uudai'
			title={intl.formatMessage({ id: 'danhmuc.uudai.title' })}
			Form={Form}
			formProps={{ getData }}
			rowSelection
			deleteMany
			widthDrawer={800}
			buttons={{ import: true, export: true }}
			hideCard
		/>
	);
};

export default UuDaiThanhToanPage;
