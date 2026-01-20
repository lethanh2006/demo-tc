import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import type { IColumn } from '@/components/Table/typing';
import KiemTraCongNoSinhVien from '@/pages/TaiChinh/Thu/HoaDon/components/KiemTraCongNo';
import type { SinhVien } from '@/services/DaoTao/SinhVien/typing';
import { ETrangThaiHocSv, colorTrangThaiHocSv } from '@/services/DaoTao/constant';
import { SearchOutlined } from '@ant-design/icons';
import { Card, Col, Row, Space, Tag } from 'antd';
import { JSX, useState } from 'react';
import { useMediaQuery } from 'react-responsive';
import SplitPane from 'react-split-pane';
import Pane from 'react-split-pane/lib/Pane';
import { useIntl, useModel } from 'umi';
import FilterKhoaSinhVien from '../KhoaSinhVien/FilterKhoaSinhVien';

const FilterSinhVien = (props: { child: () => JSX.Element; title: string }) => {
	const intl = useIntl();
	const { page, limit, setRecord, record, getModel } = useModel('daotao.sinhvien');
	const { record: recKhoa } = useModel('daotao.khoasinhvien');
	const { record: recNganh } = useModel('daotao.nganhdaotao');
	const { record: recTrinhDo } = useModel('daotao.trinhdo');
	const { record: recHinhThuc } = useModel('daotao.hinhthucdaotao');
	const [visibleKiemTraCongNo, setVisibleKiemTraCongNo] = useState<boolean>(false);
	const condition: Partial<SinhVien.IRecord> = {
		maKhoaSinhVien: recKhoa?.ma,
		maNganh: recNganh?.ma,
		maTrinhDo: recTrinhDo?.ma,
		maHinhThuc: recHinhThuc?.ma,
	};
	const { child, title } = props;
	const isMobile = useMediaQuery({ query: '(max-width: 767px)' });
	const [paneSize, setPaneSize] = useState('30%');

	const handlePaneSizeChange = (size: any) => {
		setPaneSize(size[0]);
	};

	const getData = () =>
		getModel(condition).then((data) => {
			// Set lại giá trị cho lớp tín chỉ
			setRecord(data.find((i) => i._id === record?._id) ?? data?.[0]);
		});

	const onCell = (rec: SinhVien.IRecord) => ({
		onClick: () => setRecord(rec),
		style: {
			cursor: 'pointer',
			fontWeight: rec._id === record?._id ? 600 : undefined,
			backgroundColor: rec._id === record?._id ? 'var(--color-primary-bg)' : undefined,
		},
	});

	const columns: IColumn<SinhVien.IRecord>[] = [
		{
			title: intl.formatMessage({ id: 'thongtinthu.congno.stt' }),
			dataIndex: 'index',
			width: 50,
			align: 'center',
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.congno.masv' }),
			dataIndex: 'ma',
			width: 120,
			filterType: 'string',
			align: 'center',
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.congno.hoten' }),
			dataIndex: 'ten',
			width: 160,
			filterType: 'string',
			onCell,
		},
		{
			title: intl.formatMessage({ id: 'thongtinthu.congno.trangthaihoc' }),
			dataIndex: 'trangThaiHoc',
			align: 'center',
			width: 120,
			filterType: 'select',
			filterData: Object.values(ETrangThaiHocSv),
			render: (val, rec) => <Tag color={colorTrangThaiHocSv[val as ETrangThaiHocSv]}>{val}</Tag>,
			onCell,
		},
	];

	return (
		<Card title={title}>
			<Space style={{ marginBottom: 12 }}>
				<FilterKhoaSinhVien hasSelectNganh allowClear />
				<ButtonExtend
					icon={<SearchOutlined />}
					onClick={() => setVisibleKiemTraCongNo(true)}
					tooltip={intl.formatMessage({ id: 'thongtinthu.congno.kiemtra_tooltip' })}
				>
					{intl.formatMessage({ id: 'thongtinthu.congno.kiemtra' })}
				</ButtonExtend>
			</Space>

			<Row gutter={[12, 12]}>
				<Col span={24}>
					<SplitPane split={isMobile ? 'horizontal' : 'vertical'} onChange={handlePaneSizeChange}>
						<Pane initialSize={paneSize} minSize='20%'>
							<Card
								title={intl.formatMessage({ id: 'thongtinthu.congno.sinhvien' })}
								styles={{ header: { padding: 0 }, body: { padding: '8px 0 0 0' } }}
								variant='borderless'
								className='card-borderless'
							>
								<TableBase
									hideCard
									columns={columns}
									getData={getData}
									dependencies={[page, limit, recKhoa?.ma, recNganh?.ma, recTrinhDo?.ma, recHinhThuc?.ma]}
									modelName='daotao.sinhvien'
									buttons={{ reload: false, create: false, filter: false, export: false }}
									otherProps={{ size: 'small', scroll: { y: 600 } }}
									addStt={false}
								/>
							</Card>
						</Pane>

						<Pane minSize='40%'>{child()}</Pane>
					</SplitPane>
				</Col>
			</Row>

			<KiemTraCongNoSinhVien visible={visibleKiemTraCongNo} setVisible={setVisibleKiemTraCongNo} />
		</Card>
	);
};

export default FilterSinhVien;
