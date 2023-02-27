import { Popover, Typography } from 'antd';
import { TrangThaiHocPhan } from '../../../services/chuongtrinhkhung/chuongtrinhkhung.constant';
import styles from './block.css';

type Props = {
  title?: string | number;
  soTinChi?: number;
  soLuongMon?: number;
  type: 'hocky' | 'hocphan';
  maHocPhan?: string;
  diem?: ChuongTrinhKhung.KetQuaHocTap;
  isBatBuoc?: boolean;
};

const Block = (props: Props) => {
  const { title, soTinChi, type, diem, soLuongMon } = props;
  let backgroundColor: string;
  let ketQua: string;
  switch (diem?.trang_thai) {
    case TrangThaiHocPhan.MIEN: {
      backgroundColor = '#fff79f';
      ketQua = 'M';
      break;
    }
    case TrangThaiHocPhan.KHONG_DAT: {
      backgroundColor = '#ffb8bd';
      ketQua = `TBC (hệ 4): ${diem?.diem_thang_4 ?? '-'}`;
      break;
    }
    case TrangThaiHocPhan.DAT: {
      backgroundColor = '#a7ff9f';
      ketQua = `TBC (hệ 4): ${diem?.diem_thang_4 ?? '-'}`;
      break;
    }
    case TrangThaiHocPhan.CHUA_CO_DIEM: {
      backgroundColor = '#f0f0f0';
      ketQua = `TBC (hệ 4): ${diem?.diem_thang_4 ?? '-'}`;
      break;
    }
    case TrangThaiHocPhan.CHUA_HOC: {
      backgroundColor = '#007f3e';
      ketQua = `TBC (hệ 4): ${diem?.diem_thang_4 ?? '-'}`;
      break;
    }
    case 'Học phần đang học': {
      backgroundColor = '#b9e2ff';
      ketQua = `TBC (hệ 4): ${diem?.diem_thang_4 ?? '-'}`;
      break;
    }
    default: {
      backgroundColor = '#f0f0f0';
      ketQua = `TBC (hệ 4): ${diem?.diem_thang_4 ?? '-'}`;
    }
  }
  return type === 'hocphan' ? (
    <Popover
      content={
        <>
          <div>
            <b>{title}</b>
          </div>
          <div>Điểm hệ 4: {diem?.diem_thang_4 ?? '-'}</div>
          <div>Điểm hệ 10: {diem?.diem_hoc_phan ?? '-'}</div>
          <div>Điểm chữ: {diem?.diem_chu ?? '-'}</div>
        </>
      }
    >
      <div
        className={styles[type]}
        style={{
          backgroundColor,
          fontWeight: props?.isBatBuoc === true ? 'bold' : 'normal',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <Typography.Paragraph
            style={{ marginBottom: 0 }}
            ellipsis={{ rows: 2, expandable: false }}
          >
            {title}
          </Typography.Paragraph>
        </div>
        <div>({soTinChi} TC)</div>
        <div>{ketQua}</div>
      </div>
    </Popover>
  ) : (
    <div className={styles[type]}>
      <div style={{ textAlign: 'center' }}>{title}</div>
      <div>
        {soLuongMon || 0} môn ({soTinChi} TC)
      </div>
      <div>GPA: {diem?.diem_thang_4 ?? '-'}</div>
    </div>
  );
};

export default Block;
