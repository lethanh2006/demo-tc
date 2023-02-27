import TableBase from '@/components/Table';
import { useModel } from 'umi';
import {
  Button,
  Card,
  Col,
  DatePicker,
  Divider,
  message,
  Row,
  Select,
  Table,
  Tabs,
  Tag,
  Tooltip,
} from 'antd';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import {
  CheckOutlined,
  CloseOutlined,
  EyeOutlined,
  FileDoneOutlined,
  ExportOutlined,
  DownloadOutlined,
  CloudDownloadOutlined,
} from '@ant-design/icons';
import DemoPie from '@/components/Chart/Pie';
import {
  exportThongKeKhoa,
  exportThongKeKhoaLuan,
  exportThongKeLuanAn,
  exportThongKeLuanVan,
  exportThongKeNganh,
  exportThongKeTheoThang,
  exportThongKeTheoTop,
  getAllDot,
  getSoLuotCheckInKhoa,
  getSoLuotCheckInNganh,
  getSoLuotCheckInThang,
  getSoLuotCheckInTop,
  thongKeKhoaLuan,
  thongKeLuanAn,
  thongKeLuanVan,
} from '@/services/QuanLyThuVien/quanlythuvien';
import ColumnChart from '@/components/Chart/Column';
import LineArea from '@/components/Chart/LineArea';
import { getAllNganh } from '@/services/NganhHoc/nganh';
import { getAllDonVi } from '@/services/DonVi/donvi';
import { includes } from '@/utils/utils';
import fileDownload from 'js-file-download';
import ColumnStacker from '@/components/Chart/ColumnStacker';

