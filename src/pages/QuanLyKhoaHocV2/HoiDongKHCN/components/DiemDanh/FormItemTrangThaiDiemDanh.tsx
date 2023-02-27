import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { ETrangThaiDiemDanhHoiDongQLKH } from '@/utils/constants';
import { calculateColorTagByTrangThaiDiemDanh } from '@/utils/utils';
import { Radio } from 'antd';
import { useModel } from 'umi';

const FormItemTrangThaiDiemDanh = (props: { record: DeTaiKHCN.ThanhVienKHCN }) => {
  const { danhSachThanhVienHoiDong, setDanhSachThanhVienHoiDong } = useModel('hoidongkhcn');

  return (
    <Radio.Group
      onChange={(e) => {
        const danhSachThanhVienHoiDongTemp = [...danhSachThanhVienHoiDong];
        danhSachThanhVienHoiDongTemp.splice(props?.record?.index ?? 0, 1, {
          ...props.record,
          trangThaiDiemDanh: e.target.value,
          color: calculateColorTagByTrangThaiDiemDanh(e.target.value),
        });
        setDanhSachThanhVienHoiDong(danhSachThanhVienHoiDongTemp);
      }}
      value={props.record.trangThaiDiemDanh}
      options={Object.values(ETrangThaiDiemDanhHoiDongQLKH).map((item) => ({
        label: item,
        value: item,
      }))}
    />
  );
};

export default FormItemTrangThaiDiemDanh;
