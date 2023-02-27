import {
  ELoaiDeTai,
  EPhaseDeTaiKHCN,
  ETrangThaiDangKy,
  ETrangThaiKhoa,
  MapKeyLockDeTai,
  Setting,
} from '@/utils/constants';
import { includes } from '@/utils/utils';
import { InfoCircleOutlined } from '@ant-design/icons';
import { Popover, Select } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import ViewDetail from '../../DotDangKy/components/ViewDetail';

const FilterDeTai = (props: {
  hideLoaiDeTai?: boolean;
  hideTrangThaiKhoaGiangVien?: boolean;
  hideTrangThaiKhoaCanBo?: boolean;
  hideDotDangKy?: boolean;
  hideButtonThemDot?: boolean;
  hideTrangThaiDeTai?: boolean;
  hidePhaseDeTai?: boolean;
  hideDonVi?: boolean;
  type?: EPhaseDeTaiKHCN;
  size?: 'small' | 'middle' | 'large';
  setPage: any;
  setCondition: any;
  condition: any;
  fieldDonVi?: string;
}) => {
  const { getAllModel, record, danhSach, setRecord } = useModel('dotdangkydetaikhoahoc');
  const { setPage, setCondition, condition } = props;
  const { setPage: setPageHoiDong } = useModel('hoidongkhcn');
  const { getAllDonViModel, danhSach: danhSachDonVi, record: recordDonVi } = useModel('donvi');
  const [lock, setLock] = useState<boolean | undefined>();
  const [trangThai, setTrangThai] = useState<
    ETrangThaiDangKy | undefined | 'Chưa có hội đồng xét duyệt'
  >();

  const [hovered, setHovered] = useState<boolean>(false);

  useEffect(() => {
    if (danhSachDonVi.length === 0) getAllDonViModel();
    getAllModel(
      false,
      (a: any, b: any) => new Date(b.createdAt).valueOf() - new Date(a.createdAt).valueOf(),
    );
  }, []);

  const handleHoverChange = (open: boolean) => {
    setHovered(open);
  };

  const DetailIcon = (
    <Popover
      open={hovered}
      onOpenChange={handleHoverChange}
      title="Thông tin đợt"
      content={<ViewDetail record={record} />}
    >
      <InfoCircleOutlined
        style={{
          color: Setting.primaryColor,
          fontSize: 16,
          marginTop: 0,
          marginLeft: -30,
        }}
      />
    </Popover>
  );

  return (
    <>
      {!props.hideDotDangKy && (
        <>
          <Select
            size={props?.size}
            allowClear
            suffixIcon={record?._id ? DetailIcon : false}
            onChange={(val) => {
              setRecord(danhSach.find((item) => item._id === val));
              setPage(1);
              setPageHoiDong(1);
            }}
            style={{ width: 250, marginRight: 8, marginBottom: 8 }}
            placeholder="Chọn đợt đăng ký"
            value={record?._id}
            options={danhSach.map((item) => ({
              label: item.ten,
              value: item._id,
            }))}
          />
        </>
      )}
      {!props.hidePhaseDeTai && (
        <Select
          size={props?.size}
          placeholder="Lọc theo giai đoạn"
          style={{ width: 170, marginRight: 8 }}
          allowClear
          onChange={(val) => {
            setCondition({ ...condition, phaseDeTaiKhcn: val });
          }}
          options={Object.values(EPhaseDeTaiKHCN)
            .filter((item) => item !== EPhaseDeTaiKHCN.TIEP_NHAN_DANG_KY)
            .map((item) => ({ label: item, value: item }))}
        />
      )}

      {!props.hideTrangThaiDeTai && (
        <Select
          size={props?.size}
          allowClear
          onChange={(val) => {
            setTrangThai(val);
            const isChuaCoTrongHoiDong = val === 'Chưa có hội đồng xét duyệt';
            setCondition({
              ...condition,
              $or:
                !val && !lock
                  ? undefined
                  : [
                      {
                        trangThaiDangKy: isChuaCoTrongHoiDong ? undefined : val,
                        dangKyKhcn: isChuaCoTrongHoiDong ? { $exists: false } : undefined,
                        lock: lock,
                        phaseDeTaiKhcn: EPhaseDeTaiKHCN.DANG_KY,
                      },
                      {
                        trangThaiXetDuyetDangKy: isChuaCoTrongHoiDong ? undefined : val,
                        xetDuyetKhcn: isChuaCoTrongHoiDong ? { $exists: false } : undefined,
                        phaseDeTaiKhcn: EPhaseDeTaiKHCN.XET_DUYET_DANG_KY,
                        lockXetDuyet: lock,
                      },
                      {
                        trangThaiNopDeCuong: isChuaCoTrongHoiDong ? undefined : val,
                        deCuongKhcn: isChuaCoTrongHoiDong ? { $exists: false } : undefined,
                        phaseDeTaiKhcn: EPhaseDeTaiKHCN.NOP_DE_CUONG,
                        lockNopDeCuong: lock,
                      },
                      {
                        trangThaiXetDuyetDeCuong: isChuaCoTrongHoiDong ? undefined : val,
                        deCuongKhcn: isChuaCoTrongHoiDong ? { $exists: false } : undefined,
                        phaseDeTaiKhcn: EPhaseDeTaiKHCN.XET_DUYET_DE_CUONG,
                        lockDeCuong: lock,
                      },
                      {
                        phaseDeTaiKhcn: EPhaseDeTaiKHCN.THUC_HIEN,
                        lockThucHien: lock,
                      },
                      {
                        trangThaiNghiemThu: isChuaCoTrongHoiDong ? undefined : val,
                        nghiemThuKhcn: isChuaCoTrongHoiDong ? { $exists: false } : undefined,
                        phaseDeTaiKhcn: EPhaseDeTaiKHCN.NGHIEM_THU,
                        lockNghiemThu: lock,
                      },
                    ],
            });
          }}
          style={{ marginRight: 8, width: 200 }}
          placeholder="Lọc trạng thái đề tài"
          options={[...Object.values(ETrangThaiDangKy), 'Chưa có hội đồng xét duyệt'].map(
            (item) => ({
              value: item,
              label: item,
            }),
          )}
        />
      )}

      {!props.hideLoaiDeTai && (
        <Select
          size={props?.size}
          style={{ marginRight: 8, width: 200 }}
          placeholder="Lọc theo loại đề tài"
          options={Object.keys(ELoaiDeTai).map((item) => ({
            value: item,
            label: item,
          }))}
        />
      )}
      {!props.hideTrangThaiKhoaGiangVien && (
        <Select
          size={props?.size}
          allowClear
          onChange={(val) => {
            let lockValue;
            if (val) lockValue = val === ETrangThaiKhoa.DA_KHOA ? true : false;
            const isChuaCoTrongHoiDong = trangThai === 'Chưa có hội đồng xét duyệt';
            setLock(lockValue);
            setCondition({
              ...condition,
              $or:
                !val && !trangThai
                  ? undefined
                  : [
                      {
                        trangThaiDangKy: isChuaCoTrongHoiDong ? undefined : trangThai,
                        dangKyKhcn: isChuaCoTrongHoiDong ? { $exists: false } : undefined,
                        lock: lockValue,
                        phaseDeTaiKhcn: EPhaseDeTaiKHCN.DANG_KY,
                      },
                      {
                        trangThaiXetDuyetDangKy: isChuaCoTrongHoiDong ? undefined : trangThai,
                        xetDuyetKhcn: isChuaCoTrongHoiDong ? { $exists: false } : undefined,
                        lockXetDuyet: lockValue,
                        phaseDeTaiKhcn: EPhaseDeTaiKHCN.XET_DUYET_DANG_KY,
                      },
                      {
                        trangThaiNopDeCuong: isChuaCoTrongHoiDong ? undefined : trangThai,
                        lockNopDeCuong: lockValue,
                        phaseDeTaiKhcn: EPhaseDeTaiKHCN.NOP_DE_CUONG,
                        deCuongKhcn: isChuaCoTrongHoiDong ? { $exists: false } : undefined,
                      },
                      {
                        trangThaiXetDuyetDeCuong: isChuaCoTrongHoiDong ? undefined : trangThai,
                        lockDeCuong: lockValue,
                        phaseDeTaiKhcn: EPhaseDeTaiKHCN.XET_DUYET_DE_CUONG,
                        deCuongKhcn: isChuaCoTrongHoiDong ? { $exists: false } : undefined,
                      },
                      {
                        lockThucHien: lockValue,
                        phaseDeTaiKhcn: EPhaseDeTaiKHCN.THUC_HIEN,
                      },
                      {
                        trangThaiNghiemThu: isChuaCoTrongHoiDong ? undefined : trangThai,
                        lockNghiemThu: lockValue,
                        phaseDeTaiKhcn: EPhaseDeTaiKHCN.NGHIEM_THU,
                        nghiemThuKhcn: isChuaCoTrongHoiDong ? { $exists: false } : undefined,
                      },
                    ],
            });
          }}
          style={{ marginRight: 8, width: 150 }}
          placeholder="Lọc TT nộp đề tài"
          options={Object.keys(ETrangThaiKhoa).map((item) => ({
            value: ETrangThaiKhoa[item],
            label: ETrangThaiKhoa[item],
          }))}
        />
      )}
      {!props.hideTrangThaiKhoaCanBo && (
        <Select
          size={props?.size}
          allowClear
          onChange={(val) => {
            let lockValue;
            if (val) lockValue = val === ETrangThaiKhoa.DA_KHOA ? true : false;
            const conditionKhoa = {};
            if (props.type) conditionKhoa[MapKeyLockDeTai[props?.type]] = lockValue;
            setLock(lockValue);
            setCondition({
              ...condition,
              ...conditionKhoa,
            });
          }}
          style={{ marginRight: 8, width: 120 }}
          placeholder="Lọc TT nộp"
          options={Object.keys(ETrangThaiKhoa).map((item) => ({
            value: ETrangThaiKhoa[item],
            label: ETrangThaiKhoa[item],
          }))}
        />
      )}
      {!props.hideDonVi && (
        <Select
          size={props?.size}
          showSearch
          filterOption={(value, option) => includes(option?.label ?? '', value)}
          value={recordDonVi?.id}
          allowClear
          onChange={(val) => {
            setCondition({
              ...condition,
              [props?.fieldDonVi ?? 'idDonVi']: val,
            });
          }}
          style={{ marginRight: 8, width: 220 }}
          placeholder="Lọc theo đơn vị"
          options={danhSachDonVi.map((item) => ({
            value: item.id,
            label: `${item.ten_don_vi} (${item.ma_don_vi})`,
          }))}
        />
      )}
    </>
  );
};

export default FilterDeTai;
