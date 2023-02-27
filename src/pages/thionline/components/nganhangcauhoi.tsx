import type { Term } from '@/models/danhsachhocphan';
import type { IKhaoSatRecord, IResDanhSachCauHoi } from '@/models/nganhangcauhoi';
import ImportExcel from '@/pages/Quanlicathi/components/importExcel';
import FormThemNganHangCauHoi, {
  EMucDoKhoCauHoiNganHang,
} from '@/pages/thionline/components/form/formThemNganHangCauHoi';
import type { IColumn } from '@/utils/interfaces';
import { useModel } from '@@/plugin-model/useModel';
import {
  DeleteOutlined,
  EditOutlined,
  FileTextOutlined,
  PlusOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import {
  Breadcrumb,
  Button,
  Card,
  Divider,
  Drawer,
  Input,
  message,
  Modal,
  Popconfirm,
  Select,
  Table,
  Tabs,
  Typography,
} from 'antd';
import React, { useEffect, useState } from 'react';
import { history } from 'umi';
import { DanhSachCauHoi, reqGetNganHangCauHoi } from '@/models/nganhangcauhoi';
import TableBase from '@/components/Table';
interface IProps {
  tabUpdate: number;
  dataRecord: Term;
}
const Nganhangcauhoi = (props: IProps) => {
  const {
    showDrawerForm,
    setShowDrawerForm,
    setDanhSachCauHoi,
    deleteCauHoiModel,
    getNganHangCauHoiModel,
    setCondition,
    loading,
    condition,
    page,
    danhSach,
    limit,
    setMaMonHoc,
  } = useModel('nganhangcauhoi');
  const [loaiDeThi, setLoaiDeThi] = useState<string>('Thi');
  const [visibleImportExcel, setVisibleImportExcel] = useState<boolean>(false);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [typeFile, setTypeFile] = useState<'word' | 'excel'>('excel');
  const [dataShowResult, setDataShowResult] = useState<any>();
  const [isShowResult, setIsShowResult] = useState<boolean>(false);
  const handleRedirectMon = () => {
    // @ts-ignore
    history.push({
      pathname: '/thionline/danhsachhocphan',
      query: {
        hocPhan: history?.location?.query?.maHocPhan,
      },
    });
  };
  // useEffect(() => {
  //   if (props.dataRecord) {
  //     setCondition({ ...condition, maMonHoc: props?.dataRecord?.ma_hoc_phan_moi });
  //   }
  // }, [props.dataRecord]);
  const renderTitleCard: React.ReactNode = (
    <Breadcrumb separator=">">
      <Breadcrumb.Item
        onClick={() => history.push('/thionline/danhsachhocphan')}
        onMouseOver={(evt: any) => (evt.target.style.cursor = 'pointer')}
      >
        <a>
          <Typography.Text underline>Danh sách học phần</Typography.Text>
        </a>
      </Breadcrumb.Item>
      <Breadcrumb.Item
        onClick={() => handleRedirectMon()}
        onMouseOver={(evt) => (evt.target.style.cursor = 'pointer')}
      >
        <a>
          <Typography.Text
            underline
          >{` Môn: ${history?.location?.query?.maHocPhan} `}</Typography.Text>
        </a>
      </Breadcrumb.Item>
      <Breadcrumb.Item>Quản lý câu hỏi</Breadcrumb.Item>
    </Breadcrumb>
  );
  const [dataQuestionEdit, setDataQuestionEdit] = useState<Record<string, any>>();
  const handleEdit = (recordVal: any): void => {
    console.log('ccss', recordVal);
    // record.view = false;
    setIsEdit(true);
    setMaMonHoc(recordVal?.maMonHoc);
    setShowDrawerForm(true);
    setDataQuestionEdit(recordVal);
    const listDanhSachCauHoi = [];
    const obj: DanhSachCauHoi = recordVal.noiDung as DanhSachCauHoi;
    listDanhSachCauHoi?.push(obj);
    setDanhSachCauHoi(listDanhSachCauHoi);
  };
  const handleDel = (id: string) => {
    deleteCauHoiModel(id).then(() => {
      getNganHangCauHoiModel(props.dataRecord.ma_hoc_phan_moi as string, loaiDeThi);
    });
  };
  const renderLast = (recordVal: any) => {
    return (
      <React.Fragment>
        <Button
          // disabled={!canEdit || !checkAllow('THAO_TAC_SUA_KHAO_SAT')}
          type="primary"
          shape="circle"
          icon={<EditOutlined />}
          onClick={() => handleEdit(recordVal)}
          title="Chỉnh sửa"
        />

        <Divider type="vertical" />

        <Popconfirm
          // disabled={!checkAllow('THAO_TAC_XOA_KHAO_SAT')}
          title="Bạn có chắc muốn xóa?"
          onConfirm={() => handleDel(recordVal._id)}
        >
          <Button
            // disabled={!checkAllow('THAO_TAC_XOA_KHAO_SAT')}
            type="danger"
            shape="circle"
            icon={<DeleteOutlined />}
            title="Xóa"
          />
        </Popconfirm>
      </React.Fragment>
    );
  };
  const renderLoaiCauTraLoi = (index: number) => {
    switch (index) {
      case 0:
        return 'A'
        break
      case 1:
        return 'B'
        break
      case 2:
        return 'C'
        break
      case 3:
        return 'D'
        break
      default:
        return 'A'
    }
  }
  const columns: IColumn<IResDanhSachCauHoi>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: '80px',
      align: 'center',
    },
    {
      title: 'Khối kiến thức',
      dataIndex: 'khoiKienThuc',
      width: '200px',
      align: 'center',
    },
    {
      title: 'Loại',
      dataIndex: ['noiDung', 'loai'],
      align: 'center',
      // search: 'search',
      width: '100px',
      render: (val: any) => {
        return <>{+val === 3 ? 'Tự luận' : 'Trắc nghiệm'}</>;
      },
    },
    {
      title: 'Độ khó',
      dataIndex: 'doKho',
      align: 'center',
      // search: 'search',
      width: '100px',
      render: (text: string) => text,
    },
    {
      title: 'Câu hỏi',
      dataIndex: ['noiDung', 'cauHoi'],
      width: '290px',
      search: 'search',
      align: 'center',
      render: (val: any, record: any, index: number) => {
        if (record?.tepDinhKem?.length > 0) {
          return (
            <div>
              {/*<div>{val.cauHoi}</div>*/}
              <Typography.Paragraph
                ellipsis={{ rows: 2, expandable: true, symbol: <span>Xem tiếp</span> }}
              >
                <div dangerouslySetInnerHTML={{ __html: val }} />
              </Typography.Paragraph>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                {record?.tepDinhKem?.map((x: string, indexFile: number) => {
                  if (indexFile < 2) {
                    return (
                      // <img
                      //   key={x}
                      //   src={x}
                      //   alt=""
                      //   style={{
                      //     width: '250px',
                      //     marginBottom: '8px',
                      //     maxHeight: '300px',
                      //     padding: '10px',
                      //   }}
                      // />
                      <a
                        className="ant-btn-primary ant-btn"
                        style={{ marginRight: '8px' }}
                        href={x}
                        target={'_blank'}
                        rel="noreferrer"
                      >
                        Xem ảnh {indexFile + 1}
                      </a>
                    );
                  }
                  return <b key={x}>, ... còn tiếp</b>;
                })}
              </div>
            </div>
          );
        }
        if (val?.cauPhucTap) {
          return (
            <Typography.Paragraph
              ellipsis={{ rows: 3, expandable: false, symbol: <span>Xem tiếp</span> }}
            >
              <div dangerouslySetInnerHTML={{ __html: val }} />
            </Typography.Paragraph>
          );
        } else {
          return (
            <Typography.Paragraph
              ellipsis={{ rows: 3, expandable: false, symbol: <span>Xem tiếp</span> }}
            >
              <div dangerouslySetInnerHTML={{ __html: val }} />
            </Typography.Paragraph>
          );
        }
      },
    },
    {
      title: 'Danh sách đáp án',
      dataIndex: 'noiDung',
      width: '200px',
      align: 'center',
      render: (x, record) => (
        <div style={{ textAlign: 'left' }}>
          {x.cauTraLoi?.map((dapAn: any, index: any) => {
            if (
              record?.noiDung?.loai === 0 ||
              record?.noiDung?.loai === 1 ||
              record?.noiDung?.loai === 10
            ) {
              return (
                <div>
                  {renderLoaiCauTraLoi(index)}: {dapAn?.luaChon}
                  {/*Đáp án {index + 1}: {dapAn?.luaChon}*/}
                </div>
              );
            }
            if (
              record?.noiDung?.loai === 5 ||
              record?.noiDung?.loai === 6 ||
              record?.noiDung?.loai === 9
            ) {
              return (
                <p>
                  {index}: {dapAn?.luaChon}
                </p>
              );
            }
            return null;
          })}
        </div>
      ),
    },
    {
      title: 'Đáp án đúng',
      dataIndex: 'noiDung',
      width: '200px',
      align: 'center',
      render: (x, record) => (
        <div style={{ textAlign: 'left' }}>
          {x?.cauTraLoi?.map((dapAn: any, index: any) => {
            if ([0, 1, 10].includes(record?.noiDung?.loai) && dapAn?.isCorrect) {
              return (
                <p>
                  <b> =&gt; {dapAn?.luaChon}</b>
                </p>
              );
            }
            if (
              record?.noiDung?.loai === 5 ||
              record?.noiDung?.loai === 6 ||
              record?.noiDung?.loai === 9
            ) {
              return (
                <p>
                  <b>
                    {index}: {dapAn?.luaChon}
                  </b>
                </p>
              );
            }
            return null;
          })}
        </div>
      ),
    },
    {
      title: 'Thao tác',
      key: 'Sua/Xoa',
      width: '130px',
      fixed: 'right',
      align: 'center',
      render: renderLast,
    },
  ];
  const handleThem = () => {
    setIsEdit(false);
    setShowDrawerForm(true);
    setDanhSachCauHoi([]);
    setMaMonHoc(props.dataRecord?.ma_hoc_phan_moi);
  };
  const onClose = () => {
    setShowDrawerForm(false);
  };
  const onCloseImportExcel = () => {
    setVisibleImportExcel(false);
  };
  const handleChangeLoaiDeThi = (val: any) => {
    setLoaiDeThi(val);
  };
  const handleImportExcel = () => {
    setVisibleImportExcel(true);
  };
  const handleShowResultExcel = (data: any) => {
    setDataShowResult(data);
    // if (data?.arrayCauKhongHopLe.length > 0||data?.arrayCauTrung.length > 0){
    //   setIsShowResult(true);
    // }
    setIsShowResult(true);
  };
  const columns3 = [
    {
      title: 'STT',
      dataIndex: 'index',
      key: 'name',
    },
    {
      title: 'Khối kiến thức',
      dataIndex: 'khoiKienThuc',
      key: 'age',
    },
    {
      title: 'Độ khó',
      dataIndex: 'doKho',
      key: 'address',
    },
    {
      title: 'Câu hỏi',
      dataIndex: ['noiDung', 'cauHoi'],
      key: 'address',
    },
  ];
  const handleChangeSelect = (value: any) => {
    if ((value !== undefined || value !== null) && value !== 'ALL') {
      setCondition({ ...condition, 'noiDung.loai': +value });
    } else {
      delete condition['noiDung.loai'];
      setCondition({ ...condition });
    }
  };
  const handleChangeSelectDoKho = (value: any) => {
    if (value !== 'ALL') {
      setCondition({ ...condition, doKho: value });
    } else {
      delete condition.doKho;
      setCondition({ ...condition });
    }
  };
  return (
    <>
      {/*<Card title={renderTitleCard}>*/}
      <TableBase
        otherProps={{size:'small'}}
        modelName={'nganhangcauhoi'}
        columns={columns}
        getData={() =>
          getNganHangCauHoiModel(props.dataRecord.ma_hoc_phan_moi as string, loaiDeThi)
        }
        border={false}
        dataState={'danhSachNganHang'}
        loading={loading}
        hideCard={true}
        dependencies={[page, limit, condition]}
      >
        <Button
          style={{ marginRight: '16px' }}
          type="primary"
          size={'small'}
          // shape="round"
          icon={<PlusOutlined />}
          // disabled
          onClick={() => handleThem()}
        >
          Thêm mới
        </Button>
        <Popconfirm
          title="Bạn muốn import bằng Excel hay Word?"
          onConfirm={() => {
            setTypeFile('excel');
            handleImportExcel();
          }}
          onCancel={() => {
            setTypeFile('word');
            handleImportExcel();
          }}
          okText="Excel"
          cancelText="Word"
        >
          <Button
            size={'small'}
            style={{ marginRight: '16px' }}
            type="default"
            // shape="round"
            icon={<UploadOutlined />}
            // disabled
            // onClick={() => handleImportExcel()}
          >
            Import file
          </Button>
        </Popconfirm>
        Chọn loại câu hỏi:{' '}
        <Select
          size={'small'}
          defaultValue={'ALL'}
          style={{ width: 120, marginRight: '16px' }}
          onChange={handleChangeSelect}
          options={[
            {
              value: 'ALL',
              label: 'Tất cả',
            },
            {
              value: 0,
              label: 'Trắc nghiệm',
            },
            {
              value: 3,
              label: 'Tự luận',
            },
          ]}
        />
        Chọn độ khó:{' '}
        <Select
          size={'small'}
          defaultValue={'ALL'}
          style={{ width: 120 }}
          onChange={handleChangeSelectDoKho}
          options={[
            {
              value: 'ALL',
              label: 'Tất cả',
            },
            {
              value: EMucDoKhoCauHoiNganHang.DE,
              label: EMucDoKhoCauHoiNganHang.DE,
            },
            {
              value: EMucDoKhoCauHoiNganHang.TRUNG_BINH,
              label: EMucDoKhoCauHoiNganHang.TRUNG_BINH,
            },
            {
              value: EMucDoKhoCauHoiNganHang.KHO,
              label: EMucDoKhoCauHoiNganHang.KHO,
            },
            {
              value: EMucDoKhoCauHoiNganHang.RAT_KHO,
              label: EMucDoKhoCauHoiNganHang.RAT_KHO,
            },
          ]}
        />
      </TableBase>
      <Drawer
        width={1000}
        onClose={onClose}
        visible={showDrawerForm}
        closable={false}
        destroyOnClose
      >
        <FormThemNganHangCauHoi loaiDeThi={loaiDeThi} isEdit={isEdit} dataEdit={dataQuestionEdit} />
      </Drawer>
      <Drawer
        width={700}
        onClose={onCloseImportExcel}
        visible={visibleImportExcel}
        closable={true}
        bodyStyle={{ padding: 0 }}
        destroyOnClose
      >
        <ImportExcel
          data={props.dataRecord}
          type={'nganHang'}
          handleGetData={() => {
            setVisibleImportExcel(false);
            getNganHangCauHoiModel(props.dataRecord.ma_hoc_phan_moi as string, loaiDeThi);
          }}
          typeFile={typeFile}
          handleCheck={handleShowResultExcel}
        />
      </Drawer>
      <Modal
        width={'60%'}
        title="Kết quả import"
        open={isShowResult}
        // onOk={() => setIsShowResult(false)}
        onCancel={() => setIsShowResult(false)}
        footer={
          <Button
            type={'primary'}
            onClick={() => {
              setIsShowResult(false);
            }}
          >
            Đóng
          </Button>
        }
      >
        <Tabs defaultActiveKey="1">
          <Tabs.TabPane tab={`Kết quả thành công (${dataShowResult?.arrayCau.length})`} key="1">
            <Table
              dataSource={
                dataShowResult?.arrayCau?.map((val: any, i: number) => {
                  return { ...val, index: i + 1 };
                }) ?? []
              }
              columns={columns3}
            />
          </Tabs.TabPane>
          {/*{dataShowResult?.arrayCauKhongHopLe && dataShowResult?.arrayCauKhongHopLe.length > 0 && (*/}
          <Tabs.TabPane
            tab={`Kết quả không hợp lệ (${dataShowResult?.arrayCauKhongHopLe.length})`}
            key="2"
          >
            <Table
              dataSource={
                dataShowResult?.arrayCauKhongHopLe?.map((val: any, i: number) => {
                  return { ...val, index: i + 1 };
                }) ?? []
              }
              columns={columns3}
            />
          </Tabs.TabPane>
          {/*)}*/}
          {/*{dataShowResult?.arrayCauTrung && dataShowResult?.arrayCauTrung.length > 0 && (*/}
          <Tabs.TabPane tab={`Kết quả bị trùng (${dataShowResult?.arrayCauTrung.length})`} key="3">
            <Table
              dataSource={
                dataShowResult?.arrayCauTrung?.map((val: any, i: number) => {
                  return { ...val, index: i + 1 };
                }) ?? []
              }
              columns={columns3}
            />
          </Tabs.TabPane>
          {/*)}*/}
        </Tabs>
      </Modal>
    </>
  );
};
export default Nganhangcauhoi;