const Dashboard = () => {
  const { page, limit, getThuVienModel, loading } = useModel('quanlythuvien');
  const { getAllKhoaHocModel, danhSach: dsKhoaHoc } = useModel('khoahoc');
  const { getAllDotModel, dataAllDot } = useModel('quanlydot');
  const [condition, setCondition] = useState<any>();
  const [dataThongKeCheckInNganh, setDataThongKeCheckInNganh] = useState<any[]>([]);
  const [dataThongKeCheckInKhoa, setDataThongKeCheckInKhoa] = useState<any[]>([]);
  const [dataThongKeCheckInThang, setDataThongKeCheckInThang] = useState<any[]>([]);
  const [dataThongKeCheckInTop, setDataThongKeCheckInTop] = useState<any[]>([]);
  const [dataThongKeLuanAn, setDataThongKeLuanAn] = useState<any[]>([]);
  const [dataThongKeLuanVan, setDataThongKeLuanVan] = useState<any[]>([]);
  const [dataThongKeKhoaLuan, setDataThongKeKhoaLuan] = useState<any[]>([]);
  const [dataAllDotLuanVan, setDataAllDotLuanVan] = useState<any[]>([]);
  const [dataAllDotKhoaLuan, setDataAllDotKhoaLuan] = useState<any[]>([]);
  const [dotLuanVan, setDotLuanVan] = useState<any>();
  const [dotKhoaLuan, setDotKhoaLuan] = useState<any>();
  const [thang, setThang] = useState<number>(moment().month());
  const [nam, setNam] = useState<number>(moment().year());
  const [dateSelect, setDateSelect] = useState<any>();
  const [timeStart, setTimeStart] = useState<any>();
  const [timeEnd, setTimeEnd] = useState<any>();
  const [conditionLuanAn, setConditionLuanAn] = useState<any>();
  const [dateSelectRanger, setDateSelectRanger] = useState<any>();
  const [typeSoft, setTypeSoft] = useState<string>();
  const { RangePicker } = DatePicker;
  const [dsNganh, setDsNganh] = useState<any[]>([]);
  let typeExport = '';
  const getAllNganhModel = async () => {
    const res = await getAllNganh({});
    if (res) {
      setDsNganh(res?.data?.data ?? []);
    }
  };
  const getAllDotLuanVan = async () => {
    try {
      const res = await getAllDot({ cond: { loai: 'Luận văn' } });
      if (res) {
        setDataAllDotLuanVan(res?.data?.data ?? []);
      }
    } catch (e) {
      console.log(e);
    }
  };
  const getAllDotKhoaLuan = async () => {
    try {
      const res = await getAllDot({ cond: { loai: 'Khoá luận/Đồ án' } });
      if (res) {
        setDataAllDotKhoaLuan(res?.data?.data ?? []);
      }
    } catch (e) {
      console.log(e);
    }
  };
  useEffect(() => {
    getAllNganhModel();
    getAllKhoaHocModel();
    getAllDotLuanVan();
    getAllDotKhoaLuan();
  }, []);
  const getDataThongKeNganh = async (cond?: any) => {
    const res = await getSoLuotCheckInNganh(cond);
    if (res) {
      setDataThongKeCheckInNganh(res?.data?.data ?? []);
    }
  };
  const getDataThongKeKhoa = async (cond?: any) => {
    const res = await getSoLuotCheckInKhoa(cond);
    if (res) {
      setDataThongKeCheckInKhoa(res?.data?.data ?? []);
    }
  };
  const getDataThongKeLuanAn = async (cond?: any) => {
    const res = await thongKeLuanAn(timeStart,timeEnd,cond);
    if (res) {
      const data = res?.data?.data ?? [];
      const arrResult: any[] = [];
      data?.forEach((val: any) => {
        if (val?.daNop) {
          arrResult.push({
            groupValue: val?.tenChuyenNganh,
            value: val?.choXuLy,
            type: 'Chờ xử lý',
          });
        }
        if (val?.daDuyet) {
          arrResult.push({
            groupValue: val?.tenChuyenNganh,
            value: val?.daDuyet,
            type: 'Đã duyệt',
          });
        }
        if (val?.tuChoi) {
          arrResult.push({
            groupValue: val?.tenChuyenNganh,
            value: val?.tuChoi,
            type: 'Từ chối',
          });
        }
        if (val?.chuaNop) {
          arrResult.push({
            groupValue: val?.tenChuyenNganh,
            value: val?.chuaNop,
            type: 'Chưa nộp',
          });
        }
      });
      console.log('arrr', arrResult);
      setDataThongKeLuanAn(arrResult);
    }
  };
  const getDataThongKeLuanVan = async (idDot?: string, cond?: any) => {
    const res = await thongKeLuanVan(idDot, cond);
    if (res) {
      const data = res?.data?.data ?? [];
      const arrResult: any[] = [];
      data?.forEach((val: any) => {
        if (val?.choXuLy) {
          arrResult.push({
            groupValue: val?.tenChuyenNganh,
            value: val?.choXuLy,
            type: 'Chờ xử lý',
          });
        }
        if (val?.daDuyet) {
          arrResult.push({
            groupValue: val?.tenChuyenNganh,
            value: val?.daDuyet,
            type: 'Đã duyệt',
          });
        }
        if (val?.tuChoi) {
          arrResult.push({
            groupValue: val?.tenChuyenNganh,
            value: val?.tuChoi,
            type: 'Từ chối',
          });
        }
        if (val?.chuaNop) {
          arrResult.push({
            groupValue: val?.tenChuyenNganh,
            value: val?.chuaNop,
            type: 'Chưa nộp',
          });
        }
      });
      console.log('arrr', arrResult);
      setDataThongKeLuanVan(arrResult);
    }
  };
  const getDataThongKeKhoaLuan = async (idDot?: string, cond?: any) => {
    const res = await thongKeKhoaLuan(idDot, cond);
    if (res) {
      const data = res?.data?.data ?? [];
      const arrResult: any[] = [];
      data?.forEach((val: any) => {
        if (val?.choXuLy) {
          arrResult.push({
            groupValue: val?.tenChuyenNganh,
            value: val?.choXuLy,
            type: 'Chờ xử lý',
          });
        }
        if (val?.daDuyet) {
          arrResult.push({
            groupValue: val?.tenChuyenNganh,
            value: val?.daDuyet,
            type: 'Đã duyệt',
          });
        }
        if (val?.tuChoi) {
          arrResult.push({
            groupValue: val?.tenChuyenNganh,
            value: val?.tuChoi,
            type: 'Từ chối',
          });
        }
        if (val?.chuaNop) {
          arrResult.push({
            groupValue: val?.tenChuyenNganh,
            value: val?.chuaNop,
            type: 'Chưa nộp',
          });
        }
      });
      console.log('arrr', arrResult);
      setDataThongKeKhoaLuan(arrResult);
    }
  };
  useEffect(()=>{
    getDataThongKeLuanVan()
    getDataThongKeKhoaLuan()
  },[])
  const getDataThongKeThang = async (cond?: any) => {
    const res = await getSoLuotCheckInThang({ thang: thang, nam: nam });
    if (res) {
      const obj1: { xData: any; yData: any; category: string }[] = [];
      const obj2: { xData: any; yData: any; category: string }[] = [];
      const arr = res?.data?.data ?? [];
      arr.forEach((val: { ngay: any; tongSoLuotCheckIn: any; tongSoLuotCheckOut: any }) => {
        obj1.push({
          xData: val.ngay,
          yData: val.tongSoLuotCheckIn ? +val.tongSoLuotCheckIn : 0,
          category: 'Số lượt vào',
        });
        obj2.push({
          xData: val.ngay,
          yData: val.tongSoLuotCheckOut ? +val.tongSoLuotCheckOut : 0,
          category: 'Số lượt ra',
        });
      });

      setDataThongKeCheckInThang(obj1.concat(obj2));
    }
  };
  const getDataThongKeTop = async (cond?: any) => {
    const res = await getSoLuotCheckInTop(cond);
    if (res) {
      setDataThongKeCheckInTop(res?.data?.data ?? []);
    }
  };
  useEffect(() => {
    getDataThongKeNganh(condition);
    getDataThongKeKhoa(condition);
    getDataThongKeTop(condition);
    // getDataThongKeThang(condition);
  }, [condition]);
  useEffect(() => {
    getDataThongKeLuanAn();
  }, [timeStart,timeEnd]);
  useEffect(() => {
    getDataThongKeThang();
  }, [thang, nam]);
  const columns = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      key: 'name',
    },
    {
      title: 'Họ tên',
      dataIndex: 'hoTen',
      align: 'center',
      key: 'name',
    },
    {
      title: 'Mã sinh viên',
      dataIndex: 'maSv',
      align: 'center',
      key: 'name',
    },
    {
      title: 'Tổng',
      dataIndex: 'total',
      align: 'center',
      key: 'age',
    },
  ];
  const handleChangeTime = (value: any) => {
    if (value) {
      setDateSelect(value);
      setCondition({
        ...condition,
        createdAt: {
          $lte: moment(value).endOf('day').toDate(),
          $gte: moment(value).startOf('day').toDate(),
        },
      });
    }
  };
  const handleChangeTimeRange = (value: any) => {
    if (value) {
      setDateSelectRanger(value);
      setCondition({
        ...condition,

        createdAt: {
          $lte: moment(value[1]).endOf('day').toDate(),
          $gte: moment(value[0]).startOf('day').toDate(),
        },
      });
    }
  };
  const handleChangeTimeDate = (value: any) => {
    if (value) {
      setThang(moment(value).month());
      setNam(moment(value).year());
    } else {
    }
  };
  const handleChangeNganh = (val: string) => {
    if (val) {
      getDataThongKeNganh({ ...condition, 'thongTinSinhVien.nganh': val });
    } else {

      getDataThongKeNganh({ ...condition });
    }
  };
  const handleChangeKhoa = (val: string) => {
    if (val) {
      getDataThongKeKhoa({ ...condition, 'thongTinSinhVien.khoa': val });
    } else {
      getDataThongKeKhoa({ ...condition });
    }
  };
  const handleChangeLuanVan = (val: string, val2: any) => {
    if (val) {
      setDotLuanVan({ _id: val2.value, ten: val2.label });
      getDataThongKeLuanVan(val);
    } else {
      setDotLuanVan({})
      getDataThongKeLuanVan();
    }
  };
  const handleChangeKhoaLuan = (val: string, val2: any) => {
    if (val) {
      setDotKhoaLuan({ _id: val2.value, ten: val2.label });
      getDataThongKeKhoaLuan(val);
    } else {
      setDotKhoaLuan({})
      getDataThongKeKhoaLuan();
    }
  };
  const handleChange = (val: string) => {
    setTypeSoft(val);
    if (val) {
      switch (val) {
        case 'ALL':
          delete condition.createdAt;
          setCondition({ ...condition });
          break;
        case 'week':
          setCondition({
            ...condition,

            createdAt: {
              $lte: moment().endOf('day').toDate(),
              $gte: moment().subtract(7, 'days').startOf('day').toDate(),
            },
          });
          break;
        case 'month':
          setCondition({
            ...condition,

            createdAt: {
              $lte: moment().endOf('day').toDate(),
              $gte: moment()
                .set('month', moment().month() - 1)
                .startOf('month')
                .toDate(),
            },
          });
          break;
        case 'precious':
          setCondition({
            ...condition,

            createdAt: {
              $lte: moment().endOf('day').toDate(),
              $gte: moment()
                .set('month', moment().month() - 6)
                .startOf('month')
                .toDate(),
            },
          });
          break;
        case 'year':
          setCondition({
            ...condition,

            createdAt: {
              $lte: moment().endOf('day').toDate(),
              $gte: moment()
                .set('year', moment().year() - 1)
                .startOf('year')
                .toDate(),
            },
          });
          break;
        case 'detail':
          break;
        case 'about':
          break;
      }
    } else {
      delete condition.createdAt;
      setCondition({ ...condition });
    }
  };

  const handleExport = async (condition: any) => {
    const thoiGianBatDau = condition?.createdAt?.$gte.toISOString();
    const thoiGianKetThuc = condition?.createdAt?.$lte.toISOString();
    if (typeExport === 'theo-khoa') {
      await exportThongKeKhoa({ thoiGianBatDau, thoiGianKetThuc }).then((response) => {
        if (response?.data) {
          fileDownload(response?.data, `${'Danh sách vào ra thư viện theo khóa'}.docx`);
        }
      });
    } else if (typeExport === 'theo-nganh') {
      await exportThongKeNganh({ thoiGianBatDau, thoiGianKetThuc }).then((response) => {
        if (response?.data) {
          fileDownload(response?.data, `${'Danh sách vào ra thư viện theo ngành'}.docx`);
        }
      });
    } else if (typeExport === 'theo-top') {
      await exportThongKeTheoTop({ thoiGianBatDau, thoiGianKetThuc }).then((response) => {
        if (response?.data) {
          fileDownload(response?.data, `${'Danh sách vào ra thư viện theo bảng xếp hạng'}.docx`);
        }
      });
    } else {
      await exportThongKeTheoThang({ thang, nam }).then((response) => {
        if (response?.data) {
          fileDownload(response?.data, `${'Danh sách vào ra thư viện theo tháng'}.docx`);
        }
      });
    }
  };
  const handleExportLuanAnVan = async (type: 'Luận án' | 'Luận văn' | 'Khóa luận', cond?: any) => {
    switch (type) {
      case 'Luận án':
        await exportThongKeLuanAn(timeStart,timeEnd).then((response) => {
          if (response?.data) {
            fileDownload(response?.data, `Thong_ke_luan_an.docx`);
          }
        });
        break;
      case 'Luận văn':
        // if (dotLuanVan?._id) {
          await exportThongKeLuanVan(dotLuanVan?._id , cond).then((response) => {
            if (response?.data) {
              fileDownload(response?.data, `Thong_ke_luan_van_dot_${dotLuanVan?.ten}.docx`);
            }
          });
        // } else {
        //   message.success('Vui lòng chọn đợt');
        // }

        break;
      case 'Khóa luận':
        // if (dotKhoaLuan?._id) {
          await exportThongKeKhoaLuan(dotKhoaLuan?._id , cond).then((response) => {
            if (response?.data) {
              fileDownload(response?.data, `Thong_ke_khoa_luan_dot_${dotKhoaLuan?.ten}.docx`);
            }
          });
        // } else {
        //   message.success('Vui lòng chọn đợt');
        // }
        break;
    }
  };
  const onChangeDateLuanAn = (val:any) => {
    if (val) {
      setTimeStart(moment(val[0]).startOf('day').toDate())
      setTimeEnd(moment(val[1]).endOf('day').toDate())
      // setConditionLuanAn({
      //   ...conditionLuanAn,
      //   thoiGianNop: {
      //     $lte: moment(val[1]).endOf('day').toDate(),
      //     $gte: moment(val[0]).startOf('day').toDate(),
      //   },
      // });
    } else {
     setTimeEnd(undefined)
      setTimeStart(undefined)
    }
  }
  return (
    <>
      <Tabs>
        <Tabs.TabPane tab="Ra vào thư viện" key="1">
          <h3>Chọn thời gian:</h3>
          <div>
            <Select
              // defaultValue="ALL"
              allowClear={true}
              placeholder="Tất cả"
              style={{ width: 200, marginRight: '16px', marginBottom: '16px' }}
              onChange={handleChange}
              value={typeSoft}
              options={[
                // {
                //   value: 'ALL',
                //   label: 'Tất cả',
                // },
                {
                  value: 'week',
                  label: 'Tuần trước',
                },
                {
                  value: 'month',
                  label: 'Tháng trước',
                },
                {
                  value: 'precious',
                  label: '6 tháng trước',
                },
                {
                  value: 'year',
                  label: '1 Năm trước',
                },
                {
                  value: 'detail',
                  label: 'Thời gian cụ thể',
                },
                {
                  value: 'about',
                  label: 'Khoảng thời gian cụ thể',
                },
              ]}
            />
            {typeSoft === 'detail' && (
              <DatePicker
                allowClear={false}
                onChange={handleChangeTime}
                // defaultValue={moment()}
                disabledDate={(cur) => moment(cur).isAfter(moment())}
                style={{ marginRight: '16px' }}
              />
            )}
            {typeSoft === 'about' && (
              <RangePicker
                allowClear={false}
                onChange={handleChangeTimeRange}
                // defaultValue={[moment(), moment()]}
                disabledDate={(cur) => moment(cur).isAfter(moment())}
                style={{ marginRight: '16px' }}
              />
            )}
            <Select
              style={{ width: '180px' }}
              placeholder="Chọn để export"
              suffixIcon={<DownloadOutlined />}
              onSelect={(val: string) => {
                typeExport = val;
                if (typeSoft === 'about') {
                  if (!dateSelectRanger) {
                    message.warn('Vui lòng chọn khoảng thời gian trước khi export');
                    return false;
                  }
                }
                if (typeSoft === 'detail') {
                  if (!dateSelect) {
                    message.warn('Vui lòng chọn thời gian trước khi export');
                    return false;
                  }
                }
                handleExport(condition);
              }}
              options={[
                {
                  value: 'theo-nganh',
                  label: 'Theo ngành',
                },
                {
                  value: 'theo-khoa',
                  label: 'Theo khóa',
                },
                {
                  value: 'theo-top',
                  label: 'Theo bảng xếp hạng',
                },
              ]}
            />
          </div>
          <Row gutter={[16, 16]}>
            <Col xs={24} lg={24}>
              <Card
                headStyle={{ height: '70px' }}
                style={{ height: '100%' }}
                loading={loading}
                bodyStyle={{ padding: 20 }}
                title={
                  <Row gutter={[8, 8]} style={{ alignItems: 'center' }}>
                    <Col span={18}>
                      <Tooltip title="Số lượng vào thư viện theo ngành">
                        <h4 style={{ margin: '0' }}>SL vào theo ngành</h4>
                      </Tooltip>
                    </Col>
                    <Col span={6}>
                      <Select
                        showSearch
                        placeholder="Tất cả"
                        // defaultValue="ALL"
                        allowClear={true}
                        style={{ width: '100%' }}
                        onChange={handleChangeNganh}
                        // value={typeSoft}
                        filterOption={(value, option) => includes(option?.label, value)}
                        options={[
                          // { value: 'ALL', label: 'Tất cả' },
                          ...dsNganh.map((val) => {
                            return {
                              value: val.ten_nganh_viet_tat,
                              label: val.ten_nganh,
                            };
                          }),
                        ]}
                      />
                    </Col>
                  </Row>
                }
              >
                {/*<DemoPie*/}
                {/*  height={250}*/}
                {/*  labelTotal={''}*/}
                {/*  hideLegend*/}
                {/*  hideLabel*/}
                {/*  data={dataThongKeCheckInNganh?.map((item) => ({*/}
                {/*    x: item?.nganh || 'Đang cập nhật',*/}
                {/*    y: item.tongSoLuotCheckIn,*/}
                {/*  }))}*/}
                {/*/>*/}

                <ColumnChart
                  xLabel="Số lượt"
                  yLabel="Ngành"
                  data={dataThongKeCheckInNganh?.map((item) => ({
                    x: item?.nganh || 'Đang cập nhật',
                    y: +item.tongSoLuotCheckIn,
                  }))}
                  height={250}
                />
              </Card>
            </Col>
            <Col xs={24} lg={8}>
              <Card
                style={{ height: '100%' }}
                loading={loading}
                bodyStyle={{ padding: 20 }}
                headStyle={{ height: '70px' }}
                title="Bạn đọc có số lượt vào thư viện nhiều nhất"
              >
                <Table
                  size="small"
                  dataSource={dataThongKeCheckInTop?.map((val, i) => {
                    return { ...val, index: i + 1 };
                  })}
                  pagination={false}
                  // scroll={{ y: 300 }}
                  columns={columns}
                />
              </Card>
            </Col>
            <Col xs={24} lg={16}>
              <Card
                headStyle={{ height: '70px' }}
                style={{ height: '100%' }}
                loading={loading}
                bodyStyle={{ padding: 20 }}
                title={
                  <Row gutter={[8, 8]} style={{ alignItems: 'center' }}>
                    <Col span={18}>
                      <Tooltip title="Số lượng vào thư viện theo khóa">
                        <h4 style={{ margin: '0' }}>SL vào theo khóa</h4>
                      </Tooltip>
                    </Col>
                    <Col span={6}>
                      <Select
                        showSearch
                        // defaultValue="ALL"
                        placeholder="Tất cả"
                        style={{ width: '100%' }}
                        allowClear={true}
                        onChange={handleChangeKhoa}
                        // value={typeSoft}
                        filterOption={(value, option) => includes(option?.label, value)}
                        options={[
                          // { value: 'ALL', label: 'Tất cả' },
                          ...dsKhoaHoc.map((val: KhoaHoc.Record) => {
                            return {
                              value: val.display_name,
                              label: `${val.display_name}-${val?.hinh_thuc_dao_tao_id[1]}`,
                            };
                          }),
                        ]}
                      />
                    </Col>
                  </Row>
                }
              >
                <DemoPie
                  height={250}
                  hideLegend={false}
                  labelTotal={''}
                  hideLabel={false}
                  data={dataThongKeCheckInKhoa?.map((item) => ({
                    x: item?.khoa || 'Đang cập nhật',
                    y: item.tongSoLuotCheckIn,
                  }))}
                />
              </Card>
            </Col>
            {/*<Col xs={24} lg={12}>*/}
            {/*  <Card*/}
            {/*    loading={loading}*/}
            {/*    bodyStyle={{ padding: 20 }}*/}
            {/*    title="Số lượng vào thư viện theo tháng"*/}
            {/*  >*/}
            {/*    <DatePicker*/}
            {/*      picker={'month'}*/}
            {/*      onChange={handleChangeTimeDate}*/}
            {/*      defaultValue={moment()}*/}
            {/*      allowClear={false}*/}
            {/*    />*/}
            {/*    <ColumnChart*/}
            {/*      xLabel="Số lượt check in"*/}
            {/*      yLabel="Ngày"*/}
            {/*      data={dataThongKeCheckInThang?.map((item) => ({*/}
            {/*        x: item?.ngay || 'Đang cập nhật',*/}
            {/*        y: item.tongSoLuotCheckIn,*/}
            {/*      }))}*/}
            {/*      // height={300}*/}
            {/*    />*/}
            {/*  </Card>*/}
            {/*</Col>*/}
          </Row>
          <Divider type="horizontal" />
          <Row style={{ marginTop: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ marginRight: '6px', marginBottom: '0' }}>Chọn tháng: </h3>
              <DatePicker
                picker={'month'}
                onChange={handleChangeTimeDate}
                defaultValue={moment()}
                allowClear={false}
                disabledDate={(cur) => moment(cur).isAfter(moment())}
              />
            </div>
            <div>
              <Button
                icon={<ExportOutlined />}
                style={{ marginLeft: '20px' }}
                onClick={() => {
                  typeExport = 'theo-thang';
                  handleExport(condition);
                }}
              >
                Export
              </Button>
            </div>
            <Col xs={24} lg={24}>
              <Card
                loading={loading}
                bodyStyle={{ padding: 20 }}
                title="Số lượt vào/ra thư viện theo tháng"
              >
                {/*<LineArea*/}
                {/*  xLabel="Số lượt check in"*/}
                {/*  yLabel="Ngày"*/}
                {/*  data={dataThongKeCheckInThang?.map((item) => ({*/}
                {/*    x: item?.ngay || 'Đang cập nhật',*/}
                {/*    y: item.tongSoLuotCheckIn,*/}
                {/*  }))}*/}
                {/*  // height={300}*/}
                {/*/>*/}
                <LineArea
                  data={dataThongKeCheckInThang?.map((item) => ({
                    xData: item?.xData?.toString() || 'Đang cập nhật',
                    yData: item?.yData,
                    category: item?.category,
                  }))}
                />
              </Card>
            </Col>
          </Row>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Luận án/ luận văn/ khoá luận" key="2">
          <Row style={{ marginTop: '16px' }}>
            <Col xs={24} lg={24}>
              <Card
                bodyStyle={{padding:20}}
                title={
                  <>
                    <span style={{ marginRight: '16px' }}>Thống kê luận án</span>
                    <RangePicker onChange={onChangeDateLuanAn} allowClear style={{ marginRight: '16px' }} />
                    <Button
                      icon={<CloudDownloadOutlined />}
                      onClick={() => handleExportLuanAnVan('Luận án')}
                    >
                      Xuất báo cáo
                    </Button>
                  </>
                }
              >
                <ColumnStacker
                  data={dataThongKeLuanAn?.map((val) => {
                    return {
                      groupValue: val.groupValue,
                      value: val.value,
                      type: val.type,
                    };
                  })}
                />
              </Card>
            </Col>
          </Row>
          <Row style={{ marginTop: '16px' }} gutter={16}>
            <Col xs={24} lg={24}>
              <Card
                headStyle={{ height: '70px' }}
                style={{ height: '100%' }}
                loading={loading}
                bodyStyle={{ padding: 20 }}
                title={
                  <Row gutter={[8, 8]} style={{ alignItems: 'center' }}>
                    <Col span={18}>
                      <div style={{ display: 'flex' }}>
                        <Tooltip title="Thống kê luận văn theo đợt">
                          <h4 style={{ marginRight: '16px' }}>SL luận văn</h4>
                        </Tooltip>
                        <Button
                          icon={<CloudDownloadOutlined />}
                          onClick={() => handleExportLuanAnVan('Luận văn')}
                        >
                          Xuất báo cáo
                        </Button>
                      </div>
                    </Col>
                    <Col span={6}>
                      <Select
                        showSearch
                        // defaultValue="ALL"
                        placeholder="Tất cả"
                        style={{ width: '100%' }}
                        allowClear={true}
                        onChange={handleChangeLuanVan}
                        // value={typeSoft}
                        filterOption={(value, option) => includes(option?.label, value)}
                        options={[
                          // { value: 'ALL', label: 'Tất cả' },
                          ...dataAllDotLuanVan?.map((val: any) => {
                            return {
                              value: val?._id,
                              label: val?.tenDot,
                            };
                          }),
                        ]}
                      />
                    </Col>
                  </Row>
                }
              >
                <ColumnStacker
                  data={dataThongKeLuanVan?.map((val) => {
                    return {
                      groupValue: val.groupValue,
                      value: val.value,
                      type: val.type,
                    };
                  })}
                />
              </Card>
            </Col>

          </Row>
          <Row style={{ marginTop: '16px' }} gutter={16}>
            <Col xs={24} lg={24}>
              <Card
                headStyle={{ height: '70px' }}
                style={{ height: '100%' }}
                loading={loading}
                bodyStyle={{ padding: 20 }}
                title={
                  <Row gutter={[8, 8]} style={{ alignItems: 'center' }}>
                    <Col span={18}>
                      <div style={{ display: 'flex' }}>
                        <Tooltip title="Thống kê khóa luận/ đồ án theo đợt">
                          <h4 style={{ marginRight: '16px' }}>SL khóa luận/ đồ án </h4>
                        </Tooltip>
                        <Button
                          icon={<CloudDownloadOutlined />}
                          onClick={() => handleExportLuanAnVan('Khóa luận')}
                        >
                          Xuất báo cáo
                        </Button>
                      </div>
                    </Col>
                    <Col span={6}>
                      <Select
                        showSearch
                        // defaultValue="ALL"
                        placeholder="Tất cả"
                        style={{ width: '100%' }}
                        allowClear={true}
                        onChange={handleChangeKhoaLuan}
                        // value={typeSoft}
                        filterOption={(value, option) => includes(option?.label, value)}
                        options={[
                          // { value: 'ALL', label: 'Tất cả' },
                          ...dataAllDotKhoaLuan?.map((val: any) => {
                            return {
                              value: val?._id,
                              label: val?.tenDot,
                            };
                          }),
                        ]}
                      />
                    </Col>
                  </Row>
                }
              >
                <ColumnStacker
                  data={dataThongKeKhoaLuan?.map((val) => {
                    return {
                      groupValue: val.groupValue,
                      value: val.value,
                      type: val.type,
                    };
                  })}
                />
              </Card>
            </Col>
          </Row>
        </Tabs.TabPane>
      </Tabs>


    </>
  );
};
export default Dashboard;
