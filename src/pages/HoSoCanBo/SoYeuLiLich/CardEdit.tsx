import MyDatePicker from '@/components/MyDatePicker';
import {
  AHocHam,
  ATrinhDoChuyenMon,
  ATrinhDoLyLuanChinhTri,
  ATrinhDoQuanLyNhaNuoc,
} from '@/utils/constants';
import rules from '@/utils/rules';
import { Col, Form, Input, InputNumber, Row, Select, Spin, Tabs } from 'antd';
import type { Moment } from 'moment';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import UploadAvatar from './components/UploadAvatar';
import DacDiemLichSu from './DacDiemLichSu';
import DaoTaoBoiDuong from './DaoTaoBoiDuong';
import DienBienLuong from './DienBienLuong';
import NhanXetDanhGia from './NhanXetDanhGia';
import QuanHeGiaDinh from './QuanHeGiaDinh';
import QuaTrinhCongTac from './QuaTrinhCongTac';
import './components/styles.less';

const CardEdit = () => {
  const {
    record,
    nhanSuDraft,
    nhanSuDraftList,
    loading,
    editing,
    form,
    setEditing,
    getDetailNhanSuModel,
  } = useModel('hosocanbo');
  const { danhSachDanToc, danhSachTonGiao, getAllDanToc, getAllTonGiao } =
    useModel('dantoctongiaoodoo');
  const [tabKey, setTabKey] = useState<string>();
  const [ngaySinh, setNgaySinh] = useState<Moment>(moment());
  const [ngayVaoDang, setNgayVaoDang] = useState<Moment>(moment());
  const [ngayNhapNgu, setNgayNhapNgu] = useState<Moment>(moment());
  const sourceFormat = 'YYYY-MM-DD';
  const isInitDraft = nhanSuDraftList?.length && nhanSuDraftList.length <= 2;

  const fetchData = async () => {
    if (nhanSuDraft) await getDetailNhanSuModel(nhanSuDraft.id);
  };

  const fetchInit = async () => {
    if (!danhSachDanToc.length) getAllDanToc();
    if (!danhSachTonGiao.length) getAllTonGiao();
  };

  useEffect(() => {
    fetchData();
    setEditing(false);
  }, [nhanSuDraft?.id]);

  useEffect(() => {
    form.resetFields();
    if (record && record.dan_toc && Array.isArray(record?.dan_toc))
      record.dan_toc = record?.dan_toc[0];
    if (record && record.ton_giao && Array.isArray(record?.ton_giao))
      record.ton_giao = record?.ton_giao[0];
    form.setFieldsValue(record);
    setNgaySinh(moment(record?.ngay_sinh));
    setNgayVaoDang(moment(record?.ngay_vao_dang));
    setNgayNhapNgu(moment(record?.ngay_nhap_ngu));
  }, [record?.id]);

  useEffect(() => {
    fetchInit();
  }, []);

  return (
    <Form layout="vertical" form={form} disabled={!editing}>
      <Row gutter={[12, 12]} style={{ marginBottom: 24 }}>
        <Col span={24}>
          <div style={{ textAlign: 'right', fontStyle: 'italic', fontSize: 11 }}>
            Mẫu HS02-VC/BNV ban hành kèm theo Thông tư số 07/2019/TT-BNV ngày 01/6/2019 của Bộ
            trưởng Bộ Nội vụ
          </div>
        </Col>
        <Col span={24} md={12}>
          <Form.Item
            label="Cơ quan quản lý viên chức"
            name="co_quan_don_vi_quan_ly_cbcc"
            style={{ marginBottom: 0 }}
          >
            <Input disabled />
          </Form.Item>
        </Col>
        <Col span={24} md={12}>
          <Form.Item label="Số hiệu viên chức" name="ma_dinh_danh" style={{ marginBottom: 0 }}>
            <Input disabled />
          </Form.Item>
        </Col>

        <Col span={24}>
          <Form.Item
            label="Đơn vị sử dụng viên chức"
            name="co_quan_don_vi_su_dung_cbcc"
            style={{ marginBottom: 0 }}
          >
            <Input disabled />
          </Form.Item>
        </Col>
        <Col span={24}>
          <h1 style={{ textAlign: 'center', fontWeight: 'bold', marginTop: 24 }}>
            SƠ YẾU LÝ LỊCH VIÊN CHỨC
          </h1>
        </Col>
      </Row>

      <Spin spinning={loading}>
        <Row gutter={[12, 0]}>
          <Col span={24} md={6} className="avatar-upload">
            <Form.Item label="" name="anh">
              <UploadAvatar />
            </Form.Item>
          </Col>

          <Col span={24} md={18}>
            <Row gutter={[12, 0]}>
              <Col span={24} md={12}>
                <Form.Item label="1. Họ và tên khai sinh" name="name" rules={[...rules.required]}>
                  <Input />
                </Form.Item>
              </Col>
              <Col span={24} md={12}>
                <Form.Item label="2. Tên gọi khác (nếu có)" name="ten_khac">
                  <Input />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item label="3. Ngày sinh" name="ngay_sinh" rules={[...rules.required]}>
                  <MyDatePicker
                    format="DD/MM/YYYY"
                    sourceFormat={sourceFormat}
                    disabled={!editing}
                    onChange={(dateInSourceFormat) =>
                      setNgaySinh(moment(dateInSourceFormat, sourceFormat))
                    }
                    disabledDate={(current) => current && current > moment().startOf('day')}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Giới tính" name="gioi_tinh" rules={[...rules.required]}>
                  <Select
                    options={['Nam', 'Nữ', 'Khác'].map((item, index) => ({
                      key: index,
                      value: index.toString(),
                      label: item,
                    }))}
                  />
                </Form.Item>
              </Col>
            </Row>
          </Col>

          <Col span={24} md={12}>
            <Form.Item
              label="4. Nơi sinh: Xã/Phường"
              name="noi_sinh_xa"
              rules={[...rules.required]}
            >
              <Input />
            </Form.Item>
          </Col>
          <Col span={12} md={6}>
            <Form.Item label="Huyện/Quận" name="noi_sinh_huyen" rules={[...rules.required]}>
              <Input />
            </Form.Item>
          </Col>
          <Col span={12} md={6}>
            <Form.Item label="Tỉnh/TP" name="noi_sinh_tinh" rules={[...rules.required]}>
              <Input />
            </Form.Item>
          </Col>

          <Col span={24} md={12}>
            <Form.Item
              label="5. Quê quán: Xã/Phường"
              name="que_quan_xa"
              rules={[...rules.required]}
            >
              <Input />
            </Form.Item>
          </Col>
          <Col span={12} md={6}>
            <Form.Item label="Huyện/Quận" name="que_quan_huyen" rules={[...rules.required]}>
              <Input />
            </Form.Item>
          </Col>
          <Col span={12} md={6}>
            <Form.Item label="Tỉnh/TP" name="que_quan_tinh" rules={[...rules.required]}>
              <Input />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item label="6. Dân tộc" name="dan_toc" rules={[...rules.required]}>
              <Select
                options={danhSachDanToc.map((dt) => ({
                  key: dt.id,
                  value: dt.id,
                  label: dt.ten_dan_toc,
                }))}
                showSearch
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="7. Tôn giáo" name="ton_giao" rules={[...rules.required]}>
              <Select
                options={danhSachTonGiao.map((dt) => ({
                  key: dt.id,
                  value: dt.id,
                  label: dt.ten_ton_giao,
                }))}
                showSearch
              />
            </Form.Item>
          </Col>

          <Col span={24} md={12}>
            <Form.Item
              label="8. Nơi đăng ký hộ khẩu thường trú"
              name="noi_dang_ky_ho_khau_thuong_tru"
              tooltip="(Số nhà, đường phố, thành phố: xóm, thôn, xã, huyện, tỉnh)"
            >
              <Input />
            </Form.Item>
          </Col>

          <Col span={24} md={12}>
            <Form.Item
              label="9. Nơi ở hiện nay"
              name="noi_o_hien_nay"
              tooltip="(Số nhà, đường phố, thành phố: xóm, thôn, xã, huyện, tỉnh)"
            >
              <Input />
            </Form.Item>
          </Col>

          <Col span={12} xxl={6}>
            <Form.Item label="10. Nghề nghiệp khi được tuyển dụng" name="nghe_nghiep">
              <Input />
            </Form.Item>
          </Col>
          <Col span={12} xxl={6}>
            <Form.Item label="11. Ngày tuyển dụng" name="ngay_tuyen_dung">
              <MyDatePicker
                format="DD/MM/YYYY"
                sourceFormat="YYYY-MM-DD"
                disabled={!editing}
                disabledDate={(current) =>
                  current && (current > moment().startOf('day') || current < ngaySinh)
                }
              />
            </Form.Item>
          </Col>
          <Col span={24} xxl={12}>
            <Form.Item label="Cơ quan, đơn vị tuyển dụng" name="co_quan_tuyen_dung">
              <Input />
            </Form.Item>
          </Col>

          <Col span={24} md={12}>
            <Form.Item
              label="12.1 Chức danh (chức vụ) công tác hiện tại"
              name="chuc_vu_hien_tai"
              tooltip="(Về chính quyền hoặc Đảng, đoàn thể)"
            >
              <Input />
            </Form.Item>
          </Col>
          <Col span={24} md={12}>
            <Form.Item
              label="12.2 Chức danh (chức vụ) kiêm nhiệm"
              name="chuc_vu_kiem_nhiem"
              tooltip="(Về chính quyền hoặc Đảng, đoàn thể)"
            >
              <Input />
            </Form.Item>
          </Col>

          <Col span={24} md={12}>
            <Form.Item label="13. Công việc chính được giao" name="cong_viec_chinh_duoc_giao">
              <Input />
            </Form.Item>
          </Col>
          <Col span={16} md={8}>
            <Form.Item label="14. Chức danh nghề nghiệp viên chức" name="ngach_cong_chuc">
              <Input />
            </Form.Item>
          </Col>
          <Col span={8} md={4}>
            <Form.Item label="Mã số" name="ngach_cong_chuc_ma_ngach">
              <Input />
            </Form.Item>
          </Col>

          <Col span={12} md={3}>
            <Form.Item label="Bậc lương" name="ngach_cong_chuc_bac_luong">
              <InputNumber style={{ width: '100%' }} disabled />
            </Form.Item>
          </Col>
          <Col span={12} md={3}>
            <Form.Item label="Hệ số" name="ngach_cong_chuc_he_so">
              <InputNumber style={{ width: '100%' }} disabled />
            </Form.Item>
          </Col>
          <Col span={24} md={6}>
            <Form.Item label="Ngày hưởng" name="ngach_cong_chuc_ngay_huong">
              <MyDatePicker format="DD/MM/YYYY" sourceFormat="YYYY-MM-DD" disabled />
            </Form.Item>
          </Col>
          <Col span={12} md={6}>
            <Form.Item label="Phụ cấp chức danh" name="ngach_cong_chuc_phu_cap_chuc_vu">
              <Input disabled />
            </Form.Item>
          </Col>
          <Col span={12} md={6}>
            <Form.Item label="Phụ cấp khác" name="ngach_cong_chuc_phu_cap_khac">
              <Input disabled />
            </Form.Item>
          </Col>

          <Col span={12} md={6}>
            <Form.Item
              label="15.1 Trình độ giáo dục phổ thông"
              name="trinh_do_giao_duc_pho_thong"
              tooltip="Đã tốt nghiệp lớp mấy/thuộc hệ nào"
            >
              <Input />
            </Form.Item>
          </Col>
          <Col span={12} md={6}>
            <Form.Item
              label="15.2 Trình độ chuyên môn cao nhất"
              name="trinh_do_chuyen_mon_cao_nhat"
              // tooltip="TSKH, TS, Th.s, cử nhân, kỹ sư, cao đẳng, trung cấp, sơ cấp, chuyên ngành"
            >
              <Select
                allowClear
                options={ATrinhDoChuyenMon.map((item, index) => ({
                  key: index,
                  value: item,
                  label: item,
                }))}
              />
            </Form.Item>
          </Col>
          <Col span={12} md={6}>
            <Form.Item
              label="15.3 Lý luận chính trị"
              name="trinh_do_ly_luan_chinh_tri"
              // tooltip="Cử nhân, cao cấp, trung cấp, sơ cấp"
            >
              <Select
                allowClear
                options={ATrinhDoLyLuanChinhTri.map((item, index) => ({
                  key: index,
                  value: item,
                  label: item,
                }))}
              />
            </Form.Item>
          </Col>
          <Col span={12} md={6}>
            <Form.Item
              label="15.4 Quản lý nhà nước"
              name="trinh_do_quan_ly_nha_nuoc"
              // tooltip="Chuyên viên cao cấp, chuyên viên chính, chuyên viên, cán sự"
            >
              <Select
                allowClear
                options={ATrinhDoQuanLyNhaNuoc.map((item, index) => ({
                  key: index,
                  value: item,
                  label: item,
                }))}
              />
            </Form.Item>
          </Col>
          <Col span={24} md={12}>
            <Form.Item
              label="15.5 Trình độ nghiệp vụ theo chuyên ngành"
              name="trinh_do_nghiep_vu_theo_chuyen_nganh"
            >
              <Input />
            </Form.Item>
          </Col>
          <Col span={12} md={6}>
            <Form.Item
              label="15.6 Ngoại ngữ"
              name="trinh_do_ngoai_ngu"
              tooltip="Tên ngoại ngữ + Trình độ: TS, Ths, Đại học, Bậc 1 đến bậc 6"
            >
              <Input />
            </Form.Item>
          </Col>
          <Col span={12} md={6}>
            <Form.Item
              label="15.7 Tin học"
              name="trinh_do_tin_hoc"
              tooltip="Trình độ: TS, Ths, ĐH, Kỹ năng 01 đến Kỹ năng 15"
            >
              <Input />
            </Form.Item>
          </Col>

          <Col span={12} md={6}>
            <Form.Item label="16. Ngày vào Đảng Cộng sản Việt Nam" name="ngay_vao_dang">
              <MyDatePicker
                format="DD/MM/YYYY"
                sourceFormat="YYYY-MM-DD"
                disabled={!editing}
                onChange={(dateInSourceFormat) =>
                  setNgayVaoDang(moment(dateInSourceFormat, sourceFormat))
                }
                disabledDate={(current) =>
                  current && (current > moment().startOf('day') || current < ngaySinh)
                }
              />
            </Form.Item>
          </Col>
          <Col span={12} md={6}>
            <Form.Item label="Ngày chính thức" name="ngay_chinh_thuc_vao_dang">
              <MyDatePicker
                format="DD/MM/YYYY"
                sourceFormat="YYYY-MM-DD"
                disabled={!editing}
                disabledDate={(current) =>
                  current && (current > moment().startOf('day') || current < ngayVaoDang)
                }
              />
            </Form.Item>
          </Col>
          <Col span={24} md={12}>
            <Form.Item
              label="17. Tham gia tổ chức chính trị - xã hội"
              name="ngay_tham_gia_to_chuc_ttxh"
              tooltip="Ngày tham giam tổ chức: Đoàn, Hội... và làm việc gì trong tổ chức đó"
            >
              <Input />
            </Form.Item>
          </Col>

          <Col span={12} md={6}>
            <Form.Item label="18. Ngày nhập ngũ" name="ngay_nhap_ngu">
              <MyDatePicker
                format="DD/MM/YYYY"
                sourceFormat="YYYY-MM-DD"
                disabled={!editing}
                onChange={(dateInSourceFormat) =>
                  setNgayNhapNgu(moment(dateInSourceFormat, sourceFormat))
                }
                disabledDate={(current) =>
                  current && (current > moment().startOf('day') || current < ngaySinh)
                }
              />
            </Form.Item>
          </Col>
          <Col span={12} md={6}>
            <Form.Item label="Ngày xuất ngũ" name="ngay_xuat_ngu">
              <MyDatePicker
                format="DD/MM/YYYY"
                sourceFormat="YYYY-MM-DD"
                disabled={!editing}
                disabledDate={(current) =>
                  current && (current > moment().startOf('day') || current < ngayNhapNgu)
                }
              />
            </Form.Item>
          </Col>
          <Col span={24} md={12}>
            <Form.Item label="Quân hàm cao nhất" name="quan_ham_cao_nhat">
              <Input />
            </Form.Item>
          </Col>

          <Col span={24} md={12}>
            <Form.Item
              label="19.1 Danh hiệu được phong tặng cao nhất"
              name="danh_hieu_duoc_phong_tang_cao_nhat"
              tooltip="Anh hùng lao động, anh hùng lực lượng vũ trang, nhà giáo, thầy thuốc, nghệ sĩ nhân dân ưu tú,..."
            >
              <Input />
            </Form.Item>
          </Col>
          <Col span={16} md={8}>
            <Form.Item
              label="19.2 Học hàm được phong"
              name="hoc_ham_duoc_phong"
              // tooltip="Giáo sư, Phó giáo sư"
            >
              <Select
                allowClear
                options={AHocHam.map((item, index) => ({
                  key: index,
                  value: item,
                  label: item,
                }))}
              />
            </Form.Item>
          </Col>
          <Col span={8} md={4}>
            <Form.Item
              label="Năm được phong"
              name="nam_duoc_phong"
              rules={[...rules.number(3000, 1950)]}
            >
              <Input />
            </Form.Item>
          </Col>

          <Col span={24}>
            <Form.Item label="20. Sở trường công tác" name="so_truong_cong_tac">
              <Input />
            </Form.Item>
          </Col>
          <Col span={24} md={12}>
            <Form.Item
              label="21. Khen thưởng"
              name="khen_thuong"
              tooltip="Hình thức cao nhất, năm nào?"
            >
              <Input />
            </Form.Item>
          </Col>
          <Col span={24} md={12}>
            <Form.Item
              label="22. Kỷ luật"
              name="ky_luat"
              tooltip="Về Đảng, chính quyền, đoàn thể? Hình thức cao nhất, năm nào?"
            >
              <Input />
            </Form.Item>
          </Col>

          <Col span={12} md={6}>
            <Form.Item label="23. Tình trạng sức khỏe" name="tinh_trang_suc_khoe">
              <Input />
            </Form.Item>
          </Col>
          <Col span={12} md={6}>
            <Form.Item label="Chiều cao" name="chieu_cao">
              <InputNumber
                formatter={(value) => `${value} cm`}
                parser={(value) => value!.replace(' cm', '')}
                style={{ width: '100%' }}
              />
            </Form.Item>
          </Col>
          <Col span={12} md={6}>
            <Form.Item label="Cân nặng" name="can_nang">
              <InputNumber
                formatter={(value) => `${value} kg`}
                parser={(value) => value!.replace(' kg', '')}
                style={{ width: '100%' }}
              />
            </Form.Item>
          </Col>
          <Col span={12} md={6}>
            <Form.Item label="Nhóm máu" name="nhom_mau">
              <Input />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item label="24. Là thương binh hạng" name="la_thuong_binh_hang">
              <Input />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="Là con gia đình chính sách"
              name="la_con_gia_dinh_chinh_sach"
              tooltip="Con thương binh, con liệt sĩ, người nhiễm chất độc da cam, Đioxin"
            >
              <Input />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item
              label="25. Số CMND/CCCD"
              name="cmnd_cccd"
              rules={[...rules.required, ...rules.CMND]}
            >
              <Input />
            </Form.Item>
          </Col>
          <Col span={12} md={6}>
            <Form.Item label="Ngày cấp" name="ngay_cap_cmnd_cccd">
              <MyDatePicker
                format="DD/MM/YYYY"
                sourceFormat="YYYY-MM-DD"
                disabled={!editing}
                disabledDate={(current) =>
                  current && (current > moment().startOf('day') || current < ngaySinh)
                }
              />
            </Form.Item>
          </Col>
          <Col span={12} md={6}>
            <Form.Item label="26. Số BHXH" name="so_so_bhxh">
              <Input />
            </Form.Item>
          </Col>
        </Row>
      </Spin>
      <Tabs
        activeKey={tabKey}
        onChange={(activeKey) => setTabKey(activeKey)}
        moreIcon={false}
        className="scroll-custom"
      >
        <Tabs.TabPane key="27" tab="27. Đào tạo, bồi dưỡng">
          <DaoTaoBoiDuong />
        </Tabs.TabPane>
        <Tabs.TabPane key="28" tab="28. Quá trình công tác">
          <QuaTrinhCongTac edit={isInitDraft} />
        </Tabs.TabPane>
        <Tabs.TabPane key="29" tab="29. Đặc điểm lịch sử">
          <DacDiemLichSu />
        </Tabs.TabPane>
        <Tabs.TabPane key="30" tab="30. Quan hệ gia đình">
          <QuanHeGiaDinh />
        </Tabs.TabPane>
        <Tabs.TabPane key="31" tab="31. Diễn biến lương">
          <DienBienLuong />
        </Tabs.TabPane>
        <Tabs.TabPane key="32" tab="32. Nhận xét, đánh giá">
          <NhanXetDanhGia />
        </Tabs.TabPane>
      </Tabs>
    </Form>
  );
};

export default CardEdit;
