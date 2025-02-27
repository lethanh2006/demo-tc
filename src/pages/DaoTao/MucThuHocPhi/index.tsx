import TableBase from '@/components/Table';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { type IColumn } from '@/components/Table/typing';
import FilterKhoaNganh from '@/pages/DaoTao/KhoaNganh/Filter';
import SelectNamHoc from '@/pages/DaoTao/NamHoc/Select';
import { ETrangThaiDuyetMucHocPhi, titleMucThuTaiChinh } from '@/services/DaoTao/MucThuHocPhi/constant';
import type { MucThuHocPhi } from '@/services/DaoTao/MucThuHocPhi/typing';
import { inputFormat } from '@/utils/utils';
import { DeleteOutlined, EditOutlined, SettingOutlined } from '@ant-design/icons';
import { Popconfirm, Space } from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import SelectCoSoDaoTao from '../CoSoDaoTao/Select';
import SelectKhoaSinhVien from '../KhoaSinhVien/Select';
import SelectNganhCoSo from '../Nganh/Select';
import SelectTinhChatCt from '../TinhChatChuongTrinh/Select';
import ConfirmKhoiTao from './components/ConfirmKhoiTao';
import FormMucThuHocPhi from './components/Form';
import ModalCauHinhThuTruocHP from './components/ModalThuTruocHP';

