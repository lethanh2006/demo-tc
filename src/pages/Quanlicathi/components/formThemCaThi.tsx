import {
  Button,
  Card,
  Col,
  DatePicker,
  Form,
  Input,
  InputNumber,
  InputRef,
  message,
  Radio,
  Row,
  Select,
  Space,
  Spin,
  Table,
  Tabs,
} from 'antd';
import React, { ReactNode, useEffect, useRef, useState } from 'react';
import rules from '@/utils/rules';
import {
  DoubleLeftOutlined,
  DoubleRightOutlined,
  EditOutlined,
  LeftOutlined,
  PlusOutlined,
  RightOutlined,
  SearchOutlined,
  UpCircleOutlined,
  UpOutlined,
} from '@ant-design/icons';
import { useModel } from '@@/plugin-model/useModel';
import { dataReqCaThi, dataReqCreateCaThi, dataResCaThi, SinhVien } from '@/models/quanlycathi';
import { ColumnsType } from 'antd/lib/table';
import moment from 'moment';
interface IProps {
  kyHoc: string;
  handleCloseDrawer?: (maKy: string, maMon: string) => void;
  isEdit: boolean;
  dataViewCaThi?: dataResCaThi;
  isSinhDe?: boolean;
}
import type { Moment } from 'moment';
import { getDanhSachGiaoVien } from '@/services/CaThi/cathi';
import { includes, toRegex } from '@/utils/utils';
import _ from 'lodash';
import { ColumnType, FilterValue } from 'antd/lib/table/interface';
import { DataType } from '@antv/l7';
import { PaginationProps } from 'antd/es/pagination';
import TableListSinhVien from '@/pages/Quanlicathi/components/tableListSinhVien';
type DataIndex = keyof DataType;
type RangeValue = Moment | null;
const FormThemCaThi = (props: IProps) => {
  const {
    listMaMon,
    getLopSinhVienModel,
    listLopHoc,
    createCaThi,
    getCaThiModel,
    page,
    limit,
    isLoading,
    setIsLoading,
    setListLopHoc,
    updateCaThiModel,
  } = useModel('quanlycathi');
  const { courses } = useModel('danhsachhocphan');
  const [listSinhVien, setListSinhVien] = useState<SinhVien[]>([]);
  const [listSinhVienChecked, setListSinhVienChecked] = useState<SinhVien[]>([]);
  const [listLopChecked, setListLopChecked] = useState<any[]>([]);
  const [listSinhVienSelectFinal, setListSinhVienSelectFinal] = useState<SinhVien[]>([]);
  const [listSinhVienChecked2, setListSinhVienChecked2] = useState<SinhVien[]>([]);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [selectedRowKeys2, setSelectedRowKeys2] = useState<React.Key[]>([]);
  const [loadingGiamThi, setLoadingGiamThi] = useState<boolean>(false);
  const [listGiaoVien, setListGiaoVien] = useState<any[]>([]);
  const [condGiaoVien, setCondGiaoVien] = useState<any>({});
  const [dataGiaoVien, setDataGiaoVien] = useState<any[]>([]);
  const [valueType, setValueType] = useState<number>(1);
  const [dataGiaoVienView, setDataGiaoVienView] = useState<any[]>([]);
  const [dataListGiaoVien, setDataListGiaoVien] = useState<any[]>([]);
  const [loadingGV, setLoadingGV] = useState<boolean>(false);
  const searchInput = useRef<InputRef>(null);
  const [searchText, setSearchText] = useState('');
  const [debouneThemMoi, setDebouneThemMoi] = useState<boolean>(false);
  const [form] = Form.useForm();
  const [activeTabsKey, setActiveTabsKey] = useState<string>('1');
  const getDanhSachGiaoVienModel = async (ma_dinh_danh?: string, name?: string) => {
    setLoadingGV(true);
    const res = await getDanhSachGiaoVien({
      page,
      limit: 10,
      condition: { name: name, ma_dinh_danh: ma_dinh_danh },
    });
    if (res) {
      setListGiaoVien(res?.data?.data?.result ?? []);
    }
    setLoadingGV(false);
  };
  useEffect(() => {
    console.log('day la course', courses);
    if (listGiaoVien.length > 0) {
      let arr = dataListGiaoVien.concat(listGiaoVien);
      setDataListGiaoVien(arr);
    }
  }, [listGiaoVien]);
  useEffect(() => {
    if (props.isEdit) {
      if (props.dataViewCaThi) {
        setListSinhVienChecked(props.dataViewCaThi?.listSinhVienThi);
        setDataGiaoVien(
          props.dataViewCaThi?.listGiamThiCoiThi?.map((val) => {
            return { ma_dinh_danh: val.ma_dinh_danh, name: val.name };
          }) ?? [],
        );
        let arr = [...listGiaoVien];
        arr = arr.concat(props.dataViewCaThi?.listGiamThiCoiThi);
        setListGiaoVien(arr);
      }
    }
  }, [props.isEdit]);
  useEffect(() => {
    getDanhSachGiaoVienModel(condGiaoVien.ma_dinh_danh);
  }, [condGiaoVien]);
  //tạo mới ca thi
  const handleSubmit = (e: any) => {
    console.log('deboune',debouneThemMoi)
    if (debouneThemMoi && activeTabsKey === '2') {
      return;
    }
    console.log('active',activeTabsKey)
    if (activeTabsKey === '2') {
      setDebouneThemMoi(true)
      setIsLoading(true);
      // const arrData = listLopHoc.filter((item) => {
      //   return e.listLopThi.includes(item.ma_lop);
      // });
      // let arrDataRes: { maLopThi: string }[] = [];
      // if (arrData.length !== 0) {
      //   arrData.map((value) => {
      //     arrDataRes.push({ maLopThi: value.ma_lop });
      //   });
      // }
      if (listSinhVienSelectFinal.length === 0 || !listSinhVienSelectFinal) {
        message.warn('Vui lòng thêm danh sách sinh viên.');
        setDebouneThemMoi(false);
        setIsLoading(false);
        return false;
      }
      const data: dataReqCreateCaThi = {
        tenDe: e.tenDe,
        maMonHoc: e.maMon,
        maKyHoc: e.maKy,
        loaiDeThi: e.loaiDeThi,
        ngayGioThi: moment(e.ngayGioThi).set({ second: 0, millisecond: 0 }),
        ngayGioThiKetThuc: moment(e.ngayGioThi).add(+e.soPhutThi, 'minutes'),
        listLopThi: listLopChecked?.map((val) => {
          return { maLopThi: val };
        }),
        listSinhVienThi: listSinhVienSelectFinal as SinhVien[],
        listGiamThiCoiThi: dataGiaoVien,
        loaiGiamSat: ['Ma_Giam_Sat'],
        isAllLop: false,
        phongThi: e.phongThi,
      };
      console.log('asdfjkasdfhsjaa', data);
      if (!props.isEdit) {
        createCaThi(data)
          .then(() => {
            let obj: dataReqCaThi = {
              maKyHoc: e.maKy,
              maMonHoc: e.maMon,
            };
            setIsLoading(false);
            getCaThiModel(obj);

            props.handleCloseDrawer && props.handleCloseDrawer(e.maKy, e.maMon);
          })
          .catch((e) => {
            setIsLoading(false);
          });
      } else {
        updateCaThiModel(props.dataViewCaThi.id, data)
          .then(() => {
            let obj: dataReqCaThi = {
              maKyHoc: e.maKy,
              maMonHoc: e.maMon,
            };
            getCaThiModel(obj);
            setIsLoading(false);
            props.handleCloseDrawer && props.handleCloseDrawer(e.maKy, e.maMon);
          })
          .catch((e) => {
            setIsLoading(false);
          });
      }
    } else {
      setActiveTabsKey('2');
    }
  };
  useEffect(() => {
    if (props.isEdit) {
      getLopSinhVienModel({
        condition: {
          ma_ky_hoc: props.dataViewCaThi?.maKyHoc as string,
          ma_hoc_phan: props.dataViewCaThi?.maMonHoc as string,
        },
      });
      if (props.dataViewCaThi) {
        // setListSinhVien(props.dataViewCaThi?.listSinhVienThi as SinhVien[]);
        setListSinhVienSelectFinal(props.dataViewCaThi?.listSinhVienThi as SinhVien[]);
        setDataGiaoVien(
          props.dataViewCaThi?.listGiamThiCoiThi?.map((val) => {
            return { ma_dinh_danh: val.ma_dinh_danh, name: val.name };
          }) ?? [],
        );
        setDataGiaoVienView(
          props.dataViewCaThi?.listGiamThiCoiThi?.map((val, i) => {
            return { ma_dinh_danh: val.ma_dinh_danh, name: val.name, vaiTro: `Giám thị ${i + 1}` };
          }) ?? [],
        );
      }
    }
  }, []);
  const back = () => {
    props.handleCloseDrawer && props.handleCloseDrawer(props.kyHoc, '');
  };

  const handleChangeLop = async (val: string) => {
    console.log('valll', val);
    const arrcheck = [...listLopChecked];
    if (
      arrcheck.find((value) => {
        return value.ma_lop === val;
      })
    ) {
      console.log();
    } else {
      arrcheck.push(val);
    }
    setListLopChecked(arrcheck);

    if (!props.isEdit) {
      const arr = listLopHoc.filter((item) => {
        return val === item.ma_lop;
      });
      let listSV: SinhVien[] = [];
      arr.forEach((value) => {
        listSV = listSV.concat(value.sinh_vien_list);
      });
      console.log('list', listSV);
      setListSinhVien(listSV);
      setSelectedRowKeys([]);
    } else {
      console.log('đs=====', val);
      const arr = listLopHoc.filter((item) => {
        return val === item.ma_lop;
      });
      if (arr.length === 0) {
        setListSinhVien([]);
      } else {
        if (props.dataViewCaThi) {
          let listSVView: SinhVien[] = [];
          arr.forEach((value) => {
            listSVView = listSVView.concat(value.sinh_vien_list);
          });
          setListSinhVien(listSVView);
          setSelectedRowKeys([]);
          console.log('hihihi', listSVView);
          // setListSinhVienChecked(listSVView);
          // setSelectedRowKeys(
          //   listSVView.map((val, i) => {
          //     return i + 1;
          //   }),
          // );
        }
      }
    }
  };
  const handleSetDate = (date: any, dateString: any) => {
    setDates(date);
  };
  const [dates, setDates] = useState<RangeValue>(null);
  const disabledDate = (current: Moment) => {
    if (!dates) {
      const tooEarly = current.diff(moment(new Date()), 'day') < 0;
      return tooEarly;
    } else {
      const tooEarly = dates && dates.diff(current, 'hours') > 2;
      return tooEarly;
    }
  };
  const disabledDateStart = (current: Moment) => {
    const tooEarly = current.diff(moment(new Date()), 'minutes') < 0;
    return tooEarly;
  };
  const [loading, setLoading] = useState<boolean>(false);
  const handleChangeValue = (value: any, all: any) => {
    if (value.maMon || value.maKy) {
      if (all?.maKy && all?.maMon) {
        setLoading(true);
        getLopSinhVienModel({
          condition: {
            ma_ky_hoc: all?.maKy,
            ma_hoc_phan: all?.maMon,
          },
        }).then(() => {
          setLoading(false);
        });
      }
    }
  };

  const handleReset = (clearFilters: () => void) => {
    clearFilters();
    setSearchText('');
  };
  const getColumnSearchProps = (dataIndex: DataIndex): ColumnType<DataType> => ({
    filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
      <div style={{ padding: 8 }}>
        <Input
          ref={searchInput}
          placeholder="Tìm kiếm"
          value={selectedKeys[0]} //  || selectedKeys[0]
          onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
          onPressEnter={() => confirm()}
          style={{
            width: 188,
            marginBottom: 8,
            display: 'block',
            outlineColor: 'red',
          }}
        />
        <Space>
          <Button
            type="primary"
            onClick={() => {
              confirm();
            }}
            icon={<SearchOutlined />}
            size="small"
            style={{ width: 90, marginRight: 8 }}
          >
            Tìm
          </Button>
          <Button
            onClick={() => {
              clearFilters && handleReset(clearFilters);
              confirm();
            }}
            size="small"
            style={{ width: 90 }}
          >
            Xóa
          </Button>
        </Space>
      </div>
    ),
    filterIcon: (filtered: boolean) => (
      <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />
    ),
    onFilter: (value, record) =>
      record[dataIndex]
        .toString()
        .toLowerCase()
        .includes((value as string).toLowerCase()),
    onFilterDropdownVisibleChange: (visible) => {
      if (visible) {
        setTimeout(() => searchInput.current?.select(), 100);
      }
    },
    render: (text) => text,
  });
  // const onChange = (
  //   pagination: PaginationProps,
  //   filters: Record<string, FilterValue | null>,
  //   sorter: any,
  // ) => {
  //   const { current, pageSize } = pagination;
  //   console.log('change');
  //   Object.keys(filters).forEach((key) => {
  //     // if (!filters?.[key]?.length) {
  //     //   return;
  //     // }
  //
  //     const value = filters?.[key]?.[0];
  //     setCondition({ [key]: toRegex(value) });
  //     // return 0;
  //   });
  //   setPage(current);
  //   setLimit(pageSize);
  // };

  const columnsSvBefore = [
    {
      title: 'STT',
      dataIndex: 'key',
      align: 'center',
      width: 80,
    },
    {
      title: 'Mã sinh viên',
      dataIndex: 'ma_dinh_danh',
      align: 'center',
      ...getColumnSearchProps('ma_dinh_danh'),
    },
    {
      title: 'Tên',
      dataIndex: 'name',
      align: 'center',
      ...getColumnSearchProps('name'),
      render: (text) => <span>{text}</span>,
    },
  ];
  const {
    danhSachNguoiDungCuThe,
    setConditionNguoiDungCuThe,
    conditionNguoiDungCuThe,
    loading: loadingUser,
  } = useModel('user');
  const debouncedSearchSinhVien = _.debounce((value) => {
    setConditionNguoiDungCuThe({
      ...conditionNguoiDungCuThe,
      select: { odooInfo: 0 },
      code: toRegex(value),
    });
  }, 800);
  useEffect(() => {
    if (props.isEdit) {
      const arrKey: React.Key[] = [];
      // listSinhVien
      //   .map((item, i) => {
      //     return { ...item, key: i + 1 };
      //   })
      //   .forEach((value) => {
      //     arrKey.push(value.key);
      //   });
      // setSelectedRowKeys(arrKey);
      // setListSinhVienSelectFinal(listSinhVien);
    }
  }, [listSinhVien]);
  const onSelectChange = (newSelectedRowKeys: React.Key[], selectedRows: SinhVien[]) => {
    setSelectedRowKeys(newSelectedRowKeys);
    console.log('cc key', newSelectedRowKeys);
    setListSinhVienChecked(selectedRows);
  };
  const onSelectChange2 = (newSelectedRowKeys: React.Key[], selectedRows: SinhVien[]) => {
    setSelectedRowKeys2(newSelectedRowKeys);
    console.log('cc key2', newSelectedRowKeys);
    setListSinhVienChecked2(selectedRows);
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };
  const rowSelection2 = {
    selectedRowKeys2,
    onChange: onSelectChange2,
  };
  const titleCard: ReactNode = (
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <p>Danh sách sinh viên:</p>
      <h4 style={{ display: 'inline-block', margin: '0 0px 8px 50px', float: 'right' }}>
        Tổng số:
        <Input
          style={{ width: '90px', fontWeight: 600, fontSize: 14, marginLeft: 10 }}
          value={listSinhVien.length}
          readOnly
        />
      </h4>
    </div>
  );
  const handleChangeSelect = (val: string, val2: any) => {
    console.log('val2', val2);
    console.log('val', val);
    if (props.isEdit) {
      const dataGiaoVienObj: any[] = [];
      dataListGiaoVien.forEach((item) => {
        if (val.includes(item.ma_dinh_danh)) {
          dataGiaoVienObj.push(item);
        }
      });
      let arrObj = [];
      console.log('dataaaa', dataGiaoVienObj);
      dataGiaoVienObj.forEach((item) => {
        let obj = {
          ma_dinh_danh: item.ma_dinh_danh,
          name: item.name,
        };
        arrObj.push(obj);
      });
      let arrTrung = arrObj.filter(
        (item, index) => arrObj.findIndex((e) => e.ma_dinh_danh === item.ma_dinh_danh) === index,
      );
      setDataGiaoVien(arrTrung);
      setDataGiaoVienView(
        arrTrung.map((values, i) => {
          return { ...values, vaiTro: `Giám thị ${i + 1}` };
        }),
      );
    } else {
      const dataGiaoVienObj: any[] = [];
      dataListGiaoVien.forEach((item) => {
        if (val.includes(item.ma_dinh_danh)) {
          dataGiaoVienObj.push(item);
        }
      });
      let arrObj = [];
      dataGiaoVienObj.forEach((item) => {
        let obj = {
          ma_dinh_danh: item.ma_dinh_danh,
          name: item.name,
        };
        arrObj.push(obj);
      });
      let arrTrung = arrObj.filter(
        (item, index) => arrObj.findIndex((e) => e.ma_dinh_danh === item.ma_dinh_danh) === index,
      );
      console.log('arrrr trung', arrTrung);
      setDataGiaoVien(arrTrung);
      setDataGiaoVienView(
        arrTrung.map((values, i) => {
          return { ...values, vaiTro: `Giám thị ${i + 1}` };
        }),
      );
    }
  };
  const debouncedSearchUser = _.debounce((value) => {
    setCondGiaoVien({ ...condGiaoVien, ma_dinh_danh: value });
  }, 800);
  const handleChangeTabs = (val: string) => {
    setActiveTabsKey(val);
  };
  const handleSelectNextSinhVien = () => {
    setSelectedRowKeys([]);
    const arrFinal = [...listSinhVienSelectFinal];
    listSinhVienChecked.forEach((val, i) => {
      arrFinal.push(val);
    });
    const arrFinal2 = arrFinal.filter(
      (item, index) => arrFinal.findIndex((e) => e.ma_dinh_danh === item.ma_dinh_danh) === index,
    );

    setListSinhVienSelectFinal(arrFinal2);
    setListSinhVienChecked([]);
  };
  const handleSelectPrevSinhVien = () => {
    setSelectedRowKeys2([]);
    console.log(selectedRowKeys2);
    console.log('list checked 2 ', listSinhVienChecked2);
    const arrFinal = [...listSinhVienSelectFinal];
    listSinhVienChecked2.forEach((val2, i2) => {
      arrFinal.forEach((val, i) => {
        if (val2.ma_dinh_danh === val.ma_dinh_danh) {
          arrFinal.splice(i, 1);
        }
      });
    });
    setListSinhVienSelectFinal(arrFinal);
    setListSinhVienChecked2([]);
  };
  const handleUpVaiTro = (recordVal: any) => {
    console.log('record', recordVal);
    const obj = {
      ma_dinh_danh: recordVal?.ma_dinh_danh,
      name: recordVal?.name,
    };
    const arrGiaoVien = [...dataGiaoVien];
    arrGiaoVien.forEach((val, i) => {
      if (val?.ma_dinh_danh === recordVal?.ma_dinh_danh) {
        arrGiaoVien.splice(i, 1);
      }
    });
    arrGiaoVien.unshift(obj);
    setDataGiaoVien(arrGiaoVien);
    setDataGiaoVienView(
      arrGiaoVien.map((values, i) => {
        return { ...values, vaiTro: `Giám thị ${i + 1}` };
      }),
    );
  };
  const handleChangeType = (val: any) => {
    console.log(val);
    setValueType(val.target.value);
  };
  return (
    <div className="box">
      <Spin spinning={loadingGiamThi} tip="Đang lấy thông tin giám thị...">
        <Card
          bordered={!props.isSinhDe}
          title={props.isEdit ? 'Chỉnh sửa ca thi' : `Thêm mới ca thi`}
        >
          <Form
            onFinish={handleSubmit}
            onValuesChange={handleChangeValue}
            form={form}
            layout={'vertical'}
          >
            <Spin spinning={isLoading}>
              <Tabs activeKey={activeTabsKey} onChange={handleChangeTabs}>
                <Tabs.TabPane tab="Thông tin ca thi" key="1">
                  <Row gutter={16}>
                    <Col span={12}>
                      <Form.Item
                        // style={{ width: '100%', marginRight: '20px' }}
                        label="Mã kỳ"
                        rules={[...rules.required]}
                        initialValue={
                          props.isEdit
                            ? props.dataViewCaThi
                              ? props.dataViewCaThi.maKyHoc
                              : ''
                            : props.kyHoc
                        }
                        name={'maKy'}
                      >
                        <Select
                          disabled={props.isEdit}
                          showSearch
                          allowClear
                          style={{ width: '100%' }}
                          onChange={() => {
                            setListLopHoc([]);
                            form.resetFields(['listLopThi']);
                            setListSinhVien([]);
                          }}
                          optionFilterProp="children"
                          placeholder="Bạn có thể nhập để tìm kiếm"
                          filterOption={(input, option) =>
                            (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                          }
                          filterSort={(optionA, optionB) =>
                            (optionA!.children as unknown as string)
                              ?.toLowerCase()
                              .localeCompare(
                                (optionB!.children as unknown as string)?.toLowerCase(),
                              )
                          }
                          options={courses?.map((val) => {
                            return {
                              value: val?.ma_ky_nam_hoc,
                              label: val?.ma_ky_nam_hoc,
                            };
                          })}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        // style={{ width: '50%' }}
                        label="Mã môn"
                        rules={[...rules.required]}
                        initialValue={
                          props.isEdit
                            ? props.dataViewCaThi
                              ? props.dataViewCaThi.maMonHoc
                              : undefined
                            : undefined
                        }
                        name={'maMon'}
                      >
                        <Select
                          disabled={props.isEdit}
                          style={{ width: '100%' }}
                          showSearch
                          allowClear
                          onChange={() => {
                            setListLopHoc([]);
                            form.resetFields(['listLopThi']);
                            setListSinhVien([]);
                          }}
                          optionFilterProp="children"
                          placeholder="Bạn có thể nhập để tìm kiếm mã môn"
                          filterOption={(input, option) =>
                            (option!.children as unknown as string)
                              .toLowerCase()
                              .includes(input.toLowerCase())
                          }
                          filterSort={(optionA: any, optionB: any) =>
                            (optionA!.children as unknown as string)
                              .toLowerCase()
                              .localeCompare(
                                (optionB!.children as unknown as string)?.toLowerCase(),
                              )
                          }
                        >
                          {listMaMon.map((value, i) => {
                            return (
                              <Select.Option value={value.ma_hoc_phan_moi.toString()} key={i}>
                                {value.ma_hoc_phan_moi.toString()}
                              </Select.Option>
                            );
                          })}
                        </Select>
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        label="Tên ca thi"
                        name={'tenDe'}
                        rules={[...rules.required, ...rules.length(300), ...rules.text]}
                        initialValue={
                          props.isEdit ? (props.dataViewCaThi ? props.dataViewCaThi.tenDe : '') : ''
                        }
                      >
                        <Input placeholder="Tên ca thi" disabled={props.isEdit} />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        // style={{ marginLeft: '20px' }}
                        label="Tên phòng thi"
                        name={'phongThi'}
                        rules={[...rules.required, ...rules.length(300), ...rules.text]}
                        initialValue={
                          props.isEdit
                            ? props.dataViewCaThi
                              ? props.dataViewCaThi.phongThi
                              : ''
                            : ''
                        }
                      >
                        <Input placeholder="Tên phòng thi" disabled={props.isEdit} />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        // style={{ width: '50%', marginRight: '20px' }}
                        label="Thời gian bắt đầu thi"
                        name={'ngayGioThi'}
                        rules={[...rules.required, ...rules.sauHomNay]}
                        initialValue={
                          props.isEdit && props?.dataViewCaThi?.ngayGioThi
                            ? moment(props?.dataViewCaThi?.ngayGioThi)
                            : undefined
                        }
                      >
                        <DatePicker
                          style={{ width: '100%' }}
                          disabledDate={disabledDateStart}
                          onChange={(date, dateString) => handleSetDate(date, dateString)}
                          showTime={{ format: 'HH:mm' }}
                          format="HH:mm DD/MM/YYYY"
                        />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        // style={{ width: '50%' }}
                        label="Số phút thi"
                        name={'soPhutThi'}
                        rules={[...rules.required]}
                        initialValue={
                          props.isEdit && props?.dataViewCaThi?.ngayGioThiKetThuc
                            ? moment(props?.dataViewCaThi?.ngayGioThiKetThuc).diff(
                                moment(props?.dataViewCaThi?.ngayGioThi),
                                'minutes',
                              )
                            : undefined
                        }
                      >
                        {/*<DatePicker*/}
                        {/*  style={{width:'100%'}}*/}
                        {/*  disabledDate={disabledDate}*/}
                        {/*  showTime={{ format: 'HH:mm' }}*/}
                        {/*  format="DD/MM/YYYY HH:mm"*/}
                        {/*/>*/}
                        <InputNumber placeholder={'Nhập số phút thi'} style={{ width: '100%' }} min={5} />
                      </Form.Item>
                    </Col>
                    {/*<Col span={24}>*/}
                    {/*  <Form.Item*/}
                    {/*    label="Chọn lớp tham gia thi"*/}
                    {/*    name={'listLopThi'}*/}
                    {/*    rules={[...rules.required]}*/}
                    {/*    initialValue={*/}
                    {/*      props.isEdit && props.dataViewCaThi?.listLopThi*/}
                    {/*        ? props.dataViewCaThi?.listLopThi?.map((x) => x.maLopThi)*/}
                    {/*        : []*/}
                    {/*    }*/}
                    {/*  >*/}
                    {/*   */}
                    {/*  </Form.Item>*/}
                    {/*</Col>*/}
                    <Col span={24}>
                      <Form.Item
                        rules={[...rules.required]}
                        label="Chọn giám thị"
                        name={'listGiamThi'}
                        initialValue={
                          props.isEdit
                            ? props.dataViewCaThi?.listGiamThiCoiThi?.map((item) => {
                                return item.ma_dinh_danh;
                              })
                            : []
                        }
                      >
                        <Select
                          mode={'multiple'}
                          maxTagCount={8}
                          // disabled={edit}
                          onChange={handleChangeSelect}
                          onSearch={(value) => {
                            debouncedSearchUser(value);
                          }}
                          notFoundContent={loadingGV ? <Spin spinning={true}></Spin> : undefined}
                          filterOption={(value, option: any) => {
                            return includes(option?.label, value);
                          }}
                          showSearch
                          placeholder="Tìm kiếm theo mã định danh"
                          options={listGiaoVien?.map((item) => {
                            return {
                              value: item.ma_dinh_danh,
                              label: `${item.ma_dinh_danh} - ${item.name}`,
                            };
                          })}
                          // options={[{value:1, label:'a'},{value:2, label:'b'},{value:3, label:'c'}]}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={24}>
                      <Table
                        size={'small'}
                        dataSource={dataGiaoVienView}
                        columns={[
                          {
                            title: 'Mã định danh',
                            dataIndex: 'ma_dinh_danh',
                            align: 'center',
                            key: 'name',
                          },
                          {
                            title: 'Tên',
                            dataIndex: 'name',
                            align: 'center',
                            key: 'age',
                          },
                          {
                            title: 'Vai trò',
                            dataIndex: 'vaiTro',
                            align: 'center',
                            key: 'age',
                          },
                          {
                            title: 'Thao tác',
                            align: 'center',
                            render: (val, recordVal) => {
                              return (
                                <>
                                  <Button
                                    icon={<UpOutlined />}
                                    shape="circle"
                                    onClick={() => handleUpVaiTro(recordVal)}
                                  />
                                </>
                              );
                            },
                          },
                        ]}
                      />
                    </Col>
                  </Row>
                  <div style={{ display: 'flex', justifyContent: 'center',marginTop:'8px' }}>
                    <Button
                      type="primary"
                      icon={<RightOutlined />}
                      disabled={isLoading}
                      htmlType={'submit'}
                      // onClick={() => setActiveTabsKey('2')}
                    >
                      Tiếp theo
                    </Button>
                    <Button
                      type="default"
                      htmlType="button"
                      onClick={back}
                      style={{ marginLeft: '12px' }}
                    >
                      Hủy
                    </Button>
                  </div>
                </Tabs.TabPane>
                <Tabs.TabPane tab="Danh sách sinh viên" key="2" disabled={!props.isEdit}>
                  <Radio.Group
                    onChange={handleChangeType}
                    value={valueType}
                    style={{ marginBottom: '8px' }}
                  >
                    <Radio value={1}>Chọn theo lớp</Radio>
                    <Radio value={2}>Chọn theo mã sinh viên</Radio>
                  </Radio.Group>
                  {valueType === 1 && (
                    <div style={{ display: 'flex', marginBottom: '16px', width: '40%',alignItems:'center' }}>
                      <span style={{ flexShrink: 0, marginRight: '8px' }}> Chọn lớp:</span>
                      <Select
                        // mode="multiple"
                        loading={loading}
                        onChange={handleChangeLop}
                        allowClear
                        style={{ width: '100%', marginRight: 8 }}
                        placeholder="Chọn danh sách lớp"
                        showSearch
                        filterOption={(input, option) =>
                          (option!.children as unknown as string)
                            .toLowerCase()
                            .includes(input.toLowerCase())
                        }
                        filterSort={(optionA, optionB) =>
                          (optionA!.children as unknown as string)
                            .toLowerCase()
                            .localeCompare((optionB!.children as unknown as string).toLowerCase())
                        }
                      >
                        {listLopHoc?.map((item) => (
                          <Select.Option value={item?.ma_lop ?? ''}>
                            {item?.ten_lop_tin_chi ?? ''}
                          </Select.Option>
                        ))}
                      </Select>
                    </div>
                  )}
                  {valueType === 2 && (
                    <div style={{ display: 'flex', width: '40%', marginBottom: '16px',alignItems:'center' }}>
                      <span style={{ flexShrink: 0, marginRight: '8px' }}> Chọn mã sinh viên:</span>
                      <Select
                        style={{ width: '100%' }}
                        onSearch={(value) => {
                          debouncedSearchSinhVien(value);
                        }}
                        onChange={(val) => {
                          const user = danhSachNguoiDungCuThe.find((item) => item.code === val);
                          console.log('user', user);
                          const obj = {
                            id: Math.random() * 10000 + 1,
                            ma_dinh_danh: user?.code ?? '',
                            name: user?.name ?? '',
                          };
                          const arr = [...listSinhVien];
                          arr.unshift(obj);
                          setListSinhVien(arr);
                          // form.setFieldsValue({
                          //   ngayNamSinh: user?.dob ? moment(user?.dob) : undefined,
                          //   hoTenTacGia: user?.name ? user?.name : undefined,
                          // });
                        }}
                        showSearch
                        allowClear
                        // mode="tags"
                        placeholder="Tìm kiếm theo mã định danh"
                        notFoundContent={loadingUser ? <Spin spinning={true}></Spin> : undefined}
                        // maxTagCount={8}
                        filterOption={(value, option) => includes(option?.props.children, value)}
                      >
                        {danhSachNguoiDungCuThe.map((item) => (
                          <Select.Option key={item?.code} value={item?.code}>
                            {item?.code} - {item?.name}
                          </Select.Option>
                        ))}
                      </Select>
                    </div>
                  )}

                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div>
                      <TableListSinhVien
                        dataSinhVien={listSinhVien}
                        columns={columnsSvBefore}
                        setSelectedRowKeys={(val) => setSelectedRowKeys(val)}
                        setListSinhVienChecked={(val) => setListSinhVienChecked(val)}
                        selectRowKey={selectedRowKeys}
                        title={'Danh sách sinh viên'}
                      />
                      {/*<span style={{ float: 'left' }}>Danh sách sinh viên</span>*/}
                      {/*<h4*/}
                      {/*  style={{*/}
                      {/*    display: 'inline-block',*/}
                      {/*    margin: '0 0px 8px 50px',*/}
                      {/*    float: 'right',*/}
                      {/*  }}*/}
                      {/*>*/}
                      {/*  Tổng số:*/}
                      {/*  <Input*/}
                      {/*    style={{ width: '90px', fontWeight: 600, fontSize: 14, marginLeft: 10 }}*/}
                      {/*    value={listSinhVien.length}*/}
                      {/*    readOnly*/}
                      {/*  />*/}
                      {/*</h4>*/}
                      {/*<Table*/}
                      {/*  pagination={false}*/}
                      {/*  scroll={{ y: 400 }}*/}
                      {/*  size={'small'}*/}
                      {/*  style={{ height: '500px' }}*/}
                      {/*  rowSelection={rowSelection}*/}
                      {/*  columns={columnsSvBefore}*/}
                      {/*  dataSource={listSinhVien?.map((value, i) => {*/}
                      {/*    return { ...value, key: i + 1 };*/}
                      {/*  })}*/}
                      {/*/>*/}
                    </div>
                    <div style={{ margin: '0 16px' }}>
                      <Button
                        style={{ marginBottom: '16px' }}
                        icon={<DoubleRightOutlined />}
                        onClick={() => handleSelectNextSinhVien()}
                      ></Button>
                      <Button
                        icon={<DoubleLeftOutlined />}
                        onClick={() => handleSelectPrevSinhVien()}
                      ></Button>
                    </div>
                    <div>
                      <TableListSinhVien
                        dataSinhVien={listSinhVienSelectFinal}
                        columns={columnsSvBefore}
                        setSelectedRowKeys={(val) => setSelectedRowKeys2(val)}
                        setListSinhVienChecked={(val) => setListSinhVienChecked2(val)}
                        selectRowKey={selectedRowKeys2}
                        title={'Danh sách sinh viên đã chọn'}
                      />
                      {/*<span style={{ float: 'left' }}>Danh sách sinh viên đã chọn</span>*/}
                      {/*<h4*/}
                      {/*  style={{*/}
                      {/*    display: 'inline-block',*/}
                      {/*    margin: '0 0px 8px 50px',*/}
                      {/*    float: 'right',*/}
                      {/*  }}*/}
                      {/*>*/}
                      {/*  Tổng số:*/}
                      {/*  <Input*/}
                      {/*    style={{ width: '90px', fontWeight: 600, fontSize: 14, marginLeft: 10 }}*/}
                      {/*    value={listSinhVienSelectFinal.length}*/}
                      {/*    readOnly*/}
                      {/*  />*/}
                      {/*</h4>*/}
                      {/*<Table*/}
                      {/*  pagination={false}*/}
                      {/*  scroll={{ y: 400 }}*/}
                      {/*  size={'small'}*/}
                      {/*  style={{ height: '500px' }}*/}
                      {/*  rowSelection={rowSelection2}*/}
                      {/*  columns={columnsSvBefore}*/}
                      {/*  dataSource={listSinhVienSelectFinal?.map((value, i) => {*/}
                      {/*    return { ...value, key: i + 1 };*/}
                      {/*  })}*/}
                      {/*/>*/}
                    </div>
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                      <Button
                        type="default"
                        icon={<LeftOutlined />}
                        disabled={isLoading}
                        onClick={() => setActiveTabsKey('1')}
                        style={{ marginRight: '16px' }}
                      >
                        Quay lại
                      </Button>
                      <Button
                        type="primary"
                        icon={props.isEdit ? <EditOutlined /> : <PlusOutlined />}
                        htmlType="submit"
                        disabled={isLoading}
                        style={{ marginRight: '16px' }}
                      >
                        {isLoading ? <Spin /> : <span>{props.isEdit ? 'Lưu' : 'Thêm mới'}</span>}
                      </Button>
                      <Button
                        type="default"
                        // htmlType="button"
                        onClick={back}
                        // style={{ marginLeft: '12px' }}
                      >
                        Hủy
                      </Button>
                    </div>
                  </div>
                </Tabs.TabPane>
              </Tabs>
            </Spin>
          </Form>
        </Card>
      </Spin>
    </div>
  );
};
export default FormThemCaThi;
