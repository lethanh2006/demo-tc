import ExpandText from '@/components/ExpandText';
import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { EOperatorType } from '@/components/Table/constant';
import { type IColumn } from '@/components/Table/typing';
import { colorTrangThaiKeHoachHoatDong, ETrangThaiKeHoachHoatDong } from '@/services/KeHoachNam/constants';
import type { KeHoachNam } from '@/services/KeHoachNam/typing';
import { CheckOutlined, EditOutlined, MenuOutlined, RollbackOutlined } from '@ant-design/icons';
import { Popover, Space, Tag } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import SelectDotKeHoachNam from '../DotKeHoachNam/Select';
import CardFormKeHoachHoatDong from './components/CardForm';
import ConfirmDuyetKeHoachHoatDong from './components/ModalDuyet';

const KeHoachHoatDongPage = () => {
	const { record: recDotKeHoachNam, setRecord: setRecDotKeKhoachNam, danhSach } = useModel('kehoachnam.dotkehoachnam');
	const { getModel, page, limit, handleView, handleEdit, setRecord } = useModel('kehoachnam.kehoachhoatdong');
	const [visibleDuyet, setVisibleDuyet] = useState<boolean>(false);
	const [trangThaiDuyet, setTrangThaiDuyet] = useState<ETrangThaiKeHoachHoatDong>();

	const getData = () =>
		getModel(
			undefined,
			[
				{
					active: true,
					field: 'trangThai',
					values: [ETrangThaiKeHoachHoatDong.DU_THAO],
					operator: EOperatorType.NOT_EQUAL,
				},
			],
			undefined,
			undefined,
			undefined,
			`dot/${recDotKeHoachNam?._id}/phong-tai-chinh`,
		);

	const onCell = (record: KeHoachNam.IKeHoachHoatDong) => ({
		onClick: () => handleView(record),
		style: { cursor: 'pointer' },
	});

	const columns: IColumn<KeHoachNam.IKeHoachHoatDong>[] = [
		{
			title: 'Mã hoạt động',
			dataIndex: 'keHoachNamId',
			width: 120,
			render: (val, rec) =>
				rec?.keHoachNam?.keHoachNamPhongBan ? (
					<>
						NB
						{[
							recDotKeHoachNam?.nam,
							rec?.keHoachNam?.maLinhVucChung,
							rec?.keHoachNam?.donViDauMoi?.maDonVi,
							`${rec?.keHoachNam?.thuTuHoatDong}`.padStart(3, '0'),
						].join('')}
					</>
				) : (
					rec?.keHoachNam?.maHoatDong
				),
			onCell,
		},
		{
			title: 'Tên kế hoạch chuyên môn',
			dataIndex: 'keHoachNamId',
			width: 150,
			render: (val, rec) => rec.keHoachNam?.noiDung,
			onCell,
		},
		{
			title: 'Tên kế hoạch hoạt động',
			dataIndex: 'ten',
			width: 150,
			render: (val, rec) => <ExpandText>{val}</ExpandText>,
			filterType: 'string',
			onCell,
		},
		// {
		// 	title: 'Nội dung',
		// 	dataIndex: 'mucTieuYeuCau',
		// 	width: 180,
		// 	render: (val, rec) => <ExpandText>{val}</ExpandText>,
		// 	filterType: 'string',
		// 	onCell,
		// },

		{
			title: 'Đơn vị đầu mối',
			dataIndex: 'keHoachNamId',
			width: 150,
			render: (val, rec) => rec?.keHoachNam?.donViDauMoi?.tenDonVi,
			// filterType: 'customselect',
			// filterCustomSelect: <SelectDonVi multiple />,
			onCell,
		},
		{
			title: 'Đơn vị phối hợp',
			dataIndex: 'keHoachNamId',
			width: 150,
			render: (val, rec) => (
				<ExpandText>
					{[rec.keHoachNam?.donViPhoiHop?.map((e: any) => e?.tenDonVi)?.join(', '), rec?.keHoachNam?.donViPhoiHopKhac]
						?.filter((e) => typeof e === 'string' && !!e?.trim())
						?.join(', ')}
				</ExpandText>
			),
			onCell,
		},
		{
			title: 'Thời gian',
			dataIndex: 'keHoachNamId',
			align: 'center',
			width: 120,
			render: (val, rec) =>
				rec.keHoachNam?.tuThang && rec.keHoachNam?.denThang ? (
					<>
						Tháng {rec.keHoachNam?.tuThang}-{rec.keHoachNam?.denThang}
					</>
				) : null,
			onCell,
		},
		{
			title: 'Trạng thái',
			dataIndex: 'trangThai',
			align: 'center',
			width: 150,
			render: (val, rec) => <Tag color={colorTrangThaiKeHoachHoatDong[val as ETrangThaiKeHoachHoatDong]}>{val}</Tag>,
			filterType: 'select',
			filterData: Object.values([
				ETrangThaiKeHoachHoatDong.CHO_DUYET,
				ETrangThaiKeHoachHoatDong.PHONG_TAI_CHINH_DUYET,
				ETrangThaiKeHoachHoatDong.DA_DUYET,
			]).map((item) => ({
				label: item,
				value: item,
			})),
			onCell,
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 60,
			fixed: 'right',
			render: (record) => (
				<Popover
					placement='left'
					content={
						<>
							<ButtonExtend
								tooltip='Duyệt'
								onClick={() => {
									setRecord(record);
									setVisibleDuyet(true);
									setTrangThaiDuyet(ETrangThaiKeHoachHoatDong.PHONG_TAI_CHINH_DUYET);
								}}
								disabled={
									record?.trangThai === ETrangThaiKeHoachHoatDong?.PHONG_TAI_CHINH_DUYET ||
									record?.trangThai === ETrangThaiKeHoachHoatDong?.DA_DUYET
								}
								type='link'
								icon={<CheckOutlined />}
								className='text-success'
							/>
							<ButtonExtend
								onClick={() => {
									setRecord(record);
									setVisibleDuyet(true);
									setTrangThaiDuyet(ETrangThaiKeHoachHoatDong.DU_THAO);
								}}
								tooltip='Yêu cầu chỉnh sửa'
								disabled={
									record?.trangThai === ETrangThaiKeHoachHoatDong?.PHONG_TAI_CHINH_DUYET ||
									record?.trangThai === ETrangThaiKeHoachHoatDong?.DA_DUYET
								}
								type='link'
								danger
								icon={<RollbackOutlined />}
							/>
							<ButtonExtend
								disabled={
									record?.trangThai === ETrangThaiKeHoachHoatDong?.PHONG_TAI_CHINH_DUYET ||
									record?.trangThai === ETrangThaiKeHoachHoatDong?.DA_DUYET
								}
								onClick={() => handleEdit(record)}
								type='link'
								icon={<EditOutlined />}
							/>
						</>
					}
				>
					<ButtonExtend type='link' icon={<MenuOutlined />} />
				</Popover>
			),
		},
	];

	return (
		<>
			<TableBase
				getData={getData}
				columns={columns}
				params={{ idDotXayDungKeHoachNam: recDotKeHoachNam?._id }}
				dependencies={[page, limit, recDotKeHoachNam?._id]}
				Form={CardFormKeHoachHoatDong}
				formProps={{ getData }}
				widthDrawer={1000}
				buttons={{ create: false }}
				modelName='kehoachnam.kehoachhoatdong'
				title='Kế hoạch hoạt động'
			>
				<Space wrap style={{ marginBottom: 12 }}>
					<SelectDotKeHoachNam
						isSetRecord
						style={{ width: 250 }}
						value={recDotKeHoachNam?._id}
						onChange={(val) => setRecDotKeKhoachNam(danhSach.find((item) => item._id === val))}
					/>
				</Space>
			</TableBase>
			<ConfirmDuyetKeHoachHoatDong
				visibleForm={visibleDuyet}
				setVisibleForm={setVisibleDuyet}
				trangThai={trangThaiDuyet}
				onOk={() => getData()}
			/>
		</>
	);
};

export default KeHoachHoatDongPage;
