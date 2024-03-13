import TableStaticData from '@/components/Table/TableStaticData';
import { IColumn } from '@/components/Table/typing';
import { dataBangLuong } from '@/pages/BangLuong/PhaseSecond/data';
import { inputFormat } from '@/utils/utils';
import ButtonExtend from '@/components/Table/ButtonExtend';
import { ExportOutlined } from '@ant-design/icons';
import {message, Select, Space} from 'antd';
import MyDatePicker from "@/components/MyDatePicker";
import moment from "moment/moment";
import {useState} from "react";

const BangLuongP2 = () => {
  const [dataThang, setDataThang] = useState<any>(moment().month() + 1);
  const [dataNam, setDataNam] = useState<any>(moment().year());

  const columns: IColumn<any>[] = [
		{
			title: 'Mã cán bộ',
			dataIndex: 'maCanBo',
			width: 120,
			filterType: 'string',
		},
		{
			title: 'Họ và tên',
			dataIndex: 'hoTen',
			width: 150,
			filterType: 'string',
		},
		{
			title: 'Đơn vị',
			dataIndex: 'tenDonVi',
			width: 220,
			filterType: 'string',
		},
		{
			title: 'Phụ cấp ăn trưa',
			dataIndex: 'thanhTienPhuCapAn',
			width: 120,
			align: 'right',
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Phụ cấp tăng thêm',
			dataIndex: 'thanhTienPhuCapTangThem',
			width: 150,
			align: 'right',
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Phụ cấp học viện',
			dataIndex: 'thanhTienPhuCapHocVien',
			width: 120,
			align: 'right',
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Phụ cấp quy chế, khoán',
			dataIndex: 'thanhTienPhuCapKhoan',
			width: 160,
			align: 'right',
			render: (val) => `${inputFormat(val ?? 0)} VND`,
		},
		{
			title: 'Tổng tiền',
			dataIndex: 'thanhTien',
			width: 120,
			align: 'right',
      fixed:'right',
      render: (val,recordVal) => `${inputFormat(recordVal?.thanhTienPhuCapAn +
        recordVal?.thanhTienPhuCapTangThem +
        recordVal?.thanhTienPhuCapHocVien +
        recordVal?.thanhTienPhuCapKhoan ?? 0,)} VND`,

		},
	];
	return (
		<>
			<TableStaticData
				hasCreate={false}
				hasTotal
				// showEdit={visibleForm}
				// setShowEdit={handleCreate}
				data={dataBangLuong ?? []}
				columns={columns}
				addStt
				widthDrawer={700}
				// Form={FormDienBienPhuCap}
				// formProps={
				//   {
				//     record,
				//     isEdit,
				//     isView,
				//     onCancel: handleCloseModal,
				//     onFinish: handleSubmitForm,
				//   } as FormDienBienPhuCapProps
				// }
			>
        <div>
          <Space style={{marginBottom:12}}>
            <Select
              style={{ width: 120 }}
              value={dataThang}
              onChange={(value) => {
                setDataThang(value);
              }}
              placeholder={'Chọn tháng'}
              options={Array.from({ length: 12 }, (_, index) => index + 1)?.map((val) => ({
                value: val,
                label: `Tháng ${val}`,
              }))}
            />
            <MyDatePicker
              value={moment().add(dataNam)}
              picker={'year'}
              pickerStyle={'year'}
              format={'YYYY'}
              style={{ width: 120 }}
              onChange={(val) => {
                setDataNam(moment(val).year());
              }}
            />
          </Space>
          <div>
            <ButtonExtend
              icon={<ExportOutlined />}
              onClick={() => {
                message.info('Tính năng đang phát triển');
              }}
            >
              Xuất dữ liệu
            </ButtonExtend>
          </div>
        </div>
			</TableStaticData>
		</>
	);
};
export default BangLuongP2;
