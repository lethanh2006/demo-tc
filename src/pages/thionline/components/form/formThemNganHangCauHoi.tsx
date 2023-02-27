import { Input, Card, Col, Row, Select, Form, Button, Spin, message } from 'antd';
import { GridContent } from '@ant-design/pro-layout';
import { ReactNode, useEffect, useRef } from 'react';
import { useModel } from '@@/plugin-model/useModel';
import { FolderAddOutlined, PlusOutlined } from '@ant-design/icons';
import DragAndDrop from '@/pages/thionline/components/form/dragAndDrop';
import {
  DanhSachCauHoi,
  NoiDung,
  resDataCreateCauHoi,
  resDataUpdateCauHoi,
} from '@/models/nganhangcauhoi';
import View from '@/pages/thionline/components/form/view/view';
import rules from '@/utils/rules';
import { history } from 'umi';
export enum EMucDoKhoCauHoiNganHang {
  DE = 'Dễ',
  TRUNG_BINH = 'Trung bình',
  KHO = 'Khó',
  RAT_KHO = 'Rất khó',
}
interface IProps {
  loaiDeThi: string;
  isEdit: boolean;
  dataEdit?: Record<string, any>;
  inTime?: boolean;
}
const FormThemNganHangCauHoi = (props: IProps) => {
  const view = false; // view = true thi xem ket qua, = false thi xem bieu mau mình tạo
  const inTime = props.inTime; // co trong thoi gian khao sat khong, neu = true => trong thoi gian khao sat
  let ketQua;
  if (view) {
    // nếu view = true thì form sẽ hiển thị kết quả khảo sát
    ketQua = [];
  }
  const { listKhoiKienThucTheoMon, getKhoiKienThucByIdData } = useModel('khoikienthuc');
  const {
    setShowDrawerForm,
    setDanhSachCauHoi,
    danhSachCauHoi,
    createCauHoiModel,
    maMonHoc,
    updateCauHoiModel,
    isLoading,
    setIsLoading,
    getNganHangCauHoiModel,
  } = useModel('nganhangcauhoi');
  const formRef = useRef<HTMLDivElement>();
  /*Tạo hàm kiểm tra phần tử trùng trong mảng JavaScript*/
  function array_is_unique(array: any, size: number, phanTuCheck: string | string[]) {
    //flag =  1 =>  tồn tại phần tử trùng nhau
    //flag =  0 =>  không tồn tại phần tử trùng nhau
    let flag = 0;
    if (typeof phanTuCheck === 'string') {
      for (let i = 0; i < size - 1; ++i) {
        for (let j = i + 1; j < size; ++j) {
          if (array[i][phanTuCheck] == array[j][phanTuCheck]) {
            /*Tìm thấy 1 phần tử trùng là đủ và dừng vòng lặp*/
            flag = 1;
            break;
          }
        }
      }
    } else {
      for (let i = 0; i < size - 1; ++i) {
        for (let j = i + 1; j < size; ++j) {
          if (
            array[i][phanTuCheck[0]][phanTuCheck[1]] == array[j][phanTuCheck[0]][phanTuCheck[1]]
          ) {
            /*Tìm thấy 1 phần tử trùng là đủ và dừng vòng lặp*/
            flag = 1;
            break;
          }
        }
      }
    }

    return flag;
  }
  const handleCheckValidate = (danhSachCauHoi: NoiDung[]): boolean => {
    let error: boolean = false;
    let errorDapAn: boolean = false;
    let errorTrungDapAn: boolean = false;
    console.log('danh sach cau hoi', danhSachCauHoi);
    const checkCauHoi = array_is_unique(danhSachCauHoi, danhSachCauHoi.length, [
      'noiDung',
      'cauHoi',
    ]);
    if (checkCauHoi === 1) {
      message.warn('Câu hỏi không được trùng nhau');
      return false;
    }
    // @ts-ignore
    danhSachCauHoi.forEach((item) => {
      if (item.noiDung.cauHoi.trim() === '' || !item.noiDung.cauHoi) {
        message.warn('vui lòng nhập câu hỏi');
        error = true;
        return false;
      }
      if (item?.noiDung?.loai !== 3 && item?.noiDung?.loai !== 2) {
        if (item.noiDung.cauTraLoi) {
          item.noiDung.cauTraLoi.forEach((item2) => {
            if (item2.luaChon.trim() === '') {
              error = true;
              errorDapAn = true;
            }
          });
          const check = array_is_unique(
            item.noiDung.cauTraLoi,
            item.noiDung.cauTraLoi.length,
            'luaChon',
          );
          console.log('checkkk', check);
          if (check === 1) {
            errorTrungDapAn = true;
          } else {
            errorTrungDapAn = false;
          }
        }
      }
    });
    if (errorDapAn) {
      message.warn('Nội dung đáp án không được để trống');
      return false;
    }
    if (errorTrungDapAn) {
      message.warn('Đáp án không được trùng nhau');
      return false;
    }
    if (!error) {
      return true;
    }
  };
  const handleSubmit = (e: any) => {
    setIsLoading(true);
    if (!props.isEdit) {
      const dataListCauHoi: NoiDung[] = [];
      danhSachCauHoi.forEach((value) => {
        let obj: NoiDung = {
          noiDung: {
            loai: value.loai,
            isRequired: true, //set la bat buoc het
            cauHoi: value.cauHoi,
            cauPhucTap: value.cauPhucTap,
            audio: value.audio ?? '',
            image: value.image ?? '',
            video: value.video ?? '',
            cauTraLoi: value.cauTraLoi,
            moTa: value.moTa,
          },
          tepDinhKem: value.tepDinhKem,
        };
        dataListCauHoi.push(obj);
      });
      if (handleCheckValidate(dataListCauHoi)) {
        if (dataListCauHoi.length > 0) {
          const dataCreateCauHoi: resDataCreateCauHoi = {
            maMonHoc: e.maMonHoc,
            loaiCauHoi: e.loaiCauHoi,
            khoiKienThuc: e.khoiKienThuc,
            doKho: e.doKho,
            listCauHoi: dataListCauHoi,
          };
          createCauHoiModel(dataCreateCauHoi).then(() => {
            setShowDrawerForm(false);
            getNganHangCauHoiModel(e.maMonHoc, props.loaiDeThi);
          });
        } else {
          message.warn('Bạn chưa thêm câu hỏi');
          setIsLoading(false);
        }
      } else {
        setIsLoading(false);
      }
    } else {
      let obj: NoiDung = {
        noiDung: {
          loai: danhSachCauHoi[0].loai,
          isRequired: danhSachCauHoi[0].isRequired,
          cauPhucTap: danhSachCauHoi[0].cauPhucTap,
          cauHoi: danhSachCauHoi[0].cauHoi,
          audio: danhSachCauHoi[0].audio ?? '',
          image: danhSachCauHoi[0].image ?? '',
          video: danhSachCauHoi[0].video ?? '',
          cauTraLoi: danhSachCauHoi[0].cauTraLoi,
          moTa: danhSachCauHoi[0].moTa,
        },
        tepDinhKem: danhSachCauHoi[0].tepDinhKem,
      };
      const dataUpdateCauHoi: resDataUpdateCauHoi = {
        maMonHoc: e.maMonHoc,
        loaiCauHoi: e.loaiCauHoi,
        khoiKienThuc: e.khoiKienThuc,
        doKho: e.doKho,
        noiDung: obj.noiDung,
        tepDinhKem: obj.tepDinhKem,
      };
      const arrTest = [];
      arrTest.push(obj);
      if (handleCheckValidate(arrTest)) {
        updateCauHoiModel(props.dataEdit?._id, dataUpdateCauHoi)
          .then(() => {
            setShowDrawerForm(false);
            getNganHangCauHoiModel(e.maMonHoc, props.loaiDeThi);
          })
          .catch((e: any) => {
            console.log(e);
            setIsLoading(false);
          });
      } else {
        setIsLoading(false);
      }
    }
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };
  const back = () => {
    setShowDrawerForm(false);
  };
  const addKhoiKienThuc = () => {
    if (history?.location?.query) {
      history.push({
        pathname: `/thionline/danhsachhocphan/admin/khoiKienThuc`,
        query: {
          id: history?.location?.query.id,
          hocKy: history?.location?.query?.hocKy,
          hocPhan: history?.location?.query?.hocPhan,
          tenHocPhan: history?.location?.query?.tenHocPhan,
          maHocPhan: history?.location?.query?.maHocPhan,
          tenKy: `${history?.location?.query?.tenKy}`,
        },
      });
    }
  };
  // useEffect(() => {
  //   if (props.dataEdit && props.isEdit) {
  //     const listDanhSachCauHoi = [];
  //     const obj: DanhSachCauHoi = props.dataEdit.noiDung as DanhSachCauHoi;
  //     listDanhSachCauHoi?.push(obj);
  //     setDanhSachCauHoi(listDanhSachCauHoi);
  //   }
  // }, [props.isEdit, props.dataEdit]);
  const addQuestion = () => {
    const listDanhSachCauHoi = [...danhSachCauHoi];
    const obj: DanhSachCauHoi = {
      loai: 0,
      isRequired: false,
      cauHoi: '',
      hang: [],
      cot: [],
      min: 0,
      max: 0,
      cauTraLoi: [
        { isKhac: false, luaChon: '', isCorrect: true },
        { isKhac: false, luaChon: '', isCorrect: false },
      ],
    };
    listDanhSachCauHoi?.push(obj);
    setDanhSachCauHoi(listDanhSachCauHoi);
  };
  useEffect(() => {
    if (!props.isEdit) {
      addQuestion();
    }
  }, []);
  const titleForm: ReactNode = (
    <Row>
      <Col className="cardTitle" span={props.isEdit ? 18 : 12}>
        {props.isEdit ? 'Chỉnh sửa' : 'Thêm mới'}
      </Col>
      <Col span={props.isEdit ? 6 : 12}>
        <Row gutter={[16, 16]} type="flex" justify="space-around">
          {/*{!props.isEdit && (*/}
          {/*  <Button type="ghost" icon={<PlusOutlined />} onClick={() => addKhoiKienThuc()}>*/}
          {/*    Thêm khối kiến thức*/}
          {/*  </Button>*/}
          {/*)}*/}
          {!props.isEdit && (
            <Button type="ghost" icon={<FolderAddOutlined />} onClick={() => addQuestion()}>
              Thêm câu hỏi
            </Button>
          )}
          <Button type="primary" icon={<PlusOutlined />} htmlType="submit">
            {props.isEdit ? 'Cập nhật' : 'Lưu'}
          </Button>
          <Button type="default" onClick={back}>
            Hủy
          </Button>
        </Row>
      </Col>
    </Row>
  );
  return (
    <Form layout="vertical" onSubmit={handleSubmit} onFinish={handleSubmit}>
      <div ref={formRef}>
        <Spin spinning={isLoading}>
          <Card bordered={false} headStyle={{ padding: 0 }} title={titleForm}>
            <div>
              <GridContent>
                {/*<Row style={{ marginTop: 0 }}>*/}
                {/*  <Col span={22}>*/}
                <Form.Item
                  label="Loại câu hỏi"
                  rules={[...rules.required]}
                  name={'loaiCauHoi'}
                  initialValue={props.loaiDeThi}
                >
                  <Input disabled />
                </Form.Item>
                {
                  <Form.Item
                    label="Mã môn học"
                    name={'maMonHoc'}
                    rules={[...rules.required]}
                    initialValue={maMonHoc}
                  >
                    <Input disabled readOnly={false} rows={2} />
                  </Form.Item>
                }
                {/*{*/}
                {/*  <Form.Item label="Mô tả">*/}
                {/*    <Input.TextArea readOnly={true} rows={2} />*/}
                {/*  </Form.Item>*/}
                {/*}*/}

                <Form.Item
                  label="Khối kiến thức"
                  rules={[...rules.required]}
                  name={'khoiKienThuc'}
                  initialValue={props.isEdit ? props.dataEdit?.khoiKienThuc : ''}
                >
                  <Select
                    style={{ width: '100%' }}
                    placeholder="Chọn khối kiến thức"
                    disabled={false}
                  >
                    {listKhoiKienThucTheoMon
                      ?.filter((item) => {
                        return item.a.kichHoat === true;
                      })
                      ?.map((x: any) => (
                        <Select.Option value={x?.a?.khoiKienThuc}>
                          {x?.a?.khoiKienThuc}
                        </Select.Option>
                      ))}
                  </Select>
                </Form.Item>
                <Form.Item
                  label="Độ khó"
                  rules={[...rules.required]}
                  name={'doKho'}
                  initialValue={props.isEdit ? props.dataEdit?.doKho : ''}
                >
                  <Select
                    style={{ width: '100%' }}
                    placeholder="Chọn độ khó"
                    disabled={false}
                    // onChange={handleChange}
                  >
                    <Select.Option value={EMucDoKhoCauHoiNganHang.DE}>
                      {EMucDoKhoCauHoiNganHang.DE}
                    </Select.Option>

                    <Select.Option value={EMucDoKhoCauHoiNganHang.TRUNG_BINH}>
                      {EMucDoKhoCauHoiNganHang.TRUNG_BINH}
                    </Select.Option>
                    <Select.Option value={EMucDoKhoCauHoiNganHang.KHO}>
                      {EMucDoKhoCauHoiNganHang.KHO}
                    </Select.Option>
                    <Select.Option value={EMucDoKhoCauHoiNganHang.RAT_KHO}>
                      {EMucDoKhoCauHoiNganHang.RAT_KHO}
                    </Select.Option>
                  </Select>
                </Form.Item>

                <br />
                {/*  </Col>*/}
                {/*</Row>*/}
                <Row>
                  <Col span={24}>
                    {!view ? (
                      <DragAndDrop inTime={inTime} isEdit={props.isEdit} />
                    ) : (
                      ketQua?.map((value: any) => <View value={value} />)
                    )}
                  </Col>
                </Row>
              </GridContent>
            </div>
          </Card>
        </Spin>
      </div>
    </Form>
  );
};
export default FormThemNganHangCauHoi;
