import ButtonExtend from '@/components/Table/ButtonExtend';
import TableStaticData from '@/components/Table/TableStaticData';
import type { IColumn } from '@/components/Table/typing';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Modal, Popconfirm } from 'antd';
import { useState } from 'react';
import { useIntl, useModel } from 'umi';
import FormBacThue from './FormBacThue';

type Props = {
	data?: DanhMucBieuThue.IFormBacThue[];
	readOnly?: boolean;
};

const TableBacThue = ({ data, readOnly = false }: Props) => {
	const intl = useIntl();
	const { record, setRecord, isView } = useModel('danhmuc.bieuthue');
	const [visibleForm, setVisibleForm] = useState(false);
	const [recEdit, setRecEdit] = useState<DanhMucBieuThue.IFormBacThue>();
	const [edit, setEdit] = useState<boolean>(false);

	const tableData = data ?? record?.bacThue ?? [];

	const handleSubmit = (values: DanhMucBieuThue.IFormBacThue) => {
		if (edit) {
			setRecord((prev: any) => ({
				...prev,
				bacThue: (prev?.bacThue || []).map((item: DanhMucBieuThue.IFormBacThue) =>
					item.threshold === recEdit?.threshold ? values : item,
				),
			}));
		} else {
			setRecord((prev: any) => ({
				...prev,
				bacThue: [...(prev?.bacThue || []), values],
			}));
		}

		onCancel();
	};

	const handleDelete = (rec: DanhMucBieuThue.IFormBacThue) => {
		setRecord((prev: any) => ({
			...prev,
			bacThue: (prev?.bacThue || []).filter((item: DanhMucBieuThue.IFormBacThue) => item.threshold !== rec.threshold),
		}));
	};

	const onCancel = () => {
		setVisibleForm(false);
	};

	const columns: IColumn<DanhMucBieuThue.IFormBacThue>[] = [
		{
			title: intl.formatMessage({ id: 'bieuthue.field.tinhthuetrenthang' }),
			dataIndex: 'threshold',
			width: 120,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'bieuthue.field.thuesuat' }),
			dataIndex: 'taxRate',
			width: 120,
			filterType: 'string',
		},
		{
			title: intl.formatMessage({ id: 'bieuthue.field.thaotac' }),
			align: 'center',
			width: 90,
			fixed: 'right',
			hidden: readOnly || isView,
			render: (val, rec) => (
				<>
					<ButtonExtend
						tooltip={intl.formatMessage({ id: 'global.button.chinhsua' })}
						onClick={() => {
							setRecEdit(rec);
							setVisibleForm(true);
							setEdit(true);
						}}
						type='link'
						icon={<EditOutlined />}
					/>
					<Popconfirm
						onConfirm={() => handleDelete(rec)}
						title={intl.formatMessage({ id: 'bangluong.confirm.delete' })}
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
		<div>
			<TableStaticData
				size='small'
				otherProps={{ pagination: false, scroll: { y: 200 } }}
				addStt
				columns={columns}
				data={tableData}
				hasTotal
			>
				<Button
					size='small'
					onClick={() => {
						setVisibleForm(true);
						setEdit(false);
					}}
					hidden={readOnly || isView}
					type='primary'
					icon={<PlusOutlined />}
				>
					{intl.formatMessage({ id: 'bieuthue.themmoi' })}
				</Button>
			</TableStaticData>

			<Modal
				destroyOnClose
				title={
					edit
						? intl.formatMessage({ id: 'bieuthue.chinhsuabacthue' })
						: intl.formatMessage({ id: 'bieuthue.themmoibacthue' })
				}
				footer={null}
				open={visibleForm}
				onCancel={onCancel}
			>
				<FormBacThue edit={edit} onCancel={onCancel} onSubmit={handleSubmit} record={recEdit} />
			</Modal>
		</div>
	);
};

export default TableBacThue;
