import {
  Button,
  Card,
  Col,
  Divider,
  Drawer,
  Form,
  InputNumber,
  message,
  Modal,
  Popconfirm,
  Row,
  Select,
  Steps,
  Table,
  Tabs,
} from 'antd';
import { useModel } from '@@/plugin-model/useModel';
import React, { useEffect, useState } from 'react';
import { EMucDoKhoCauHoiNganHang } from '@/pages/thionline/components/form/formThemNganHangCauHoi';
import { CauTrucDe, dataReqTaoCauTrucDe, dataResCaThi } from '@/models/quanlycathi';
import rules from '@/utils/rules';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Term } from '@/models/danhsachhocphan';
import OverViewCTD from '@/pages/Quanlicathi/components/overViewCauTrucDe';
import ViewSinhDe from '@/pages/Quanlicathi/components/viewSinhDe';
import moment from 'moment';
import { useCheckAccess } from '@/utils/utils';
interface Iprops {
  dataSelectCaThi: dataResCaThi[];
  isView: boolean;
  dataViewCaThi?: dataResCaThi;
  isSinhDe?: boolean;
  onCloseCauTrucDe?: () => void;
  handleSinhDeThi?: () => void;
}
const FormThemCauTrucDe = (props: Iprops) => {
  const { setDataDeThi, dataDeThi } = useModel('quanlycathi');
  const { listKhoiKienThucTheoMon, getKhoiKienThucByIdData } = useModel('khoikienthuc');
  const { createCauTrucDeModel, listCaThi } = useModel('quanlycathi');
  const [showDrawer, setShowDrawer] = useState<boolean>(false);
  const [listCauTrucDe, setListCauTrucDe] = useState<CauTrucDe[]>([]);
  const [record, setRecord] = useState<any>();
  const [amountQuestion, setAmountQuestion] = useState<number>();
  const [idKhoiKienThuc, setIdKhoiKienThuc] = useState<string>('');
  const [activeKey, setActiveKey] = useState<string>('1');
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [form] = Form.useForm();
  const [cauTrucDeStemp, setCauTrucDeStemp] = useState<CauTrucDe[]>(
    props.dataViewCaThi?.cauTrucDe ?? [],
  );
  const [saveCauTrucDe, setSaveCauTrucDe] = useState<boolean>(false);
  const canCreateCauTrucDe = useCheckAccess('thi-online-ca-thi-cau-truc-de:create-cau-truc-de');
  useEffect(() => {
    if (!props.isView && props.dataSelectCaThi[0]) {
      let maMonHOc = props.dataSelectCaThi[0].maMonHoc;
      getKhoiKienThucByIdData(maMonHOc);
    }
    console.log('data view', props.dataViewCaThi);
  }, []);
  // useEffect(() => {
  //   let obj: Term = {
  //     id: 1,
  //     loai_hoc_phan: false,
  //     ma_hoc_phan_moi: props.dataSelectCaThi?.[0].maMonHoc,
  //     so_tin_chi: 1,
  //     ten_hoc_phan:  props.dataSelectCaThi?.[0].maMonHoc,
  //     tom_tat_noi_dung: false,
  //   };
  //   setDataOverview(obj)
  // }, [props.dataSelectCaThi]);
  useEffect(() => {
    if (props.isView) {
      setListCauTrucDe((props.dataViewCaThi?.cauTrucDe as CauTrucDe[]) ?? []);
      setCauTrucDeStemp((props.dataViewCaThi?.cauTrucDe as CauTrucDe[]) ?? []);
    }
    if (props.dataSelectCaThi.length === 1 && props.dataSelectCaThi?.[0]?.cauTrucDe) {
      setListCauTrucDe((props.dataSelectCaThi?.[0]?.cauTrucDe as CauTrucDe[]) ?? []);
    }
  }, [props.dataViewCaThi, props.dataSelectCaThi]);
  const handleSubmit = async () => {
    if (listCauTrucDe.length > 0) {
      const arr = [...props.dataSelectCaThi];
      let arrObj: string[] = [];
      arr.forEach((value) => {
        arrObj.push(value.id);
      });
      if (arrObj.length > 0) {
        const data: dataReqTaoCauTrucDe = {
          cauTrucDe: [...listCauTrucDe],
          listIdCathi: arrObj,
        };
        createCauTrucDeModel(data).then(() => {
          const arr = [...listCaThi];
          arr.forEach((value, i) => {
            if (arrObj.includes(value.id)) {
              value.cauTrucDe = [...listCauTrucDe];
            }
          });
          setSaveCauTrucDe(true);
          if (props.dataSelectCaThi.length > 1) {
            // eslint-disable-next-line @typescript-eslint/no-unused-expressions
            props.onCloseCauTrucDe && props.onCloseCauTrucDe();
          } else {
            setDataDeThi({ ...dataDeThi, noiDungDe: [] });
            setCauTrucDeStemp(data.cauTrucDe);
            setActiveKey('2');
          }
        });
      }
    } else {
      message.warn('Vui lòng thêm cấu trúc đề');
    }
  };
  const handleSubmitKhoiKienThuc = (e: any) => {
    console.log('record', record);
    if (record) {
      const arr = [...listCauTrucDe];
      arr.forEach((value, i) => {
        if (value.khoiKienThuc === record.khoiKienThuc && value.mucDoKho === record.mucDoKho) {
          arr.splice(i, 1);
        }
      });
      const obj: CauTrucDe = {
        id: record.id,
        khoiKienThuc: e.khoiKienThuc,
        mucDoKho: e.mucDoKho,
        soLuongCauHoi: +e.soLuongCauHoi,
      };
      if (amountQuestion && amountQuestion >= +e.soLuongCauHoi) {
        const arrObj = arr.find((item) => {
          return item.khoiKienThuc === obj.khoiKienThuc && item.mucDoKho === obj.mucDoKho;
        });
        if (arrObj) {
          arr.map((val, i) => {
            if (val.khoiKienThuc === obj.khoiKienThuc && val.mucDoKho === obj.mucDoKho) {
              arr.splice(i, 1, { ...obj, soLuongCauHoi: +val.soLuongCauHoi + obj.soLuongCauHoi });
            }
          });
        } else {
          arr.push(obj);
        }
        console.log('arr', arr);
        setListCauTrucDe(arr);
        message.success('Sửa thành công!');
        setShowDrawer(false);
      } else {
        message.warn('Số lượng câu phải nhỏ hơn số lượng hiện có');
      }
    } else {
      const arr = [...listCauTrucDe];
      const obj: CauTrucDe = {
        id: Math.random(),
        khoiKienThuc: e?.khoiKienThuc,
        mucDoKho: e?.mucDoKho,
        soLuongCauHoi: +e?.soLuongCauHoi,
      };
      if (amountQuestion && amountQuestion >= +e.soLuongCauHoi) {
        const arrObj = arr.find((item) => {
          return item.khoiKienThuc === obj.khoiKienThuc && item.mucDoKho === obj.mucDoKho;
        });
        if (arrObj) {
          arr.map((val, i) => {
            if (val.khoiKienThuc === obj.khoiKienThuc && val.mucDoKho === obj.mucDoKho) {
              arr.splice(i, 1, { ...obj, soLuongCauHoi: +val.soLuongCauHoi + obj.soLuongCauHoi });
            }
          });
        } else {
          arr.push(obj);
        }

        setListCauTrucDe(arr);
        setShowDrawer(false);
      } else {
        message.warn('Số lượng câu phải nhỏ hơn số lượng hiện có');
      }
    }
  };
  const handleChangeKhoiKienThuc = (value: string) => {
    setIdKhoiKienThuc(value);
  };
  const handleDel = (recordVal: any) => {
    const arr = listCauTrucDe.filter((value, i) => {
      return recordVal.index !== i + 1;
    });
    message.success('Xóa thành công!');
    setListCauTrucDe(arr);
  };
  const renderLast = (recordVal: any) => (
    <>
      <Button
        shape="circle"
        icon={<EditOutlined />}
        type="primary"
        // disabled={props.isView}
        disabled={
          moment().isAfter(moment(new Date(props.dataViewCaThi?.ngayGioThi)))
          // moment(new Date(record.ngayGioThi), 'HH:mm DD/MM/YYYY').diff(
          //   moment(new Date(), 'HH:mm DD/MM/YYYY'),
          //   'hours',
          // ) <= 0
        }
        title={'Chỉnh sửa'}
        onClick={() => {
          setRecord({ ...recordVal, tx: true });
          setIsEdit(true);
          form.setFieldsValue({
            khoiKienThuc: recordVal?.khoiKienThuc,
            doKho: recordVal?.doKho,
            soLuongCauHoi: recordVal?.soLuongCauHoi,
          });
          const arr = listKhoiKienThucTheoMon.find((item) => {
            return item.a.khoiKienThuc === recordVal.khoiKienThuc;
          });
          const arr2 = listCauTrucDe.find((item) => {
            return (
              item.khoiKienThuc === recordVal.khoiKienThuc && item.mucDoKho === recordVal.mucDoKho
            );
          });
          console.log('ccvv', arr2);
          let currentSoLuong = 0;
          // if (arr2 && arr2.soLuongCauHoi) {
          //   currentSoLuong = +arr2.soLuongCauHoi;
          // }
          switch (recordVal.mucDoKho) {
            case EMucDoKhoCauHoiNganHang.DE:
              setAmountQuestion((arr?.cauDe ?? 0) - currentSoLuong);
              break;
            case EMucDoKhoCauHoiNganHang.TRUNG_BINH:
              setAmountQuestion((arr?.cauTrungBinh ?? 0) - currentSoLuong);
              break;
            case EMucDoKhoCauHoiNganHang.KHO:
              setAmountQuestion((arr?.cauKho ?? 0) - currentSoLuong);
              break;
            case EMucDoKhoCauHoiNganHang.RAT_KHO:
              setAmountQuestion((arr?.cauRatKho ?? 0) - currentSoLuong);
              break;
          }
          setShowDrawer(true);
        }}
      />
      <Divider type="vertical" />
      <Popconfirm
        title="Bạn có muốn xóa?"
        okText="Xóa"
        cancelText="Không"
        onConfirm={() => handleDel(recordVal)}
      >
        <Button
          // disabled={props.isView}
          disabled={
            moment().isAfter(moment(new Date(props.dataViewCaThi?.ngayGioThi)))
            // moment(new Date(record.ngayGioThi), 'HH:mm DD/MM/YYYY').diff(
            //   moment(new Date(), 'HH:mm DD/MM/YYYY'),
            //   'hours',
            // ) <= 0
          }
          title={'Xóa'}
          shape="circle"
          icon={<DeleteOutlined />}
          type="primary"
        />
      </Popconfirm>
    </>
  );
  const columns = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
    },
    {
      title: 'Khối kiến thức',
      dataIndex: 'khoiKienThuc',
      align: 'center',
      width: 300,
    },
    {
      title: 'Độ khó',
      dataIndex: 'mucDoKho',
      align: 'center',
      width: 200,
    },
    {
      title: 'Số lượng câu',
      dataIndex: 'soLuongCauHoi',
      align: 'center',
      width: 200,
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 200,
      render: (value: any, recordVal: any) => renderLast(recordVal),
    },
  ];
  const handleSinhDeThi = () => {
    if (listCauTrucDe.length > 0) {
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      props.handleSinhDeThi && props.handleSinhDeThi();
    }
  };
  const handleSelectKhoiKienThuc = (data: any) => {
    console.log('dataaaa', data);
    form.setFieldsValue({
      khoiKienThuc: data.a.khoiKienThuc,
      mucDoKho: '',
    });
  };
  const handleChangeValueForm = (e: any, value: any) => {
    console.log('e', e);
    console.log('value', value);
    const arr = listKhoiKienThucTheoMon.find((item) => {
      return item.a.khoiKienThuc === value.khoiKienThuc;
    });
    const arr2 = listCauTrucDe.find((item) => {
      return item.khoiKienThuc === value.khoiKienThuc && item.mucDoKho === value.mucDoKho;
    });
    console.log('ccvv', arr2);
    let currentSoLuong = 0;
    if (!isEdit) {
      if (arr2 && arr2.soLuongCauHoi) {
        currentSoLuong = +arr2.soLuongCauHoi;
      }
    }

    switch (value.mucDoKho) {
      case EMucDoKhoCauHoiNganHang.DE:
        setAmountQuestion((arr?.cauDe ?? 0) - currentSoLuong);
        break;
      case EMucDoKhoCauHoiNganHang.TRUNG_BINH:
        setAmountQuestion((arr?.cauTrungBinh ?? 0) - currentSoLuong);
        break;
      case EMucDoKhoCauHoiNganHang.KHO:
        setAmountQuestion((arr?.cauKho ?? 0) - currentSoLuong);
        break;
      case EMucDoKhoCauHoiNganHang.RAT_KHO:
        setAmountQuestion((arr?.cauRatKho ?? 0) - currentSoLuong);
        break;
    }
  };
  const onChangeTabs = (val: any) => {
    console.log('valll', val);
    if (val === '2') {
      let arr1 = cauTrucDeStemp;
      let arr2 = [...listCauTrucDe];
      console.log('arr1', arr1);
      console.log('arr2', arr2);

      let checkSame = false;
      arr2.forEach((value) => {
        if (
          arr1?.find((value2) => {
            return (
              value2.khoiKienThuc === value.khoiKienThuc &&
              value2.mucDoKho === value.mucDoKho &&
              value2.soLuongCauHoi === value.soLuongCauHoi
            );
          })
        ) {
          checkSame = true;
        } else {
          checkSame = false;
        }
      });
      if (arr2.length !== arr1.length) {
        checkSame = false;
      }
      console.log('checkl', checkSame);
      if (checkSame) {
        setActiveKey(val);
      }
      if (!checkSame) {
        Modal.confirm({
          title: 'Chú ý',
          content:
            'Thông tin cấu trúc đề chưa được lưu.\nBạn có muốn lưu, nếu không lưu thì vẫn nguyên cấu trúc cũ?',
          okText: 'Lưu cấu trúc đề',
          cancelText: 'Không lưu',
          onOk: () => {
            handleSubmit();
          },
          onCancel: () => {
            console.log('cancel');
            setListCauTrucDe(arr1);
          },
        });
      }
    } else {
      setActiveKey(val);
    }
  };
  return (
    <Card title={props.isSinhDe ? '' : 'Thông tin đề'} bordered={false}>
      <Tabs defaultActiveKey="1" onChange={onChangeTabs} activeKey={activeKey}>
        <Tabs.TabPane tab="Cấu trúc đề" key="1">
          <>
            <Button
              style={{ marginBottom: '16px' }}
              icon={<PlusOutlined />}
              // disabled={props.isView}
              disabled={
                moment().isAfter(moment(new Date(props.dataViewCaThi?.ngayGioThi))) ||
                !canCreateCauTrucDe
                // moment(new Date(record.ngayGioThi), 'HH:mm DD/MM/YYYY').diff(
                //   moment(new Date(), 'HH:mm DD/MM/YYYY'),
                //   'hours',
                // ) <= 0
              }
              type={'primary'}
              onClick={() => {
                form.resetFields();
                setAmountQuestion(0);
                setShowDrawer(true);
                setRecord(null);
              }}
            >
              Thêm mới
            </Button>
            <Table
              dataSource={listCauTrucDe?.map((val, i) => {
                return { ...val, index: i + 1 };
              })}
              columns={columns}
            />
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              {!props.isView && (
                <div style={{ display: 'flex', justifyContent: 'center', marginTop: '16px' }}>
                  <Button
                    disabled={
                      moment().isAfter(moment(new Date(props.dataViewCaThi?.ngayGioThi))) ||
                      !canCreateCauTrucDe
                      // moment(new Date(record.ngayGioThi), 'HH:mm DD/MM/YYYY').diff(
                      //   moment(new Date(), 'HH:mm DD/MM/YYYY'),
                      //   'hours',
                      // ) <= 0
                    }
                    // disabled={props.isView}
                    type={'primary'}
                    onClick={handleSubmit}
                  >
                    Lưu cấu trúc đề
                  </Button>
                </div>
              )}
              {/*{!props.isView && props.dataSelectCaThi.length > 1 && (*/}
              {/*  <div style={{ display: 'flex', justifyContent: 'center' }}>*/}
              {/*    <Button*/}
              {/*      disabled={props.isView || !saveCauTrucDe}*/}
              {/*      type={'primary'}*/}
              {/*      onClick={handleSinhDeThi}*/}
              {/*    >*/}
              {/*      Sinh đề thi*/}
              {/*    </Button>*/}
              {/*  </div>*/}
              {/*)}*/}
            </div>
          </>
        </Tabs.TabPane>
        {props.dataSelectCaThi.length <= 1 && (
          <Tabs.TabPane
            tab="Đề thi"
            key="2"
            disabled={!listCauTrucDe || listCauTrucDe?.length === 0}
          >
            <ViewSinhDe
              handleSinhDeThi={handleSinhDeThi}
              dataSelect={props.dataSelectCaThi}
              isDisable={moment().isAfter(moment(new Date(props.dataViewCaThi?.ngayGioThi)))}
            />
          </Tabs.TabPane>
        )}
      </Tabs>
      <Drawer
        visible={showDrawer}
        title={record ? 'Chỉnh sửa ' : 'Thêm mới'}
        destroyOnClose
        width={'70%'}
        onClose={() => {
          setShowDrawer(false);
          setAmountQuestion(0);
          form.resetFields();
        }}
      >
        <Card
          title={record ? 'Chỉnh sửa ' : 'Thêm mới'}
          bordered={false}
          bodyStyle={{ padding: 0 }}
        >
          <Row gutter={16}>
            <Col span={6}>
              <Form
                onFinish={handleSubmitKhoiKienThuc}
                layout="vertical"
                form={form}
                style={{ marginTop: 30 }}
                initialValues={record}
                onValuesChange={handleChangeValueForm}
              >
                <Form.Item
                  label={'Khối kiến thức'}
                  name={'khoiKienThuc'}
                  rules={[...rules.required]}
                >
                  <Select
                    style={{ width: '100%' }}
                    placeholder="Chọn khối kiến thức"
                    disabled={false}
                    onChange={handleChangeKhoiKienThuc}
                  >
                    {listKhoiKienThucTheoMon
                      ?.filter((item) => {
                        return item.a.kichHoat === true;
                      })
                      ?.map((x) => (
                        <Select.Option value={x?.a?.khoiKienThuc}>
                          {x?.a?.khoiKienThuc}
                        </Select.Option>
                      ))}
                  </Select>
                </Form.Item>
                <Form.Item label={'Mức độ khó'} name={'mucDoKho'} rules={[...rules.required]}>
                  <Select
                    style={{ width: '100%' }}
                    placeholder="Chọn độ khó"
                    // disabled={idKhoiKienThuc === ''}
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
                <Form.Item
                  label={<span>Số lượng câu hỏi: {amountQuestion ?? 0}</span>}
                  name={'soLuongCauHoi'}
                  rules={[...rules.required]}
                >
                  {/*<div style={{ display: 'flex', alignItems: 'center' }}>*/}
                  <InputNumber
                    style={{ width: '100%' }}
                    min={1}
                    step={1}
                    placeholder="Số lượng"
                    // disabled={amountQuestion ? false : true}
                  />
                  {/*  <span style={{ marginLeft: '12px', marginBottom: '24px' }}>*/}
                  {/*    Số lượng câu hiện có: {amountQuestion}*/}
                  {/*  </span>*/}
                  {/*</div>*/}
                </Form.Item>

                <Form.Item>
                  <Button type={'primary'} htmlType={'submit'}>
                    Thêm mới
                  </Button>
                </Form.Item>
              </Form>
            </Col>
            <Col span={18}>
              <OverViewCTD
                listKhoiKienThuc={listKhoiKienThucTheoMon}
                handleSelectKhoiKienThuc={(data) => handleSelectKhoiKienThuc(data)}
              />
            </Col>
          </Row>
        </Card>
      </Drawer>
    </Card>
  );
};
export default FormThemCauTrucDe;
