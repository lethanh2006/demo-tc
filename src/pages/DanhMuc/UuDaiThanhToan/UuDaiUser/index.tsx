import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import type { IColumn } from '@/components/Table/typing';
import type { UuDaiThanhToan } from '@/services/DanhMuc/UuDai/typing';
import dayjs from '@/utils/dayjs';
import { inputFormat } from '@/utils/utils';
import { DeleteOutlined } from '@ant-design/icons';
import { Popconfirm, Space } from 'antd';
import { useIntl, useModel } from 'umi';
import SelectUuDai from '../components/Select';

const UuDaiUserPage = (props: { idDotThu?: string }) => {
	const intl = useIntl();
	const { page, limit, deleteModel, getModel } = useModel('danhmuc.uudaiuser');
	const { record: recUuDai, danhSach: danhSachUuDai, setRecord: setUuDai } = useModel('danhmuc.uudai');
	const { record: recNamHoc } = useModel('daotao.namhoc');
	const { idDotThu } = props; // Xem từ thống kê đợt thu
	const cond = idDotThu ? { idDotThu } : { maUuDai: recUuDai?.ma };

	const getData = () => getModel(cond);

	const columns: IColumn<UuDaiThanhToan.IUuDaiUser>[] = [
		{
			title: intl.formatMessage({ id: 'danhmuc.uudai.user.ma_sv' }),
			dataIndex: 'userCode',
			width: 120,
			align: 'center',
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'danhmuc.uudai.user.ho_ten' }),
			dataIndex: 'userFullname',
			width: 160,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'danhmuc.uudai.user.uu_dai' }),
			dataIndex: 'maUuDai',
			width: 200,
			filterType: 'customselect',
			filterCustomSelect: <SelectUuDai multiple selectMa />,
			render: (val, rec) => `${val} - ${rec.uuDai?.ten ?? ''}`,
			hide: !!recUuDai?.ma && !idDotThu,
		},
		{
			title: intl.formatMessage({ id: 'danhmuc.uudai.loai_khoan_thu_ap_dung' }),
			dataIndex: ['uuDai', 'maKhoanThuApDung'],
			width: 120,
			render: (val, rec) => rec.uuDai?.khoanThuApDung?.name ?? val,
		},
		{
			title: intl.formatMessage({ id: 'danhmuc.uudai.gia_tri_uu_dai' }),
			dataIndex: ['uuDai', 'phanTramUuDai'],
			align: 'center',
			width: 80,
			render: (val) => val && `${val}%`,
		},
		{
			title: intl.formatMessage({ id: 'danhmuc.uudai.user.ngay_nhan' }),
			dataIndex: 'createdAt',
			align: 'center',
			width: 100,
			filterType: 'date',
			sortable: true,
			render: (val) => val && dayjs(val).format('DD/MM/YYYY'),
		},
		{
			title: intl.formatMessage({ id: 'danhmuc.uudai.user.so_lan_ap_dung' }),
			dataIndex: 'soLanApDungToiDa',
			align: 'center',
			width: 80,
		},
		{
			title: intl.formatMessage({ id: 'danhmuc.uudai.user.tong_tien_toi_da' }),
			dataIndex: 'tongTienUuDai',
			align: 'right',
			width: 140,
			render: (val) => val && `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: intl.formatMessage({ id: 'danhmuc.uudai.user.su_dung' }),
			dataIndex: 'thoiGianSuDung',
			align: 'center',
			width: 120,
			filterType: 'datetime',
			sortable: true,
			render: (val, rec) =>
				val
					? dayjs(val).format('HH:mm DD/MM/YYYY')
					: rec.daSuDung
						? intl.formatMessage({ id: 'danhmuc.uudai.user.da_su_dung' })
						: <i>{intl.formatMessage({ id: 'danhmuc.uudai.user.chua_su_dung' })}</i>,
		},
		{
			title: intl.formatMessage({ id: 'danhmuc.uudai.user.thaotac' }),
			align: 'center',
			width: 60,
			fixed: 'right',
			render: (val, rec) => (
				<>
					{/* <ButtonExtend tooltip='Chỉnh sửa' onClick={() => handleEdit(rec)} type='link' icon={<EditOutlined />} /> */}
					<Popconfirm
						onConfirm={() => deleteModel(rec._id, getData)}
						title={intl.formatMessage({ id: 'danhmuc.uudai.user.confirm_delete' })}
						placement='topRight'
						disabled={rec.daSuDung || !!rec.thoiGianSuDung}
					>
						<ButtonExtend
							tooltip={intl.formatMessage({ id: 'global.button.xoa' })}
							danger
							type='link'
							icon={<DeleteOutlined />}
							disabled={rec.daSuDung || !!rec.thoiGianSuDung}
						/>
					</Popconfirm>
				</>
			),
			hide: !!idDotThu,
		},
	];

	return (
		<TableBase
			buttons={{ import: !idDotThu, create: false, export: true }}
			columns={columns}
			dependencies={[page, limit, recUuDai?.ma, idDotThu]}
			params={cond}
			getData={getData}
			modelName='danhmuc.uudaiuser'
			title={intl.formatMessage({ id: 'danhmuc.uudai.sinh_vien_huong_uu_dai' })}
			hideCard
			rowSelection={!idDotThu}
			deleteMany={!idDotThu}
		>
			{!idDotThu ? (
				<Space style={{ marginBottom: 12 }}>
					<SelectUuDai
						value={recUuDai?._id}
						onChange={(val) => setUuDai(danhSachUuDai.find((item) => item._id === val))}
						style={{ width: 300 }}
						isSetRecord
						allowClear
						condition={{ maNamHoc: recNamHoc?.ma }}
					/>
				</Space>
			) : null}
		</TableBase>
	);
};

export default UuDaiUserPage;