const MucThuHocPhiPage = () => {
	const {
		page,
		limit,
		handleEdit,
		deleteModel,
		formSubmiting,
		khoiTaoMucThuHocPhiModel,
		getModel,
		setRecord,
		setEdit,
		setVisibleForm,
	} = useModel('daotao.mucthuhocphi');
	const { record: recKhoa } = useModel('daotao.khoasinhvien');
	const { record: recNganh } = useModel('daotao.nganhdaotao');
	const { record: recCsdt, setRecord: setRecCsdt, danhSach: dsCsdt } = useModel('daotao.cosodaotao');
	const { record: recTcct, setRecord: setRecTcct, danhSach: dsTcct } = useModel('daotao.tinhchatct');
	const {
		record: recNamHoc,
		danhSach: danhSachNamHoc,
		setRecord: setNamHoc,
		getAllModel: getModelNamHoc,
	} = useModel('daotao.namhoc');
	const { getOneModel: getNopTruocHp, loading } = useModel('thu.dotthutruochocphi');
	const [viewKhoiTao, setViewKhoiTao] = useState<boolean>(false);
	const [visibleDotThu, setVisibleDotThu] = useState<boolean>(false);

	const getData = () =>
		recNamHoc?.ma && getModel({ maKhoaSinhVien: recKhoa?.ma, maNganh: recNganh?.ma, maNamHoc: recNamHoc?.ma });

	const handleKhoiTao = () => {
		if (recNamHoc?._id) {
			if (recNamHoc?.trangThaiDuyetMucHocPhi === ETrangThaiDuyetMucHocPhi.CHUA_KHOI_TAO)
				khoiTaoMucThuHocPhiModel(recNamHoc?.ma).then(() => {
					getData();
					getModelNamHoc(false).then((rec) => setNamHoc(rec.find((item) => item._id === recNamHoc._id)));
				});
			else setViewKhoiTao(true);
		}
	};

	const handleUpate = () => {
		setEdit(false);
		setRecord(undefined);
		setVisibleForm(true);
	};

	const columns: IColumn<MucThuHocPhi.IRecord>[] = [
		{
			title: 'Cơ sở đào tạo',
			dataIndex: 'maCSDT',
			width: 150,
			render: (val) => {
				console.log(dsCsdt);
				return dsCsdt.find((item) => item.ma === val)?.ten;
			},
			filterType: 'customselect',
			filterCustomSelect: <SelectCoSoDaoTao multiple />,
		},
		{
			title: 'Tính chất đào tạo',
			dataIndex: 'maTinhChat',
			width: 150,
			render: (val) => dsTcct.find((item) => item.ma === val)?.ten,
			filterType: 'customselect',
			filterCustomSelect: <SelectTinhChatCt multiple />,
		},
		{
			title: 'Ngành đào tạo',
			dataIndex: 'maNganh',
			width: 150,
			render: (val, rec) => `${val} - ${rec.nganh?.ten ?? ''}`,
			filterType: 'customselect',
			filterCustomSelect: <SelectNganhCoSo multiple selectMa />,
		},
		{
			title: 'Khóa sinh viên',
			dataIndex: 'maKhoaSinhVien',
			width: 150,
			render: (val, rec) => rec.khoaSinhVien?.ten ?? val ?? <i>Khóa khác</i>,
			filterType: 'customselect',
			filterCustomSelect: <SelectKhoaSinhVien multiple selectMa />,
		},
		{
			title: 'Mức thu cơ bản',
			dataIndex: 'unitAmount',
			align: 'right',
			width: 120,
			sortable: true,
			render: (val, rec) => val && `${inputFormat(val)} ${rec.currency}`,
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (rec) => (
				<>
					<ButtonExtend tooltip='Chỉnh sửa' onClick={() => handleEdit(rec)} type='link' icon={<EditOutlined />} />
					<Popconfirm
						onConfirm={() => deleteModel(rec._id, getData)}
						title='Bạn có chắc chắn muốn mức thu học phí này?'
						placement='topRight'
					>
						<ButtonExtend tooltip='Xóa' danger type='link' icon={<DeleteOutlined />} />
					</Popconfirm>
				</>
			),
		},
	];

	const cols: IColumn<MucThuHocPhi.IRecord>[] = Object.entries(titleMucThuTaiChinh).map(([field, title]) => ({
		title,
		dataIndex: field as keyof MucThuHocPhi.IRecord,
		width: 100,
		sortable: true,
	}));
	columns.splice(4, 0, {
		title: 'Hệ số thu',
		width: cols.length * 100,
		children: cols,
	});

	return (
		<>
			<TableBase
				columns={columns}
				params={{
					maCSDT: recCsdt?.ma,
					maTinhChat: recTcct?.ma,
					maKhoaSinhVien: recKhoa?.ma,
					maNganh: recNganh?.ma,
					maNamHoc: recNamHoc?.ma,
				}}
				dependencies={[page, limit, recCsdt?.ma, recTcct?.ma, recNamHoc?.ma, recKhoa?.ma, recNganh?.ma]}
				modelName='daotao.mucthuhocphi'
				title='Chính sách học phí'
				Form={FormMucThuHocPhi}
				widthDrawer={800}
				deleteMany
				rowSelection
				formProps={{ getData }}
				buttons={{ import: true, export: true, create: false }}
				otherButtons={[
					<>
						{/* <ButtonExtend
							onClick={handleKhoiTao}
							icon={<RetweetOutlined />}
							loading={formSubmiting}
							key='khoiTao'
							tooltip='Khởi tạo mức thu'
						>
							Khởi tạo
						</ButtonExtend> */}

						<ButtonExtend
							onClick={handleUpate}
							icon={<EditOutlined />}
							loading={formSubmiting}
							type='primary'
							key='update'
							notHideText
						>
							Cập nhật mức thu
						</ButtonExtend>
						<ButtonExtend
							onClick={() => {
								getNopTruocHp({ maNamHoc: recNamHoc?.ma }).then(() => setVisibleDotThu(true));
							}}
							icon={<SettingOutlined />}
							loading={loading}
							key='setting'
							notHideText
						>
							Cấu hình nộp trước học phí
						</ButtonExtend>
					</>,
				]}
			>
				<Space>
					<FilterKhoaNganh notDefault>
						<SelectNamHoc
							isSetRecord={!recNamHoc?._id}
							style={{ width: 200 }}
							value={recNamHoc?._id}
							onChange={(val) => setNamHoc(danhSachNamHoc.find((item) => item._id === val))}
						/>
						<SelectCoSoDaoTao
							value={recCsdt?.ma}
							onChange={(val) => setRecCsdt(dsCsdt.find((item) => item.ma === val))}
							allowClear
							style={{ width: 200 }}
						/>
						<SelectTinhChatCt
							value={recTcct?.ma}
							onChange={(val) => setRecTcct(dsTcct.find((item) => item.ma === val))}
							allowClear
							style={{ width: 200 }}
						/>
					</FilterKhoaNganh>
				</Space>
			</TableBase>

			<ConfirmKhoiTao visibleForm={viewKhoiTao} setVisibleForm={setViewKhoiTao} onOk={() => getData()} />

			<ModalCauHinhThuTruocHP visibleForm={visibleDotThu} setVisibleForm={setVisibleDotThu} />
		</>
	);
};

export default MucThuHocPhiPage;
