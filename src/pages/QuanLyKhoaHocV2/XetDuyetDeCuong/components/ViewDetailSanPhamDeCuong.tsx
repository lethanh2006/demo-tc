import TagUrl from '@/components/TagUrl';
import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import { EDangSanPham, MapKeyDangSanPham } from '@/utils/constants';
import { Descriptions } from 'antd';
const { Item } = Descriptions;

const ViewDeTailSanPhamDeCuong = (props: { record: DeTaiKHCN.SanPhamDeCuong }) => {
  const { record } = props;
  return (
    <Descriptions column={{ xs: 2, sm: 2, md: 4, lg: 6, xl: 6, xxl: 6 }}>
      <Item label={<b>Tên sản phẩm</b>} span={6}>
        {record?.tenSanPham}
      </Item>
      <Item label={<b>Dạng sản phẩm</b>} span={6}>
        {MapKeyDangSanPham[record.dangSanPham]}
      </Item>

      <Item label={<b>Số lượng</b>} span={3}>
        {record.soLuong}
      </Item>
      <Item label={<b>Đơn vị tính</b>} span={3}>
        {record?.donViTinh}
      </Item>
      {record.dangSanPham === EDangSanPham.DANG_SAN_PHAM_I ? (
        <>
          <Item label={<b>Mức chất lượng cần đạt</b>} span={6}>
            {record?.mucChatLuongCanDatLoai1}
          </Item>
          <Item label={<b>Mức chất lượng tham khảo</b>} span={6}>
            {record?.mucChatLuongThamKhaoLoai1}
          </Item>
        </>
      ) : (
        <Item label={<b>Yêu cầu cụ thể cần đạt</b>} span={6}>
          {record?.yeuCauLoai23}
        </Item>
      )}
      <Item label={<b>Chú thích kết quả sản phẩm (nếu có)</b>} span={6}>
        {record?.chuThichKetQua}
      </Item>
      <Item label={<b>Chú thích yêu cầu đối với sản phẩm (nếu có)</b>} span={6}>
        {record?.chuThichYeuCau}
      </Item>
      <Item label={<b>Minh chứng</b>} span={3}>
        <TagUrl data={record.sanPhamUrl} />
      </Item>
    </Descriptions>
  );
};

export default ViewDeTailSanPhamDeCuong;
