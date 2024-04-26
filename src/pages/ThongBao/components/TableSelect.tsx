import TableBase from '@/components/Table';
import TableStaticData from '@/components/Table/TableStaticData';
import { type IColumn } from '@/components/Table/typing';
import { EReceiverType } from '@/services/ThongBao/constant';
import { type ThongBao } from '@/services/ThongBao/typing';
import { EVaiTroBieuMau } from '@/services/TienIch/constant';
import { Checkbox, Col, Empty, Row, Spin } from 'antd';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import GroupTagUsers from './GroupTagUsers';

const TableSelectUser = (props: {
	type: EVaiTroBieuMau;
	selectedUsers?: ThongBao.IUser[];
	setSelectedUsers?: (val: ThongBao.IUser[]) => void;
	danhSachDoiTuong?: Record<string, string[]>;
	readOnly?: boolean;
	receiverType?: EReceiverType;
}) => {
	const { selectedUsers = [], setSelectedUsers, danhSachDoiTuong, readOnly, type, receiverType } = props;
	const { page, limit } = useModel(type === EVaiTroBieuMau.SINH_VIEN ? 'thongbao.sinhvien' : 'thongbao.nhansu');
	const { getCanBoChuChotModel, getAllCanBoModel, danhSachAllNhanSu, danhSachCanBo, loading } =
		useModel('thongbao.nhansu');
	const [checked, setChecked] = useState<boolean>(false);

	const allCanBoInSelected = danhSachCanBo.length
		? danhSachCanBo.every((canBo) => selectedUsers.some((user) => user.code === canBo.code))
		: false;

	useEffect(() => {
		getCanBoChuChotModel();
		getAllCanBoModel();
	}, []);

	const handleCheckBox = (check: boolean) => {
		setChecked(check);
	};

	useEffect(() => {
		if (setSelectedUsers) {
			if (checked === true) {
				const newSelectedUsers = [...selectedUsers, ...danhSachCanBo];
				setSelectedUsers(_.uniqBy(newSelectedUsers, (item) => item.code));
			} else {
				if (allCanBoInSelected) {
					const updatedSelectedUsers = selectedUsers.filter(
						(user) => !danhSachCanBo.some((item) => item.code === user.code),
					);
					setSelectedUsers(updatedSelectedUsers);
				}
			}
		}
	}, [checked]);

	useEffect(() => {
		if (!allCanBoInSelected) {
			setChecked(false);
		} else setChecked(true);
	}, [allCanBoInSelected]);

	const onChange = (keys?: string[], rows?: ThongBao.IUser[]) => {
		const arr = [...danhSachAllNhanSu];
		const obj = arr?.filter((item) => {
			return keys?.includes(item.code);
		});

		const selected =
			rows?.map((item) => ({
				...item,
				vaiTro: type,
			})) ?? [];

		if (setSelectedUsers) setSelectedUsers(type === EVaiTroBieuMau.SINH_VIEN ? selected : obj);
	};

	const onCell = (recordVal: ThongBao.IUser) => ({
		onClick: () => {
			const arr = [...selectedUsers];
			const obj = arr?.find((item) => {
				return item?.code === recordVal?.code;
			});
			if (obj) {
				arr.forEach((item, index) => {
					if (item?.code === recordVal?.code) {
						arr.splice(index, 1);
					}
				});
			} else {
				arr.push({
					...recordVal,
					vaiTro: type,
				});
			}
			if (setSelectedUsers) setSelectedUsers(arr);
		},
		style: { cursor: 'pointer' },
	});

	const columns: IColumn<ThongBao.IUser>[] = [
		{
			title: type === EVaiTroBieuMau.SINH_VIEN ? 'Mã sinh viên' : 'Mã cán bộ',
			dataIndex: 'code',
			filterType: 'string',
			width: 80,
			onCell,
		},
		{
			title: 'Họ tên',
			dataIndex: 'fullname',
			filterType: 'string',
			width: 180,
			onCell,
		},
	];

	return (
		<Spin spinning={loading}>
			{readOnly ? (
				<TableStaticData hasTotal size='small' addStt columns={columns} data={selectedUsers} />
			) : (
				<Row gutter={[12, 12]}>
					<Col span={24} md={12}>
						<TableBase
							columns={columns}
							dependencies={[page, limit, JSON.stringify(danhSachDoiTuong), type]}
							params={danhSachDoiTuong}
							modelName={type === EVaiTroBieuMau.SINH_VIEN ? 'thongbao.sinhvien' : 'thongbao.nhansu'}
							hideCard
							buttons={{ create: false, reload: false }}
							otherProps={{
								size: 'small',
								rowKey: 'code',
								rowSelection: {
									selectedRowKeys: selectedUsers?.map((item) => item.code),
									onChange,
									preserveSelectedRowKeys: true,
								},
							}}
							otherButtons={
								type === EVaiTroBieuMau.NHAN_VIEN && receiverType === EReceiverType.All
									? [
											<Checkbox key='check' checked={checked} onChange={(e) => handleCheckBox(e.target.checked)}>
												Cán bộ chủ chốt
											</Checkbox>,
									  ]
									: undefined
							}
						/>
					</Col>
					<Col span={24} md={12}>
						<div style={{ marginBottom: 12 }}>
							{!readOnly && selectedUsers?.length ? (
								<GroupTagUsers users={selectedUsers} setUsers={setSelectedUsers} type={type} />
							) : (
								<Empty style={{ marginTop: 32, marginBottom: 32 }} description='Không có dữ liệu' />
							)}
						</div>
					</Col>
				</Row>
			)}
		</Spin>
	);
};

export default TableSelectUser;
