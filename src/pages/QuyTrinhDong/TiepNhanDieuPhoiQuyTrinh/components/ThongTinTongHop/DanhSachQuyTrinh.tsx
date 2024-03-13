import QuanLyHoiDong from '@/pages/QuyTrinhDong/QuanLyQuyTrinh/HoiDong';
import DotKhaiBao from '@/pages/QuyTrinhDong/QuanLyQuyTrinh/components/DotKhaiBao';
import { MapCurrentRoles } from '@/services/QuyTrinhDong/TiepNhanDeuPhoi/constants';
import type { QuyTrinh } from '@/services/QuyTrinhDong/typings';
import { currentRole } from '@/utils/ip';
import { useModel } from '@@/plugin-model/useModel';
import { ClockCircleOutlined, DownOutlined, FileAddOutlined, TeamOutlined } from '@ant-design/icons';
import type { TreeProps } from 'antd';
import { Button, Input, Modal, Popover, Tooltip, Tree } from 'antd';
import { type DataNode } from 'antd/lib/tree';
import { useEffect, useMemo, useState } from 'react';
import Highlighter from 'react-highlight-words';
const DanhSachQuyTrinh = (props: { type: string }) => {
	const { dataQuyTrinh, getDataByChuyenVien, setRecord } = useModel('quytrinh.quanlyquytrinh');
	const { setQuyTrinhSelect, setMaBuoc } = useModel('quytrinh.khaibaoquytrinh');
	const [selectedKey, setselectedKeys] = useState<any>([]);
	const [checkedKey, setCheckedKey] = useState<any>([]);
	const [expandedKeys, setExpandedKeys] = useState<any>([]);
	const [autoExpandParent, setAutoExpandParent] = useState(true);
	const [treeData, setTreeData] = useState<{ key: React.Key; title: string | React.ReactNode }[]>([]);
	const [searchValue, setSearchValue] = useState('');
	const [settingMode, setSettingMode] = useState<'HoiDong' | 'Dot'>('Dot');
	const [visibleSetting, setVisibleSetting] = useState<boolean>(false);
	const [includeSearch, setIncludeSearch] = useState<string>('');
	const onExpand: TreeProps['onExpand'] = (expandKeys) => {
		setExpandedKeys(expandKeys);
		setAutoExpandParent(false);
	};
	const onSelect: TreeProps['onSelect'] = (selectedKeys) => {
		const isBuoc = selectedKeys?.[0]?.toString()?.includes('buoc||');
		setselectedKeys(selectedKeys);
		const quyTrinhTemp = dataQuyTrinh?.find((val) => val?._id === selectedKeys?.[0]);
		if (quyTrinhTemp) {
			setQuyTrinhSelect(quyTrinhTemp);
			setRecord(quyTrinhTemp);
		}
		setMaBuoc(isBuoc ? selectedKeys?.[0]?.toString()?.replace('buoc||', '') : undefined);
	};
	const onCheck: TreeProps['onCheck'] = (checkedKeys: any, info) => {
		setCheckedKey(checkedKeys);
	};

	const onOpenSetting = (mode: 'HoiDong' | 'Dot', recordQuyTrinh: QuyTrinh.IRecord) => {
		setVisibleSetting(true);
		setSettingMode(mode);
		setRecord(recordQuyTrinh);
	};

	const searchTreeData = useMemo(() => {
		const loop = (data: DataNode[]): DataNode[] =>
			data.map((item) => {
				const strTitle = item.title as string;
				const title = (
					<Highlighter
						highlightStyle={{ backgroundColor: '#ffc069', padding: 0 }}
						searchWords={[searchValue]}
						autoEscape
						textToHighlight={strTitle}
					/>
				);
				if (item.children) {
					return { title, key: item.key, children: loop(item.children), icon: item.icon };
				}

				return {
					title,
					key: item.key,
					icon: item.icon,
				};
			});
		return loop(treeData);
	}, [searchValue]);

	const convertList = (dataQuyTrinhRes: QuyTrinh.IRecord[]) => {
		const arrQuyTrinh = [...dataQuyTrinhRes];

		const arr = arrQuyTrinh?.map((item) => {
			return {
				title: (
					<Popover
						placement='right'
						content={
							<>
								<Tooltip title='Mốc thời gian'>
									<Button onClick={() => onOpenSetting('Dot', item)} size='small' type='link'>
										<ClockCircleOutlined />
									</Button>
								</Tooltip>
								<Tooltip title='Danh sách hội đồng'>
									<Button onClick={() => onOpenSetting('HoiDong', item)} size='small' type='link'>
										<TeamOutlined />
									</Button>
								</Tooltip>
							</>
						}
					>
						{item.ten}
					</Popover>
				),
				key: item._id,
				icon: <FileAddOutlined />,
				children: item?.danhSachBuocXuLy?.map((ele) => {
					return {
						title: ele.ten,
						key: `buoc||${ele.ma}`,
						icon: <FileAddOutlined />,
					};
				}),
			};
		});

		setTreeData(arr);
		setExpandedKeys([arr?.[0]?.key]);
	};
	const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { value } = e.target;
		setIncludeSearch(e.target.value);
		const newExpandedKeys = dataQuyTrinh
			.filter((item) => item.ten?.toLowerCase()?.indexOf(value?.toLowerCase()) > -1)
			.map((item) => item?._id);
		setExpandedKeys(newExpandedKeys as React.Key[]);
		setSearchValue(value);
		setAutoExpandParent(true);
	};
	useEffect(() => {
		if (props?.type) {
			// getDataLinhVuc();
			getDataByChuyenVien(props?.type, MapCurrentRoles?.[currentRole]);
		}
	}, [props?.type]);

	useEffect(() => {
		if (dataQuyTrinh?.length > 0 && dataQuyTrinh?.length > 0) {
			convertList(dataQuyTrinh);
			setselectedKeys([dataQuyTrinh?.[0]?._id]);
			setQuyTrinhSelect(dataQuyTrinh?.[0]);
			setRecord(dataQuyTrinh?.[0]);
		}
	}, [dataQuyTrinh]);

	return (
		<>
			<Input.Search
				value={includeSearch}
				style={{ marginBottom: 8 }}
				placeholder='Tìm kiếm mẫu đơn'
				onChange={onChange}
				allowClear
			/>
			<Tree
				expandedKeys={expandedKeys}
				onExpand={onExpand}
				checkedKeys={checkedKey}
				selectedKeys={selectedKey}
				showLine={{ showLeafIcon: false }}
				switcherIcon={<DownOutlined />}
				onSelect={onSelect}
				treeData={searchValue !== '' ? searchTreeData : treeData}
				onCheck={onCheck}
				autoExpandParent={autoExpandParent}
				style={{ height: 'calc(100vh - 90px)', overflowY: 'scroll' }}
			/>
			<Modal
				bodyStyle={{ padding: 0 }}
				width={1000}
				visible={visibleSetting}
				onCancel={() => setVisibleSetting(false)}
				footer={<Button onClick={() => setVisibleSetting(false)}>Đóng</Button>}
			>
				{settingMode === 'HoiDong' ? <QuanLyHoiDong hasFilterDot /> : <DotKhaiBao />}
			</Modal>
		</>
	);
};
export default DanhSachQuyTrinh;
