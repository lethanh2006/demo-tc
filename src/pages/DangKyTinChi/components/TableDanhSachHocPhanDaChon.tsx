import TableTemp from '@/components/Table/Table';
import type { IColumn } from '@/utils/interfaces';
import { checkTrungLich } from '@/utils/utils';
import { EyeOutlined, SaveOutlined } from '@ant-design/icons';
import { Button, Modal, Popconfirm } from 'antd';
import moment from 'moment';
import { useState } from 'react';
import { useModel } from 'umi';
import TKB from './ThoiKhoaBieuTemp';

const TableDanhSachHocPhanDaChon = (props: {
  danhSachHocPhanDaChon: any[];
  columns: IColumn<any>[];
  tongSoTinChi: number;
  tongHocPhi: number;
  checkTime: boolean;
  type: 'dangkynhucau' | 'dangkytinchi';
}) => {
  const {
    recordDotNhuCau,
    recordDotTinChi,
    recordThongTinKyHoc,
    postDanhSachHocPhanDangKyModel,
    postDanhSachLopDangKyModel,
    loading,
  } = useModel('dangkytinchi');

  const [visible, setVisible] = useState<boolean>(false);

  const checkTrongThoiGianDangKy =
    moment(
      props.type === 'dangkynhucau'
        ? recordDotNhuCau?.ngay_bat_dau_nhu_cau
        : recordDotTinChi?.ngay_bat_dau_tin_chi,
    )?.isBefore(moment(new Date())) &&
    moment(new Date()).isBefore(
      moment(
        props.type === 'dangkynhucau'
          ? recordDotNhuCau?.ngay_ket_thuc_nhu_cau
          : recordDotTinChi?.ngay_ket_thuc_tin_chi,
      ),
    );

  const soTinChiToiThieu =
    props.type === 'dangkynhucau'
      ? recordDotNhuCau?.so_tin_chi_toi_thieu ?? 0
      : recordDotTinChi?.so_tin_chi_toi_da ?? 0;
  const soTinChiToiDa =
    props.type === 'dangkynhucau'
      ? recordDotNhuCau?.so_tin_chi_toi_da ?? 0
      : recordDotNhuCau?.so_tin_chi_toi_da ?? 0;
  let textConfirmSave = 'Bạn có chắc chắn muốn lưu không ?';
  if (props.tongSoTinChi < soTinChiToiThieu) {
    textConfirmSave = `Bạn đã đăng ký số tín chỉ ít hơn ${soTinChiToiThieu} tín chỉ theo quy định. Bạn có chắc chắn muốn tiếp tục đăng ký không?`;
  } else if (props.tongSoTinChi > soTinChiToiDa) {
    textConfirmSave = `Bạn đã đăng ký số tín chỉ lớn hơn ${soTinChiToiDa} tín chỉ theo quy định. Bạn vui lòng đăng ký lại`;
  }

  const checkTrungLichHoc = async (
    danhSachBuoiHoc: any,
    phanTramTrungChoPhep: number,
  ): Promise<boolean> => {
    const result = await checkTrungLich(phanTramTrungChoPhep, danhSachBuoiHoc);
    return result;
  };

  const onSave = async () => {
    if (props.tongSoTinChi > recordThongTinKyHoc.tinChiDangKyToiDa) return;
    const dataBuoiHoc: { title: string; [x: string]: unknown }[] | undefined = [];
    props?.danhSachHocPhanDaChon?.map((lop) => {
      lop?.lichHoc?.map((lich: DangKyTinChi.LichHoc) => {
        dataBuoiHoc.push({
          idLop: lop?.idLop,
          maLop: lop?.maLop,
          title: lop?.tenHocPhan,
          start: moment(lich?.ngayGioBatDau).toDate().getTime() / 1000,
          end: moment(lich?.ngayGioKetThuc).toDate().getTime() / 1000,
        });
      });
    });
    const checkTrungLichTemp =
      props.type === 'dangkynhucau'
        ? true
        : await checkTrungLichHoc(
            dataBuoiHoc,
            recordDotTinChi?.so_phan_tram_cho_phep_trung_lich_hoc ?? 1,
          );
    if (checkTrungLichTemp === false) return;
    const danhSachHocPhan: any = props?.danhSachHocPhanDaChon?.map((item) => {
      if (props.type === 'dangkynhucau') return { idHocPhan: item.idHocPhan };
      return {
        lop_tin_chi_id: item?.idLop,
        nhom_lop_tin_chi_id: item?.idNhom,
      };
    });

    if (props.type === 'dangkynhucau') postDanhSachHocPhanDangKyModel(danhSachHocPhan);
    else postDanhSachLopDangKyModel({ data: { danhSachLop: danhSachHocPhan } });
  };

  return (
    <>
      <TableTemp
        otherProps={{
          pagination: false,
          size: 'small',
        }}
        title={
          <b>
            <span>Danh sách học phần đã chọn</span>
            {props.checkTime && (
              <span style={{ float: 'right' }}>
                {props?.type === 'dangkytinchi' && (
                  <Button
                    style={{ marginRight: 8 }}
                    onClick={() => setVisible(true)}
                    icon={<EyeOutlined />}
                  >
                    Xem TKB
                  </Button>
                )}
                <Popconfirm
                  disabled={
                    props.danhSachHocPhanDaChon.length === 0 || !checkTrongThoiGianDangKy
                    // ||
                    // (props.type === 'dangkynhucau' &&
                    //   recordPhieuDangKy?.danhSachNguyenVong?.length !== 0)
                  }
                  onConfirm={onSave}
                  title={<div style={{ maxWidth: 300 }}>{textConfirmSave}</div>}
                >
                  <Button
                    loading={loading}
                    icon={<SaveOutlined />}
                    style={{ marginRight: '-8px', marginBottom: 8 }}
                    disabled={
                      props.danhSachHocPhanDaChon.length === 0 || !checkTrongThoiGianDangKy
                      // ||
                      // (props.type === 'dangkynhucau' &&
                      //   recordPhieuDangKy?.danhSachNguyenVong?.length !== 0)
                    }
                    type="primary"
                  >
                    Lưu
                  </Button>
                </Popconfirm>
              </span>
            )}
          </b>
        }
        columns={[...props.columns.filter((item) => item.hide !== true).slice(1)]}
        data={
          props.danhSachHocPhanDaChon.length > 0
            ? [
                ...props.danhSachHocPhanDaChon,
                {
                  index: ' ',
                  tenHocPhan: 'Tổng',
                  soTinChi: props.tongSoTinChi,
                  soThuTuKyHoc: props.tongSoTinChi,
                  idHocPhan: -1,
                  maMonHoc: '',
                  hocPhi: props?.tongHocPhi ?? '',
                },
              ]
            : props.danhSachHocPhanDaChon
        }
      />
      <Modal
        bodyStyle={{ padding: 0 }}
        width={1000}
        visible={visible}
        onCancel={() => {
          setVisible(false);
        }}
        footer={false}
      >
        <TKB data={props?.danhSachHocPhanDaChon} />
      </Modal>
    </>
  );
};

export default TableDanhSachHocPhanDaChon;
