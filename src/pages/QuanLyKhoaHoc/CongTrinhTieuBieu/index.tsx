import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import type { ELoaiCongTrinhKhoaHoc } from '@/utils/constants';
import { EKetQuaDuyet } from '@/utils/constants';
import { ReloadOutlined } from '@ant-design/icons';
import { Button, Table } from 'antd';
import { useEffect, useState } from 'react';
import { useAccess, useModel } from 'umi';

const CongTrinhTieuBieu = (props: { isView?: boolean }) => {
  const { getCongTrinhTieuBieuModel, danhSachCongTrinhTieuBieu } = useModel('lylichkhoahoc');
  const [loading, setLoading] = useState<boolean>(false);

  const { visibleViewKhaiBao, setVisibleViewKhaiBao, setRecord } = useModel('khaibaonckh');
  const [recordCongTrinh, setRecordCongTrinh] = useState<KhaiBaoNCKH.QuanLyKhoaHoc>();
  const [typeCongTrinh, setTypeCongTrinh] = useState<ELoaiCongTrinhKhoaHoc>();
  const access = useAccess();

  useEffect(() => {
    if (access.nhanVien) getCongTrinhTieuBieuModel();
  }, []);

  const onCell = (record: KhaiBaoNCKH.QuanLyKhoaHoc) => ({
    onClick: () => {
      setTypeCongTrinh(record?.danhMucNCKH);
      setRecordCongTrinh(record);
      setRecord({
        khaiBaoNCKH: record,
        ketQuaDuyet: EKetQuaDuyet.DUYET,
      } as KhaiBaoNCKH.Record);
      setVisibleViewKhaiBao(true);
    },
    style: { cursor: 'pointer' },
  });

  return (
    <>
      {!props.isView && (
        <Button
          size="small"
          style={{ marginBottom: 8 }}
          onClick={async () => {
            setLoading(true);
            await getCongTrinhTieuBieuModel();
            setLoading(false);
          }}
          icon={<ReloadOutlined />}
          type="primary"
        >
          Làm mới
        </Button>
      )}
      <Table
        loading={loading}
        pagination={false}
        dataSource={danhSachCongTrinhTieuBieu?.map((item, index) => ({
          ...item,
          index: index + 1,
        }))}
        columns={[
          { title: 'TT', dataIndex: 'index', width: 80, align: 'center', onCell },
          {
            title: 'Tên công trình',
            dataIndex: 'tenSanPhamNCKH',
            width: 200,
            // align: 'center',
            onCell,
          },
          {
            title: 'Loại',
            width: 200,
            align: 'center',
            dataIndex: 'danhMucNCKH',
            onCell,
          },
        ]}
      />
      {/* <Modal
        destroyOnClose
        title="Chi tiết1"
        width="1000px"
        footer={false}
        visible={visibleViewKhaiBao}
        onCancel={() => {
          setVisibleViewKhaiBao(false);
          setRecord(undefined);
        }}
      >
        {typeCongTrinh === ELoaiCongTrinhKhoaHoc.GIAO_TRINH_SACH_CHUONG_SACH && (
          <ViewBienSoanSach />
        )}
        {typeCongTrinh === ELoaiCongTrinhKhoaHoc.DE_TAI_NHIEM_VU_KHCN && <ViewDeTai />}
        {typeCongTrinh === ELoaiCongTrinhKhoaHoc.BAI_BAO_KHOA_HOC &&
          recordCongTrinh?.loaiBaiBao === ELoaiBaiBao.TAP_CHI && <ViewBaiBaoKhoaHoc />}
        {typeCongTrinh === ELoaiCongTrinhKhoaHoc.BAI_BAO_KHOA_HOC &&
          recordCongTrinh?.loaiBaiBao === ELoaiBaiBao.HOI_NGHI && <ViewBaiVietHoiThaoKhoaHoc />}
      </Modal> */}
    </>
  );
};

export default CongTrinhTieuBieu;
