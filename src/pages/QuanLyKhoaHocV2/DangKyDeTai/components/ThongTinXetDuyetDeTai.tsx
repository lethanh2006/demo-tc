import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import {
  EPhaseDeTaiKHCN,
  EThaoTacDeTai,
  MapKeyColorTrangThaiDeTaiQuanLyKhoaHoc,
  Setting,
} from '@/utils/constants';
import { currencyFormat } from '@/utils/utils';
import { Descriptions, Tag } from 'antd';
import { useModel } from 'umi';
import TableNhanXet from '../../HoiDongKHCN/components/CapNhatKetQuaHop/TableNhanXet';
const { Item } = Descriptions;

const ThongTinXetDuyetDeTai = (props: { record: DeTaiKHCN.Record }) => {
  const { record } = props;
  const { typeXuLy } = useModel('detaikhcn');
  const labelStyle = {
    fontWeight: 'bold',
  };

  return (
    <>
      <Descriptions>
        <Item span={2} label={<span style={labelStyle}>Trạng thái xét duyệt</span>}>
          <b
            style={{
              color:
                MapKeyColorTrangThaiDeTaiQuanLyKhoaHoc?.[
                  record?.xetDuyetKhcnTemp?.trangThaiXetDuyetDangKy ||
                    record?.trangThaiXetDuyetDangKy
                ],
            }}
          >
            {record?.xetDuyetKhcnTemp?.trangThaiXetDuyetDangKy ||
              record?.trangThaiXetDuyetDangKy ||
              'Chưa có hội đồng xét duyệt'}
          </b>
        </Item>
        <Item span={1} label={<span style={labelStyle}>Trạng thái nộp xét duyệt</span>}>
          <b style={{ color: record?.lockXetDuyet ? '#28a745' : '#dc3545' }}>
            {record?.lockXetDuyet ? 'Đã nộp' : 'Chưa nộp'}
          </b>
        </Item>
        <Item span={3} label={<span style={labelStyle}>Ghi chú xét duyệt</span>}>
          {record?.xetDuyetKhcnTemp?.ketQuaXetDuyet?.commentHoiDong ||
            record?.xetDuyetKhcn?.commentHoiDong}
        </Item>
        <Item span={2} label={<span style={labelStyle}>Hội đồng</span>}>
          {record?.xetDuyetKhcn?.hoiDong?.ten}
        </Item>
        <Item span={1} label={<span style={{ fontWeight: 'bold' }}>Biên bản riêng</span>}>
          {record?.xetDuyetKhcn?.bienBanXetDuyetUrl?.map((item, indexChungChi) => (
            <>
              <a href={item} target="_blank" rel="noreferrer">
                <Tag color={Setting.primaryColor}>{`Xem tập tin ${indexChungChi + 1}  `}</Tag>
              </a>{' '}
            </>
          ))}
        </Item>
        <Item span={3} label={<span style={{ fontWeight: 'bold' }}>Kinh phí</span>}>
          {currencyFormat(
            record?.xetDuyetKhcnTemp?.ketQuaXetDuyet?.kinhPhi?.kinhPhi ||
              record?.xetDuyetKhcn?.kinhPhi?.kinhPhi,
          )}{' '}
          {record?.xetDuyetKhcnTemp?.ketQuaXetDuyet?.kinhPhi?.menhGia ||
            record?.xetDuyetKhcn?.kinhPhi?.menhGia}
        </Item>

        <Item
          span={3}
          label={<span style={{ fontWeight: 'bold' }}>Ghi chú xét duyệt sau hội đồng</span>}
        >
          {record?.xetDuyetKhcnTemp?.ketQuaXetDuyet?.comment || record?.xetDuyetKhcn?.comment}
        </Item>

        <Item span={3} label={<span style={{ fontWeight: 'bold' }}>Quyết định giao</span>}>
          {record?.urlQuyetDinhGiao ? (
            <a href={record?.urlQuyetDinhGiao} target="_blank" rel="noreferrer">
              <Tag color={Setting.primaryColor}>{'Xem tập tin'}</Tag>
            </a>
          ) : (
            'Chưa có'
          )}
        </Item>

        {/* <Item span={3} label={<span style={{ fontWeight: 'bold' }}>Ghi chú quyết định giao</span>}>
          {record?.xetDuyetKhcn?.commentQuyetDinhGiaoUrl}
        </Item> */}
      </Descriptions>
      {typeXuLy === EThaoTacDeTai.CAP_NHAT_KET_QUA_HOP && (
        <>
          <Descriptions>
            <Item
              span={3}
              label={<span style={{ fontWeight: 'bold' }}>Nhận xét của thành viên hội đồng</span>}
            >
              {' '}
            </Item>
          </Descriptions>
          <TableNhanXet phase={EPhaseDeTaiKHCN.XET_DUYET_DANG_KY} />
        </>
      )}
    </>
  );
};

export default ThongTinXetDuyetDeTai;
