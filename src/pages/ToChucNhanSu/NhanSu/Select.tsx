
import { AutoComplete } from 'antd';
import { type BaseOptionType } from 'antd/lib/select';
import { useEffect } from 'react';
import { useModel } from 'umi';
import {ELoaiNhanSu, ETrangThaiChinhSua} from "@/services/ToChucNhanSu/NhanSu/constants";

interface Props {
  disabled?: boolean;
  placeholder?: string;
  value?: string;
  loaiHoSo?: ELoaiNhanSu;
  onChange?: (value?: string, option?: BaseOptionType) => void;
}

export const AutoCompleteCanBo = ({ onChange, disabled, placeholder, value, loaiHoSo }: Props) => {
  const { danhSach, getAllModel } = useModel('tochucnhansu.nhansu');

  useEffect(() => {
    getAllModel(
      undefined,
      undefined,
      {
        trangThaiChinhSua: ETrangThaiChinhSua.DUYET_DANG_AP_DUNG,
      },
      [],
    );
  }, []);

  return (
    <AutoComplete
      value={value}
      disabled={disabled}
      options={
        loaiHoSo
          ? danhSach
            ?.filter((item) => item?.loaiHoSo === loaiHoSo)
            .map((item) => ({
              label: item.maCanBo ? `${item.hoTen} (${item.maCanBo})` : item.hoTen,
              value: item.maCanBo ? `${item.hoTen} (${item.maCanBo})` : item.hoTen,
              rawData: item,
            }))
          : danhSach.map((item) => ({
            label: item.maCanBo ? `${item.hoTen} (${item.maCanBo})` : item.hoTen,
            value: item.maCanBo ? `${item.hoTen} (${item.maCanBo})` : item.hoTen,
            rawData: item,
          }))
      }
      onChange={onChange}
      placeholder={placeholder ?? 'Cán bộ'}
      filterOption={(inputValue, option) => {
        return option!.value?.toUpperCase().indexOf(inputValue.toUpperCase()) !== -1;
      }}
    />
  );
};
