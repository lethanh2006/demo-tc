import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import {
  EGiaiDoanKhaiBao,
  ELoaiCongTrinhKhoaHoc,
  ELoaiSach,
  ENgonNgu,
  EVaiTroSach,
} from '@/utils/constants';
import rules from '@/utils/rules';
import { Button, Card, Col, DatePicker, Form, Input, Modal, Row, Select, Spin } from 'antd';
import moment from 'moment';
import mm from 'moment-timezone';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import TableCongTrinhTrungTen from '../../components/TableCongTrinhTrungTen';
import TableMinhChung from '../../components/TableMinhChung';
import TableThanhVien from '../../components/TableThanhVien';
import TableChuongSach from './TableChuongSach';

mm.tz.setDefault('Asia/Ho_Chi_Minh');
const FormBienSoanSach = (props: { getData: any }) => {
  const [form] = Form.useForm();

  const {
    loading,
    record,
    setVisibleForm,
    edit,
    postKhaiBaoNCKHModel,
    postQuanLyKhoaHocModel,
    putKhaiBaoNCKHModel,
    putQuanLyKhoaHocModel,
    danhSachThanhVien,
    danhSachMucTu,
    danhSachMinhChung,
    setDanhSachThanhVien,
    setDanhSachMucTu,
    setDanhSachMinhChung,
    danhSachChuongSach,
    setDanhSachChuongSach,
    setVisibleCongTrinhTrung,
    setSearchKey,
    visibleCongTrinhTrung,
  } = useModel('khaibaonckh');

  const { searchCongTrinhTrungByTenModel, loading: loadingTrungTen } =
    useModel('congtrinhtrungten');

  const { record: recordDotKhaiBao, danhSach } = useModel('dotkhaibaokhcn');
  useEffect(() => {
    return () => {
      setDanhSachThanhVien([]);
      setDanhSachMinhChung([]);
      setDanhSachMucTu([]);
      setDanhSachChuongSach([]);
    };
  }, []);

  // const [checkTuXuatBan, setCheckTuXuatBan] = useState<boolean>(
  //   record?.khaiBaoNCKH?.isTuXuatBan ?? false,
  // );

  // const [trangThaiNghiemThu, setTrangThaiNghiemThu] = useState<boolean>(
  //   record?.khaiBaoNCKH?.trangThaiNghiemThu?.isNghiemThu ?? false,
  // );

  const [checkNxbUyTin, setCheckNxbUyTin] = useState<boolean | undefined>(
    record?.khaiBaoNCKH?.isNxbUyTin,
  );

  const [checkNxbQuocTe, setCheckNxbQuocTe] = useState<boolean>(
    record?.khaiBaoNCKH?.isNxbQuocTe ?? false,
  );

  // const [isNhaTruongDatHang, setIsNhaTruongDatHang] = useState<boolean>(
  //   record?.khaiBaoNCKH?.isNhaTruongDatHang ?? false,
  // );

  let loaiNXB = 'TRONG_NUOC';
  if (checkNxbQuocTe === true && checkNxbUyTin === true) {
    loaiNXB = 'QUOC_TE_UY_TIN';
  } else if (checkNxbQuocTe === true && checkNxbUyTin === false) {
    loaiNXB = 'QUOC_TE';
  }

  const handleForm = async (values: any, isTrung?: boolean) => {
    values.danhSachThanhVien = danhSachThanhVien?.map((item: KhaiBaoNCKH.ThanhVien) => ({
      ...item,
      nguoiKhaiBao: item?.nguoiKhaiBao?._id,
    }));
    values.mucTu = danhSachMucTu?.map((item: KhaiBaoNCKH.MucTu) => ({
      ...item,
      idTacGia: item?.idTacGia?._id,
    }));
    values.chuongSach = danhSachChuongSach.map((item) => ({
      ...item,
      danhSachDongTacGia: item?.danhSachDongTacGia?.map((ele: any) => {
        return typeof ele === 'string' ? ele : ele?._id;
      }),
    }));

    // values.isTuXuatBan = checkTuXuatBan;
    values.isNxbUyTin = checkNxbUyTin;
    values.isNxbQuocTe = checkNxbQuocTe;
    // values.isNhaTruongDatHang = isNhaTruongDatHang;
    values.soLuongThanhVien = danhSachThanhVien.length;
    const payloadPutQuanLyKhoaHoc = {
      ...record?.khaiBaoNCKH,
      ...values,
      danhMucNCKH: ELoaiCongTrinhKhoaHoc.GIAO_TRINH_SACH_CHUONG_SACH,
      khaiBaoNCKH: undefined,
    };
    Object.keys(payloadPutQuanLyKhoaHoc)?.map((key) => {
      if (payloadPutQuanLyKhoaHoc[key] === undefined) payloadPutQuanLyKhoaHoc[key] = null;
    });
    const responseCongTrinhKhoaHoc: KhaiBaoNCKH.QuanLyKhoaHoc = !edit
      ? await postQuanLyKhoaHocModel({
          ...values,
          danhMucNCKH: ELoaiCongTrinhKhoaHoc.GIAO_TRINH_SACH_CHUONG_SACH,
          khaiBaoNCKH: undefined,
        })
      : await putQuanLyKhoaHocModel(record?.khaiBaoNCKH?._id ?? '', payloadPutQuanLyKhoaHoc);
    if (responseCongTrinhKhoaHoc?._id) {
      const payloadKhaiBaoNCKH = {
        ...(values?.khaiBaoNCKH ?? {}),
        dotKhaiBao: values?.dotKhaiBao,
        minhChung: danhSachMinhChung,
        danhMucNCKH: ELoaiCongTrinhKhoaHoc.GIAO_TRINH_SACH_CHUONG_SACH,
        khaiBaoNCKH: responseCongTrinhKhoaHoc?._id,
        isTrung,
      };
      Object.keys(payloadKhaiBaoNCKH)?.map((key) => {
        if (!payloadKhaiBaoNCKH[key]) payloadKhaiBaoNCKH[key] = null;
      });
      if (!edit) postKhaiBaoNCKHModel(payloadKhaiBaoNCKH, props.getData);
      else {
        const isCaNhan = window.location.pathname.includes('canhan');
        putKhaiBaoNCKHModel(
          record?._id ?? '',
          { ...record, ...payloadKhaiBaoNCKH },
          isCaNhan,
          props.getData,
        );
      }
    }
  };

  return (
    <Card title="Bổ sung sách phục vụ đào tạo, sau đào tạo">
      <Spin spinning={loading}>
        <Form
          scrollToFirstError
          layout="vertical"
          onFinish={async (values) => {
            setSearchKey(values?.tenSanPhamNCKH);
            const danhSachCongTrinhTrung = await searchCongTrinhTrungByTenModel({
              ten: values?.tenSanPhamNCKH,
              danhMucNCKH: ELoaiCongTrinhKhoaHoc.GIAO_TRINH_SACH_CHUONG_SACH,
              id: record?.khaiBaoNCKH?._id,
            });
            if (danhSachCongTrinhTrung?.length) {
              setVisibleCongTrinhTrung(true);
              return;
            }

            await handleForm(values);
            setVisibleCongTrinhTrung(false);
          }}
          form={form}
        >
          <Row gutter={[10, 0]}>
            <Col md={12}>
              <Form.Item
                name={'dotKhaiBao'}
                label="Đợt khai báo"
                initialValue={record?.dotKhaiBao?._id || recordDotKhaiBao?._id}
                rules={[...rules.required]}
              >
                <Select
                  placeholder="Đợt khai báo"
                  options={danhSach?.map((item) => ({
                    label: item.tenDotKhaiBao,
                    value: item._id,
                  }))}
                />
              </Form.Item>
            </Col>
            <Col md={12}>
              <Form.Item
                name="giaiDoan"
                label="Giai đoạn viết sách"
                initialValue={record?.khaiBaoNCKH?.giaiDoan ?? EGiaiDoanKhaiBao.TRUOC_TS}
                rules={[...rules.required]}
              >
                <Select
                  placeholder="Giai đoạn viết sách"
                  options={Object.values(EGiaiDoanKhaiBao).map((item) => ({
                    label: item,
                    value: item,
                  }))}
                />
              </Form.Item>
            </Col>
            <Col md={24}>
              <Form.Item
                name="tenSanPhamNCKH"
                label="Tên sách"
                initialValue={record?.khaiBaoNCKH?.tenSanPhamNCKH}
                rules={[...rules.required, ...rules.text, ...rules.length(200)]}
              >
                <Input.TextArea rows={3} placeholder="Nhập tên sách" />
              </Form.Item>
            </Col>
            <Col md={12}>
              <Form.Item
                name="loaiSach"
                label="Loại sách"
                initialValue={record?.khaiBaoNCKH?.loaiSach}
                rules={[...rules.required]}
              >
                <Select placeholder="---Chọn loại sách---" style={{ width: '100%' }}>
                  {Object.values(ELoaiSach).map((book) => (
                    <Select.Option key={book} value={book}>
                      {book}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col md={12}>
              <Form.Item
                name="ngonNgu"
                label="Ngôn ngữ"
                initialValue={record?.khaiBaoNCKH?.ngonNgu ?? ENgonNgu.TV}
                rules={[...rules.required]}
              >
                <Select
                  placeholder="Chọn ngôn ngữ"
                  options={Object.values(ENgonNgu)?.map((item) => ({
                    label: item,
                    value: item,
                  }))}
                />
              </Form.Item>
            </Col>
            <Col md={12}>
              <Form.Item
                rules={[...rules.required]}
                label="Nhà xuất bản"
                name={['loaiNXB']}
                initialValue={loaiNXB}
              >
                <Select
                  onChange={(val) => {
                    let uyTin;
                    let quocTe = false;
                    if (val === 'TRONG_NUOC') {
                      quocTe = false;
                    } else if (val === 'QUOC_TE') {
                      quocTe = true;
                      uyTin = false;
                    } else {
                      quocTe = true;
                      uyTin = true;
                    }
                    setCheckNxbQuocTe(quocTe);
                    setCheckNxbUyTin(uyTin);
                  }}
                  placeholder="Nhà xuất bản"
                  options={[
                    { label: 'Nhà xuất bản trong nước', value: 'TRONG_NUOC' },
                    {
                      label: 'Nhà xuất bản quốc tế',
                      value: 'QUOC_TE',
                    },
                    {
                      label:
                        'Nhà xuất bản quốc tế có uy tín (thuộc danh mục NXB quốc tế có uy tín do Quỹ Nafosted công bố)',
                      value: 'QUOC_TE_UY_TIN',
                    },
                  ]}
                />
              </Form.Item>
            </Col>
            <Col md={12}>
              <Form.Item
                name={['tenNhaXb']}
                label="Tên nhà xuất bản"
                initialValue={record?.khaiBaoNCKH?.tenNhaXb}
                rules={[...rules.required, ...rules.text, ...rules.length(200)]}
              >
                <Input placeholder="Tên nhà xuất bản" />
              </Form.Item>
            </Col>
            <Col md={12}>
              <Form.Item
                name={['thoiGianXuatBan']}
                label="Năm xuất bản"
                initialValue={edit ? moment(record?.khaiBaoNCKH?.thoiGianXuatBan) : undefined}
                rules={[...rules.required]}
              >
                <DatePicker
                  picker="year"
                  format="YYYY"
                  placeholder="Chọn năm xuất bản"
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Col>
            <Col md={12}>
              <Form.Item
                name="isbn"
                label="Chỉ số ISBN"
                initialValue={record?.khaiBaoNCKH?.isbn}
                rules={[...rules.text, ...rules.length(100)]}
              >
                <Input placeholder="Chỉ số ISBN" />
              </Form.Item>
            </Col>
            <Col md={12}>
              <Form.Item
                name="soLuuChieu"
                label="Số lưu chiểu"
                initialValue={record?.khaiBaoNCKH?.soLuuChieu}
                rules={[...rules.text, ...rules.length(100)]}
              >
                <Input placeholder="Số lưu chiểu" />
              </Form.Item>
            </Col>
            <Col md={12}>
              <Form.Item
                name={['soVanBanXacNhanSuDungSach']}
                label="Số văn bản xác nhận sử dụng sách"
                initialValue={record?.khaiBaoNCKH?.soVanBanXacNhanSuDungSach}
                rules={[...rules.required, ...rules.text, ...rules.length(200)]}
              >
                <Input placeholder="Số văn bản xác nhận sử dụng sách" />
              </Form.Item>
            </Col>
            {!edit ? (
              <Col md={24}>
                <Form.Item
                  name="vaiTroKhcn"
                  label="Vai trò"
                  initialValue={record?.khaiBaoNCKH?.vaiTroKhcn ?? EVaiTroSach.CB}
                  rules={[...rules.required]}
                >
                  <Select
                    placeholder="Chọn vai trò"
                    options={[EVaiTroSach.CB, EVaiTroSach.CTV].map((item) => ({
                      value: item,
                      label: item,
                    }))}
                  />
                </Form.Item>
              </Col>
            ) : null}

            {/* <Col xs={24} md={12}>
              <Form.Item
                name={['isTuXuatBan']}
                initialValue={record?.khaiBaoNCKH?.isTuXuatBan}
                
              >
                <Checkbox
                  checked={checkTuXuatBan}
                  onChange={(e) => setCheckTuXuatBan(e.target.checked)}
                />{' '}
                Sách do tác giả tự bỏ kinh phí xuất bản
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item
                name={['isNhaTruongDatHang']}
                initialValue={record?.khaiBaoNCKH?.isNhaTruongDatHang}
                
              >
                <Checkbox
                  checked={isNhaTruongDatHang}
                  onChange={(e) => setIsNhaTruongDatHang(e.target.checked)}
                />{' '}
                Sách/giáo trình do nhà trường đặt hàng
              </Form.Item>
            </Col> */}

            <Col span={24}>
              <Form.Item
                name={['url']}
                label="Đường dẫn sách"
                initialValue={record?.khaiBaoNCKH?.url}
                rules={[...rules.text, ...rules.length(300)]}
              >
                <Input placeholder="Đường dẫn sách" />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item label="Danh sách tác giả">
                <TableThanhVien
                  mode="edit"
                  type={ELoaiCongTrinhKhoaHoc.GIAO_TRINH_SACH_CHUONG_SACH}
                  listVaiTro={EVaiTroSach}
                  addNewButton="Thêm tác giả"
                />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="Danh sách chương sách">
                <TableChuongSach mode="edit" />
              </Form.Item>
            </Col>
            {/* {isNhaTruongDatHang && (
              <>
                <Col xs={24} md={16}>
                  <Form.Item
                    name={['trangThaiNghiemThu', 'isNghiemThu']}
                    label="Trạng thái"
                    initialValue={record?.khaiBaoNCKH?.trangThaiNghiemThu?.isNghiemThu ?? false}
                    rules={[...rules.required]}
                    
                  >
                    <Radio.Group
                      onChange={(e) => {
                        setTrangThaiNghiemThu(e.target.value);
                      }}
                      options={[
                        { label: 'Đang thực hiện', value: false },
                        { label: 'Đã nghiệm thu', value: true },
                      ]}
                    />
                  </Form.Item>
                </Col>
                {trangThaiNghiemThu === true && (
                  <>
                    <Col span={24}>
                      <Form.Item label="Trạng thái nghiệm thu">
                        <TableTrangThaiNghiemThu mode="edit" />
                      </Form.Item>
                    </Col>
                  </>
                )}
              </>
            )} */}
            <Col span={24}>
              <Form.Item label="Minh chứng">
                <TableMinhChung
                  mode="edit"
                  footer="Minh chứng có thể là: trang bìa, tên sách, mục lục; sách có số lưu chiểu: trang đầu, cuối..."
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
            <Button
              loading={loading || loadingTrungTen}
              style={{ marginRight: 8 }}
              htmlType="submit"
              type="primary"
            >
              Lưu
            </Button>
            <Button onClick={() => setVisibleForm(false)}>Đóng</Button>
          </Form.Item>
        </Form>
        <Modal
          width={1000}
          destroyOnClose
          bodyStyle={{ padding: 0 }}
          open={visibleCongTrinhTrung}
          footer={
            <div>
              <Button
                onClick={() => {
                  setVisibleCongTrinhTrung(false);
                }}
              >
                Quay lại khai báo
              </Button>
              <Button
                onClick={() => {
                  setVisibleCongTrinhTrung(false);
                  setVisibleForm(false);
                }}
                type="primary"
              >
                {' '}
                Hủy
              </Button>
              <Button
                type="primary"
                onClick={async () => {
                  const values = await form.validateFields();
                  await handleForm(values, true);
                  setVisibleCongTrinhTrung(false);
                }}
              >
                Tiếp tục
              </Button>
            </div>
          }
        >
          <TableCongTrinhTrungTen danhMucNCKH={ELoaiCongTrinhKhoaHoc.GIAO_TRINH_SACH_CHUONG_SACH} />
        </Modal>
      </Spin>
    </Card>
  );
};

export default FormBienSoanSach;
