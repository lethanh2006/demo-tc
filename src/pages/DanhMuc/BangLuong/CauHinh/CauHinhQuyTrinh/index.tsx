import { useModel } from 'umi';

import ButtonExtend from '@/components/Table/ButtonExtend';
import TableStaticData from '@/components/Table/TableStaticData';
import { IColumn } from '@/components/Table/typing';
import FormThemMoi from '@/pages/DanhMuc/BangLuong/CauHinh/CauHinhQuyTrinh/components/FormThemMoi';
import { SettingKey } from '@/services/Setting/constants';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Popconfirm } from 'antd';
import { useEffect } from 'react';
import { useIntl } from 'umi';

const CauHinhQuyTrinh = () => {
    const intl = useIntl();
	const { fetchSettingMapModel, settingMap, updateSettingModel } = useModel('danhmuc.loaibangluong');
	const {
		dataCauHinhQuyTrinhThanhToan,
		setVisibleCauHinhQuyTrinhThanhToan,
		visibleCauHinhQuyTrinhThanhToan,
		setDataCauHinhQuyTrinhThanhToan,
		setRecordCauHinhQuyTrinhThanhToan,
		setEditCauHinhQuyTrinhThanhToan,
	} = useModel('setting');

	const getData = () => {
		fetchSettingMapModel(SettingKey.QUY_TRINH_DUYET_LUONG).then(() => {
			const dataQuyTrinh = settingMap?.QUY_TRINH_DUYET_LUONG?.value ?? [];
			setDataCauHinhQuyTrinhThanhToan(dataQuyTrinh?.map((val: any) => ({ ...val })));
		});
	};

	const columns: IColumn<Setting.IRecordDataCauHinh>[] = [
		{
			title: intl.formatMessage({ id: 'bangluong.cauhinh.buoc' }),
			dataIndex: 'buoc',
			width: 120,
			align: 'center',
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'bangluong.cauhinh.donvi' }),
			dataIndex: 'tenDonVi',
			width: 120,
			align: 'center',
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'bangluong.field.thaotac' }),
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend
						// disabled={rec.active}
						tooltip={intl.formatMessage({ id: 'global.button.chinhsua' })}
						onClick={() => {
							setEditCauHinhQuyTrinhThanhToan(true);
							setRecordCauHinhQuyTrinhThanhToan(rec);
							setVisibleCauHinhQuyTrinhThanhToan(true);
						}}
						type='link'
						icon={<EditOutlined />}
					/>
					<Popconfirm
						title={intl.formatMessage({ id: 'bangluong.confirm.delete_generic' })}
						onConfirm={() => {
							const data = [...dataCauHinhQuyTrinhThanhToan]?.filter((item) => item?.id !== rec?.id);
							setDataCauHinhQuyTrinhThanhToan(data);
							updateSettingModel({ key: SettingKey.QUY_TRINH_DUYET_LUONG, value: data });
						}}
					>
						<ButtonExtend
							// disabled={rec.active}
							tooltip={intl.formatMessage({ id: 'global.button.xoa' })}
							type='link'
							danger
							icon={<DeleteOutlined />}
						/>
					</Popconfirm>
				</>
			),
		},
	];
	const onSortEndCauHinh = (recordTemp: any, newIndex: number): void => {
		if (!dataCauHinhQuyTrinhThanhToan) return;
		const danhSachBuocXuLy = dataCauHinhQuyTrinhThanhToan?.filter((item) => item.id !== recordTemp.id) ?? [];
		danhSachBuocXuLy?.splice(newIndex, 0, { ...recordTemp });

		danhSachBuocXuLy.forEach((item, index) => {
			item.buoc = index + 1;
		});
		updateSettingModel({ key: SettingKey.QUY_TRINH_DUYET_LUONG, value: danhSachBuocXuLy });
		setDataCauHinhQuyTrinhThanhToan([...danhSachBuocXuLy]);
	};

	useEffect(() => {
		getData();
	}, []);

	return (
		<>
			<TableStaticData
				hasCreate={true}
				showEdit={visibleCauHinhQuyTrinhThanhToan}
				setShowEdit={setVisibleCauHinhQuyTrinhThanhToan}
				data={dataCauHinhQuyTrinhThanhToan}
				columns={columns}
				rowSortable
				onSortEnd={onSortEndCauHinh}
				Form={FormThemMoi}
			/>
		</>
	);
};
export default CauHinhQuyTrinh;
