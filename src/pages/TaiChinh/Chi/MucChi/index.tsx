import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import SelectNamHoc from '@/pages/DaoTao/NamHoc/Select';
import type { MucChi } from '@/services/TaiChinh/Chi/MucChi/typings';
import { inputFormat } from '@/utils/utils';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Popconfirm, Switch, Tooltip } from 'antd';
import { useIntl, useModel } from 'umi';
import SelectKhoanChi from '../KhoanChi/components/SelectKhoanChi';
import FormItem from './components/Form';

const MucChiPage = (props: { maKhoanChi?: string }) => {
	const intl = useIntl();
	const { handleEdit, getModel, page, limit, deleteModel, kichHoatMucChiModel, tatKichHoatMucChiModel } =
		useModel('chi.mucchi');
	const { maKhoanChi } = props;
	const { record: recordKhoanChi } = useModel('chi.khoanchi');
	const { record: recNamHoc, danhSach: danhSachNamHoc, setRecord: setNamHoc } = useModel('daotao.namhoc');

	const getData = () => getModel({ namHoc: recNamHoc?.ma, maKhoanChi });

	const handleKichHoat = (record: MucChi.Record) => kichHoatMucChiModel(record?._id, getData);

	const handleTatKichHoat = (record: MucChi.Record) => tatKichHoatMucChiModel(record?._id, getData);

	const columns: IColumn<MucChi.Record>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinchi.mucchi.ma' }),
			dataIndex: 'ma',
			align: 'center',
			width: 80,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.mucchi.ten' }),
			dataIndex: 'ten',
			width: 150,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.mucchi.mucchi' }),
			dataIndex: 'donGia',
			width: 80,
			render: (val, rec) => inputFormat(val) + ' ' + rec.donViTienTe,
		},

		{
			title: intl.formatMessage({ id: 'thongtinchi.mucchi.khoanchi' }),
			dataIndex: 'maKhoanChi',
			width: 150,
			render: (val, rec) => rec.khoanChi?.ten,
			filterType: 'customselect',
			filterCustomSelect: <SelectKhoanChi hasCreate={false} multiple selectMa />,
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.mucchi.trangthai' }),
			dataIndex: 'kichHoat',
			align: 'center',
			width: 60,
			render: (val, record) => (
				<Switch
					checked={record?.kichHoat}
					size='small'
					onChange={
						!record?.kichHoat
							? () => {
									handleKichHoat(record);
							  }
							: () => {
									handleTatKichHoat(record);
							  }
					}
				/>
			),
		},
		{
			title: intl.formatMessage({ id: 'thongtinchi.mucchi.thaotac' }),
			align: 'center',
			width: 80,
			fixed: 'right',
			render: (val, record) => (
				<>
					<Tooltip title={intl.formatMessage({ id: 'global.button.chinhsua' })}>
						<Button
							icon={<EditOutlined />}
							onClick={() => handleEdit(record)}
							type='link'
							disabled={record?.kichHoat}
						/>
					</Tooltip>
					<Tooltip title={intl.formatMessage({ id: 'global.button.xoa' })}>
						<Popconfirm
							disabled={record?.kichHoat}
							onConfirm={() => deleteModel(record._id, getData)}
							title={intl.formatMessage({ id: 'thongtinchi.mucchi.xoaconfirm' })}
							placement='topLeft'
						>
							<Button icon={<DeleteOutlined />} danger type='link' disabled={record?.kichHoat} />
						</Popconfirm>
					</Tooltip>
				</>
			),
		},
	];

	return (
		<TableBase
			columns={columns}
			getData={getData}
			dependencies={[page, limit, recNamHoc?._id, maKhoanChi]}
			modelName='chi.mucchi'
			title={
				maKhoanChi && recordKhoanChi
					? intl.formatMessage(
							{ id: 'thongtinchi.mucchi.titleparam' },
							{
								name: intl.formatMessage(
									{ id: 'thongtinchi.mucchi.titlechokhoanchi' },
									{ name: recordKhoanChi.ten },
								),
							},
					  )
					: intl.formatMessage({ id: 'thongtinchi.mucchi.title' })
			}
			Form={FormItem}
			widthDrawer={800}
			formProps={{ maKhoanChi, getData }}
		>
			<div style={{ marginBottom: 12 }}>
				<SelectNamHoc
					value={recNamHoc?._id}
					onChange={(val) => setNamHoc(danhSachNamHoc.find((item) => item._id === val))}
					isSetRecord={!recNamHoc?._id}
					style={{ width: 200 }}
				/>
			</div>
		</TableBase>
	);
};

export default MucChiPage;
