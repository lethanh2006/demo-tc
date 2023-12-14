import TableStaticData from '@/components/Table/TableStaticData';
import { EOperatorType } from '@/components/Table/constant';
import type { IColumn, TFilter } from '@/components/Table/typing';
import SelectKhoaSinhVien from '@/pages/DaoTao/KhoaSinhVien/Select';
import SelectNganhCoSo from '@/pages/DaoTao/Nganh/Select';
import type { KhoaNganh } from '@/services/DaoTao/KhoaNganh/typing';
import { Col, Row } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const FormItemKhoaNganh = (props: { value?: string[] | null; onChange?: (val: string[] | null) => void }) => {
	const { danhSach: danhSachKhoa } = useModel('daotao.khoasinhvien');
	const { danhSach: danhSachNganh } = useModel('daotao.nganhdaotao');
	const { getAllModel, danhSach } = useModel('daotao.khoanganh');
	const [maKhoaList, setMaKhoaList] = useState<string[] | undefined>();
	const [maNganhList, setMaNganhList] = useState<string[] | undefined>();
	const { value, onChange } = props;

	useEffect(() => {
		const filter: TFilter<KhoaNganh.IRecord>[] = [];
		if (maKhoaList?.length)
			filter.push({ active: true, field: 'maKhoaSinhVien', values: maKhoaList, operator: EOperatorType.INCLUDE });
		if (maNganhList?.length)
			filter.push({ active: true, field: 'maNganh', values: maNganhList, operator: EOperatorType.INCLUDE });

		getAllModel(undefined, undefined, undefined, filter).then((res) => {
			if (onChange && (maKhoaList || maNganhList)) onChange(res.map((item) => item.ma));
		});
	}, [JSON.stringify(maKhoaList), JSON.stringify(maNganhList)]);

	const columns: IColumn<KhoaNganh.IRecord>[] = [
		{
			title: 'Mã',
			dataIndex: 'ma',
			width: 80,
		},
		{
			title: 'Tên khóa ngành',
			dataIndex: 'ten',
			width: 180,
		},
		{
			title: 'Khóa sinh viên',
			dataIndex: 'maKhoaSinhVien',
			width: 100,
			render: (val, rec) => rec.khoaSinhVien.ten ?? val,
		},
		{
			title: 'Ngành',
			dataIndex: 'maNganh',
			width: 150,
			render: (val, rec) => rec?.nganh?.ten ?? val,
		},
	];

	return (
		<Row gutter={[12, 0]}>
			<Col span={24} md={12}>
				<SelectKhoaSinhVien
					onChange={(val) =>
						setMaKhoaList(
							Array.isArray(val)
								? danhSachKhoa.filter((item) => val.includes(item.ma)).map((item) => item.ma)
								: undefined,
						)
					}
					allowClear
					selectMa
					multiple
					placeholder='Lọc theo khóa sinh viên'
				/>
			</Col>

			<Col span={24} md={12}>
				<SelectNganhCoSo
					onChange={(val) =>
						setMaNganhList(
							Array.isArray(val)
								? danhSachNganh.filter((item) => val.includes(item.ma)).map((item) => item.ma)
								: undefined,
						)
					}
					allowClear
					selectMa
					multiple
					placeholder='Lọc theo ngành đào tạo'
				/>
			</Col>

			<Col span={24}>
				<TableStaticData
					data={danhSach}
					columns={columns}
					addStt
					size='small'
					otherProps={{
						rowKey: (rec: KhoaNganh.IRecord) => rec.ma,
						rowSelection: {
							selectedRowKeys: value ?? [],
							onChange: (keys: string[]) => onChange && onChange(keys),
							preserveSelectedRowKeys: true,
							columnWidth: 40,
						},
					}}
				/>
			</Col>
		</Row>
	);
};

export default FormItemKhoaNganh;
