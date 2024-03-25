import { useModel } from '@@/plugin-model/useModel';
import { Popconfirm } from 'antd';
import { SettingKey } from '@/services/Setting/constants';
import { useEffect } from 'react';
import TableStaticData from '@/components/Table/TableStaticData';
import FormThemMoi from '@/pages/DanhMuc/BangLuong/CauHinh/CauHinhQuyTrinh/components/FormThemMoi';
import { IColumn } from '@/components/Table/typing';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { nanoid } from 'nanoid';

const CauHinhQuyTrinh = () => {
	const { fetchSettingMapModel, settingMap, updateSettingModel } = useModel('danhmuc.loaibangluong');
	const {
		dataCauHinhQuyTrinhThanhToan,
		setVisibleCauHinhQuyTrinhThanhToan,
		visibleCauHinhQuyTrinhThanhToan,
		setDataCauHinhQuyTrinhThanhToan,
    setRecordCauHinhQuyTrinhThanhToan,
    setEditCauHinhQuyTrinhThanhToan
	} = useModel('setting');

	const getData = () => {
		fetchSettingMapModel(SettingKey.QUY_TRINH_DUYET_LUONG).then(() => {
			const dataQuyTrinh = settingMap?.QUY_TRINH_DUYET_LUONG?.value ?? [];
			setDataCauHinhQuyTrinhThanhToan(dataQuyTrinh?.map((val: any) => ({ ...val, id: nanoid() })));
		});
	};

	const columns: IColumn<Setting.IRecordDataCauHinh>[] = [
		{
			title: 'Bước',
			dataIndex: 'buoc',
			width: 120,
			align: 'center',
			filterType: 'string',
		},
		{
			title: 'Đơn vị',
			dataIndex: 'tenDonVi',
			width: 120,
			align: 'center',
			filterType: 'string',
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (val, rec) => (
				<>
					<ButtonExtend
						// disabled={rec.active}
						tooltip={'Chỉnh sửa'}
						onClick={() => {
              setEditCauHinhQuyTrinhThanhToan(true)
              setRecordCauHinhQuyTrinhThanhToan(rec);
							setVisibleCauHinhQuyTrinhThanhToan(true);
						}}
						type='link'
						icon={<EditOutlined />}
					/>
					<Popconfirm
						title={'Bạn có chắc muốn xoá?'}
						onConfirm={() => {
							const data = [...dataCauHinhQuyTrinhThanhToan]?.filter((item) => item?.id !== rec?.id);
							setDataCauHinhQuyTrinhThanhToan(data);
							updateSettingModel({ key: SettingKey.QUY_TRINH_DUYET_LUONG, value: data });
						}}
					>
						<ButtonExtend
							// disabled={rec.active}
							tooltip={'Xoá'}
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
