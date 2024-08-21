import { useEffect, useState } from 'react';
import { ThongTinNhanSu } from '@/services/ToChucNhanSu/NhanSu/typings';
import {getAllNhanSu, getAllNhanSuDuocTinhLuong} from '@/services/ToChucNhanSu/NhanSu';
import { Button, Card, Space, Tag, Tooltip } from 'antd';
import TableStaticData from '@/components/Table/TableStaticData';
import { IColumn } from '@/components/Table/typing';
import SelectDonVi from '@/pages/ToChucNhanSu/DonVi/Select';
import { EyeOutlined, FilterOutlined } from '@ant-design/icons';
import { isEmpty } from 'lodash';
import ExpandText from '@/components/ExpandText';
import {
	ELoaiCanBoGiangVien,
	ETrangThaiNhanSu,
	MapColorETrangThaiNhanSu,
} from '@/services/ToChucNhanSu/NhanSu/constants';
import { history } from '@@/core/history';

export interface FormViTriNhanSuValues {
	donViId?: string;
	donViViTriId?: string;
	thongTinNhanSuId: string;
	conHieuLuc?: boolean;
	laDonViChinh?: boolean;
	isPhuTrach?: boolean;
}

export type TableNhanSuRecord = Pick<ThongTinNhanSu.IRecord, '_id' | 'maCanBo' | 'trangThai'> &
	FormViTriNhanSuValues & {
		hoTen: string;
		donVi: string | undefined;
		maDonVi: string | undefined;
		emailCanBo: string | undefined;
		viTriChucDanh?: string;
		cccd?: string;
		loai?: ELoaiCanBoGiangVien;
		ssoId: string;
	};

const TongHopChiTiet = () => {
	const [dataNhaSu, setDataNhanSu] = useState<TableNhanSuRecord[]>([]);

  const [loading,setLoading]=useState<boolean>(false)

	const getThongTinNhanSuModel = async () => {
		try {
      setLoading(true)
			const res = await getAllNhanSuDuocTinhLuong();
			if (res) {
				setDataNhanSu(res?.data?.data);
				const records = res.data.data?.map((item: ThongTinNhanSu.IRecord) => {
					const record: TableNhanSuRecord = {
						_id: item._id,
						hoTen: item.hoDem + ' ' + item.ten,
						donVi: item.donViChinh?.ten,
						maDonVi: item.donViChinh?.maDonVi,
						viTriChucDanh: item.donViViTri?.tenChucVu,
						donViId: item.donViChinh?._id,
						donViViTriId: item.donViViTri?._id,
						thongTinNhanSuId: item._id,
						maCanBo: item.maCanBo,
						trangThai: item.trangThai,
						cccd: item.cccdCMND,
						loai: item.loaiCanBoGiangVien,
						ssoId: item.ssoId,
						emailCanBo: item?.emailCanBo,
					};
					return record;
				});
				setDataNhanSu(records);
			}
		} catch (e) {
			console.log(e);
		}
    finally {
      setLoading(false)
    }
	};

	const onCell = (rec: TableNhanSuRecord) => ({
		onClick: () => {
			history.push(`${history?.location?.pathname}/${rec?.ssoId}`);
		},
		style: { cursor: 'pointer' },
	});

	const columns: IColumn<TableNhanSuRecord>[] = [
		{
			title: 'Mã cán bộ',
			width: 120,
			dataIndex: 'maCanBo',
			filterType: 'string',
			onCell,
			align: 'center',
		},
		{
			title: 'Họ tên',
			width: 150,
			dataIndex: 'hoTen',
			filterType: 'string',
			onCell,
		},
		{
			title: 'Email Office 365',
			width: 150,
			dataIndex: 'emailCanBo',
			filterType: 'string',
			onCell,
		},
		{
			title: 'CCCD/CMND',
			dataIndex: 'cccd',
			width: 150,
			filterType: 'string',
			onCell,
		},
		{
			title: 'Đơn vị',
			width: 170,
			dataIndex: 'donViId',
			filterType: 'select',
			filterDropdown({ confirm, setSelectedKeys, selectedKeys }) {
				return (
					<div className='column-search-box' onKeyDown={(e) => e.stopPropagation()}>
						<Space>
							<div style={{ width: 300 }}>
								<SelectDonVi allowClear multiple value={selectedKeys as any} onChange={setSelectedKeys as any} />
							</div>
							<Button
								type='primary'
								icon={<FilterOutlined />}
								onClick={() => {
									confirm();
								}}
							/>
						</Space>

						<div>
							{!isEmpty(selectedKeys) && (
								<Button
									style={{ padding: 0 }}
									type='link'
									onClick={() => {
										setSelectedKeys([]);
										confirm();
									}}
								>
									Tạo lại
								</Button>
							)}
						</div>
					</div>
				);
			},
			onCell,
			render: (_, record) => {
				return record.donVi;
			},
		},
		{
			title: 'Mã đơn vị',
			width: 150,
			dataIndex: 'maDonVi',
			filterType: 'string',
			align: 'center',
			render: (val, rec) => rec?.maDonVi,
		},
		{
			title: 'Vị trí việc làm',
			width: 200,
			dataIndex: 'viTriChucDanh',
			filterType: 'string',
			render: (val) => <ExpandText>{val}</ExpandText>,
			onCell,
		},
		{
			title: 'Loại viên chức',
			width: 170,
			dataIndex: 'loai',

			onCell,
		},
		// {
		// 	title: 'Trạng thái vị trí',
		// 	width: 150,
		// 	align: 'center',
		// 	dataIndex: 'laDonViChinh',
		// 	hide: variant !== 'Vị trí nhân sự',
		// 	onCell,
		// 	render: (val) => 'Chuyên trách',
		// },
		{
			title: 'Trạng thái',
			width: 120,
			align: 'center',
			dataIndex: 'trangThai',
			filterType: 'select',
			fixed: 'right',
			filterData: Object.values(ETrangThaiNhanSu),
			onCell,
			render: (val) => <Tag color={MapColorETrangThaiNhanSu?.[val as ETrangThaiNhanSu]}>{val}</Tag>,
		},
		{
			title: 'Thao tác',
			width: 80,
			align: 'center',
			fixed: 'right',
			render: (rec: TableNhanSuRecord) => {
				return (
					<>
						<Tooltip title='Xem chi tiết'>
							<Button
								onClick={() => {
									history.push(`${history?.location?.pathname}/${rec?.ssoId}`);
								}}
								type='link'
								icon={<EyeOutlined />}
							/>
						</Tooltip>
					</>
				);
			},
		},
	];

	useEffect(() => {
		getThongTinNhanSuModel();
	}, []);

	return (
		<Card title='Danh sách nhân sự'>
			<TableStaticData loading={loading} addStt hasTotal data={dataNhaSu} columns={columns} />
		</Card>
	);
};
export default TongHopChiTiet;
