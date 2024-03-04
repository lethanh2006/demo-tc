import {Button, Card, Col, Divider, Form, Input, Row} from "antd";
import {useEffect} from "react";
import {resetFieldsForm} from "@/utils/utils";
import {useModel} from "umi";

const FormBangLuong = () => {
  const {visibleForm,setVisibleForm,record,edit,isView}=useModel('bangluong.bangluong')
  const luongCoBan = 1490000;
  const [form] = Form.useForm();

  const luongNganh = Form.useWatch('luongNgach', form);
  const pcChucVu = Form.useWatch('pcChucVu', form);
  const pcTrachNhiem = Form.useWatch('pcTrachNhiem', form);
  const pcThamNien = Form.useWatch('pcThamNien', form);
  const pcDangUy = Form.useWatch('pcDangUy', form);
  const pcUuDai = Form.useWatch('pcUuDai', form);
  const pcDocHai = Form.useWatch('pcDocHai', form);

  const tienLuongNgach = Form.useWatch('tienLuongNgach', form);
  const tienPcChucVu = Form.useWatch('tienPcChucVu', form);
  const tienPcTrachNhiem = Form.useWatch('tienPcTrachNhiem', form);
  const tienPcThamNien = Form.useWatch('tienPcThamNien', form);
  const tienPcDangUy = Form.useWatch('tienPcDangUy', form);
  const tienPcUuDai = Form.useWatch('tienPcUuDai', form);
  const tienPcDocHai = Form.useWatch('tienPcDocHai', form);

  const onFinish = async (value: any) => {
    try {

    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    if (luongNganh) form.setFieldsValue({ tienLuongNgach: luongNganh * luongCoBan });
    if (pcChucVu) form.setFieldsValue({ tienPcChucVu: pcChucVu * luongCoBan });
    if (pcTrachNhiem) form.setFieldsValue({ tienPcTrachNhiem: pcTrachNhiem * luongCoBan });
    if (pcThamNien) form.setFieldsValue({ tienPcThamNien: pcThamNien * luongCoBan });
    if (pcDangUy) form.setFieldsValue({ tienPcDangUy: pcDangUy * luongCoBan });
    if (pcUuDai) form.setFieldsValue({ tienPcUuDai: pcUuDai * luongCoBan });
    if (pcDocHai) form.setFieldsValue({ tienPcDocHai: pcDocHai * luongCoBan });
  }, [luongNganh, pcChucVu, pcThamNien, pcTrachNhiem, pcDangUy, pcUuDai, pcDocHai]);
  useEffect(() => {
    form.setFieldsValue({
      tongThuNhap:
        (tienLuongNgach ?? 0) +
        (tienPcChucVu ?? 0) +
        (tienPcTrachNhiem ?? 0) +
        (tienPcThamNien ?? 0) +
        (tienPcDangUy ?? 0) +
        (tienPcUuDai ?? 0) +
        (tienPcDocHai ?? 0),
    });
    form.setFieldsValue({
      tongKhauTruBH: (tienLuongNgach + tienPcChucVu + tienPcThamNien) * 0.05,
    });
  }, [tienLuongNgach, tienPcDocHai, tienPcUuDai, tienPcTrachNhiem, tienPcChucVu, tienPcDangUy, tienPcThamNien]);
  useEffect(() => {
    if (!visibleForm) resetFieldsForm(form);
    else if (record) form.setFieldsValue({ ...record });
  }, [record, visibleForm]);
  return(
    <>
      <Card title={'Bảng lương'}>
        <Form onFinish={onFinish} id={'FormLuongTheoNgach'}>
          <Row gutter={[12, 0]}>
            <Col span={12} sm={24}>
              <Form.Item name={'maCanBo'} label={'Mã cán bộ'}>
                <Input placeholder={'Mã cán bộ'} />
              </Form.Item>
            </Col>
            <Col span={12} sm={24}>
              <Form.Item name={'hoVaTen'} label={'Họ và tên'}>
                <Input placeholder={'Họ và tên'} />
              </Form.Item>
            </Col>
            <Col span={12} sm={24}>
              <Form.Item name={'donVi'} label={'Đơn vị'}>
                <Input placeholder={'Đơn vị'} />
              </Form.Item>
            </Col>
          </Row>
          <Divider>Tài khoản ngân hàng</Divider>
          <Row gutter={[12,0]}>
            <Col span={12} sm={24}>
              <Form.Item name={'mucLuongNgay'} label={'Số tài khoản người hưởng'}>
                <Input placeholder={'Mức lương ngày'} />
              </Form.Item>
            </Col>
            <Col span={12} sm={24}>
              <Form.Item name={'mucLuongGio'} label={'Tên ngân hàng'}>
                <Input placeholder={'Mức lương giờ'} />
              </Form.Item>
            </Col>
            <Col span={12} sm={24}>
              <Form.Item name={'tongSo'} label={'Tổng số (1=2+3+4+5+6+7+8+9)'}>
                <Input placeholder={'Mức lương giờ'} />
              </Form.Item>
            </Col>
            <Col span={12} sm={24}>
              <Form.Item name={'mucLuongGio'} label={'Lương và phụ cấp theo lương (2=3+6)'}>
                <Input placeholder={'Mức lương giờ'} />
              </Form.Item>
            </Col>
            <Col span={12} sm={24}>
              <Form.Item name={'mucLuongGio'} label={'Lương và phụ cấp theo lương (3)'}>
                <Input placeholder={'Mức lương giờ'} />
              </Form.Item>
            </Col>
            <Col span={12} sm={24}>
              <Form.Item name={'mucLuongGio'} label={'Tiền công lao động theo hợp đồng (4)'}>
                <Input placeholder={'Mức lương giờ'} />
              </Form.Item>
            </Col>
            <Col span={12} sm={24}>
              <Form.Item name={'mucLuongGio'} label={'Tiền thưởng (5)'}>
                <Input placeholder={'Mức lương giờ'} />
              </Form.Item>
            </Col>
            <Col span={12} sm={24}>
              <Form.Item name={'mucLuongGio'} label={'Tiền thưởng/Làm thêm giờ (6)'}>
                <Input placeholder={'Mức lương giờ'} />
              </Form.Item>
            </Col>
            <Col span={12} sm={24}>
              <Form.Item name={'mucLuongGio'} label={'Tiền PC và trợ cấp khác (7)'}>
                <Input placeholder={'Mức lương giờ'} />
              </Form.Item>
            </Col>
            <Col span={12} sm={24}>
              <Form.Item name={'mucLuongGio'} label={'Tiền khoán (8)'}>
                <Input placeholder={'Mức lương giờ'} />
              </Form.Item>
            </Col>
            <Col span={12} sm={24}>
              <Form.Item name={'mucLuongGio'} label={'Tiền học bổng (9)'}>
                <Input placeholder={'Mức lương giờ'} />
              </Form.Item>
            </Col>
          </Row>
        </Form>
        <div style={{ textAlign: 'center', marginTop: 24 }}>
          {!isView && (
            <Button form='FormLuongTheoNgach' style={{ marginRight: 8 }} htmlType='submit' type='primary'>
              {!edit ? 'Thêm mới ' : 'Lưu lại'}
            </Button>
          )}
          <Button
            onClick={() => {
              setVisibleForm(false);
              resetFieldsForm(form);
            }}
          >
            Đóng
          </Button>
        </div>
      </Card>
    </>
  )
}
export default FormBangLuong;
