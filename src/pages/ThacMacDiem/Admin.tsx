/* eslint-disable no-underscore-dangle */
import TableBase from '@/components/Table';
import type { ThacMacDiem } from '@/services/ThacMacDiem/typings';
import type { IColumn } from '@/utils/interfaces';
import { useCheckAccess } from '@/utils/utils';
import { DownloadOutlined, EditOutlined, EyeOutlined, UploadOutlined } from '@ant-design/icons';
import {
  Button,
  Card,
  Descriptions,
  Form,
  message,
  Modal,
  Select,
  Table,
  Tooltip,
  Typography,
} from 'antd';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { useAccess, useModel } from 'umi';
import FormTraLoiThacMac from './components/FormTraLoiThacMac';
import UploadDocs from '@/components/UploadFile';
import {
  exportThacMacDiem,
  importThacMacDiem,
  templateThacMacDiem,
} from '@/services/ThacMacDiem/thacmacdiem';
import FileDownload from 'js-file-download';
import ElementDescription from '@/pages/DichVuMotCuaV2/QuanLyBieuMau/components/ElementDescription';
import ExpandText from '@/components/ExpandText';

const ThacMacDiemComponent = () => {
  const access = useAccess();
  const {
    loading,
    setVisibleForm,
    setRecord,
    page,
    limit,
    setDaTraLoi,
    adminGetPageableModel,
    daTraLoi,
    condition,
    setCondition,
    setDanhSach,
    courses,
    getCoursesData,
    getMaMonModel,
    listMaMon,
    setPage,
    setLoading,
  } = useModel('thacmacdiem');
  const { getAllHinhThucDaoTaoModel, danhSachHinhThucDaoTao } = useModel('lophanhchinh');
  const handleEdit = (record: ThacMacDiem.Record) => {
    console.log('vao');
    setRecord(record);
    setVisibleForm(true);
  };
  const { initialState } = useModel('@@initialState');
  const { currentUser } = initialState;
  const { getDanhSachMonData } = useModel('danhsachhocphan');
  const canAnswer = useCheckAccess('thac-mac-diem:answer');
  const canImport = useCheckAccess('thac-mac-diem:modify');
  const [openModalUpload, setOpenModalUpload] = useState<boolean>(false);
  const [openModalUploadResult, setOpenModalUploadResult] = useState<boolean>(false);
  const [itemSelect, setItemSelect] = useState<string>('');
  const [dataImportResult, setDataImportResult] = useState<any>();
  const [currentHinhThuc, setCurrentHinhThuc] = useState<any>(
    currentUser.hinh_thuc_dao_tao_id ? +currentUser.hinh_thuc_dao_tao_id : undefined,
  );
  // const [currentKyHoc, setCurrentKyHoc] = useState<string>(courses?.[0]?.ma_ky_nam_hoc?.toString());
  useEffect(() => {
    getCoursesData(currentHinhThuc);
    getDanhSachMonData();
    getMaMonModel(currentHinhThuc);
  }, [currentHinhThuc]);
  useEffect(() => {
    getAllHinhThucDaoTaoModel();
    return () => {
      setDanhSach([]);
      setRecord({});
    };
  }, []);
  // useEffect(() => {
  //   setCurrentKyHoc(courses?.[0]?.ma_ky_nam_hoc?.toString());
  // }, [courses]);
  // useEffect(() => {
  //   if (currentKyHoc) {
  //     setCondition({ ...condition, maKyHoc: currentKyHoc });
  //   } else {
  //     delete condition.maKyHoc;
  //     setCondition({ ...condition });
  //   }
  // }, [currentKyHoc]);
  const columns: IColumn<PhanHoi.Record>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 80,
    },
    {
      title: 'Mã định danh',
      dataIndex: 'userCode',
      align: 'center',
      search: 'search',
      width: 150,
    },
    {
      title: 'Mã kỳ học',
      dataIndex: 'maKyHoc',
      align: 'center',
      // search: 'search',
      width: 120,
    },
    {
      title: 'Mã học phần',
      dataIndex: 'maHocPhan',
      align: 'center',
      // search: 'search',
      width: 120,
    },
    {
      title: 'Tên học phần',
      dataIndex: 'tenHocPhan',
      align: 'left',
      search: 'search',
      width: 200,
    },
    {
      title: 'Người gửi',
      dataIndex: 'hoTenNguoiThacMac',
      align: 'center',
      search: 'search',
      width: 130,
    },
    {
      title: 'Người trả lời',
      dataIndex: 'hoTenNguoiDuyet',
      align: 'center',
      width: 150,
      hide: !daTraLoi,
    },
    {
      title: 'Nội dung thắc mắc',
      dataIndex: 'noiDung',
      align: 'left',
      search: 'search',
      width: 300,
      render: (val) => (
        <ExpandText
          style={{ marginBottom: 0 }}
          ellipsis={{ rows: 2, expandable: true, symbol: <span>Xem tiếp</span> }}
        >
          {val}
        </ExpandText>
      ),
    },
    {
      title: 'File đính kèm',
      dataIndex: 'urlDinhKem',
      align: 'center',
      render: (val: string[]) =>
        val?.length ? (
          <>
            {val?.map((item) => (
              <>
                <a href={item} key={item} target="_blank" rel="noreferrer">
                  File đính kèm
                </a>
                <br />
              </>
            ))}
          </>
        ) : (
          ''
        ),
      width: 200,
    },
    {
      title: 'Câu trả lời',
      dataIndex: 'noiDungDuyet',
      align: 'left',
      search: 'search',
      hide: !daTraLoi,
      width: 200,
      render: (val) => (
        <ExpandText
          style={{ marginBottom: 0 }}
          ellipsis={{ rows: 2, expandable: true, symbol: <span>Xem tiếp</span> }}
        >
          {val}
        </ExpandText>
      ),
    },
    {
      title: 'Thời gian gửi',
      dataIndex: 'createdAt',
      align: 'center',
      render: (val) => <div>{moment(val).format('HH:mm DD/MM/YYYY')}</div>,
      width: 200,
    },
    {
      title: 'Thao tác',
      align: 'center',
      fixed: 'right',
      width: 100,
      render: (record) => (
        <>
          <Tooltip title={daTraLoi ? 'Xem nội dung trả lời' : 'Trả lời'}>
            <Button
              disabled={!canAnswer}
              onClick={() => handleEdit(record)}
              type="primary"
              shape="circle"
            >
              {daTraLoi ? <EyeOutlined /> : <EditOutlined />}
            </Button>
          </Tooltip>
        </>
      ),
    },
  ];

  const onChangeTrangThai = (value: string) => {
    setPage(1);
    const isAnswer = value === 'Đã trả lời';
    setDaTraLoi(isAnswer);
  };
  const handleFinishForm = async (val: any) => {
    console.log('valll', val);
    const file = val?.file?.fileList?.[0].originFileObj;
    console.log('file', file);
    try {
      const res = await importThacMacDiem(file);
      if (res) {
        message.success('Import file thành công');
        adminGetPageableModel();
        setOpenModalUpload(false);
        setOpenModalUploadResult(true);
        setDataImportResult(res?.data?.data ?? {});
      }
    } catch (e) {
      console.log(e);
    }
  };
  const handleExportFile = async () => {
    try {
      const res = await exportThacMacDiem({
        condition: { ...condition, daDuyet: daTraLoi },
      });
      if (res) {
        FileDownload(res?.data, 'thac-mac-diem.xlsx');
      }
    } catch (e) {
      console.log(e);
    }
  };
  const handleGetTemplateFile = async () => {
    try {
      const res = await templateThacMacDiem();
      if (res) {
        FileDownload(res?.data, 'mau-thac-mac-diem.xlsx');
      }
    } catch (e) {
      console.log(e);
    }
  };
  const columnsResult = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
    },
    {
      title: 'Dòng',
      dataIndex: 'line',
      align: 'center',
    },
    {
      title: 'Tên lỗi',
      dataIndex: 'errorName',
      align: 'center',
    },
  ];
  return (
    <>
      <TableBase
        // otherProps={{ size: 'small' }}
        scroll={{ x: 1200 }}
        columns={columns}
        getData={() => adminGetPageableModel()}
        loading={loading}
        widthDrawer={900}
        dependencies={[daTraLoi, page, limit, condition]}
        modelName="thacmacdiem"
        title="Quản lý thắc mắc điểm của sinh viên"
        Form={FormTraLoiThacMac}
      >
        <div>
          {(access.admin || access.nhanVien) && (
            <Button
              // size={'small'}
              icon={<DownloadOutlined />}
              style={{ marginBottom: 8, marginRight: 8 }}
              onClick={handleExportFile}
            >
              Export
            </Button>
          )}
          {(access.admin || access.nhanVien) && (
            <Button
              disabled={!canImport}
              // size={'small'}
              icon={<UploadOutlined />}
              onClick={() => {
                setOpenModalUpload(true);
              }}
            >
              Import
            </Button>
          )}
        </div>
        {(access.admin || access.nhanVien) && (
          <>
            {/*Hình thức đào tạo:{' '}*/}
            <Select
              // size={'small'}
              value={condition?.hinhThucDaoTaoId ?? -1}
              onChange={(val: number) => {
                setPage(1);
                if (val === -1) {
                  delete condition.hinhThucDaoTaoId;
                  setCondition({ ...condition });
                  setCurrentHinhThuc(undefined);
                } else {
                  setCondition({ ...condition, hinhThucDaoTaoId: val });

                  setCurrentHinhThuc(+val);
                }
              }}
              style={{ marginBottom: 8, width: 180, marginRight: 8 }}
            >
              <Select.Option value={-1} key={-1}>
                Tất cả hình thức đào tạo
              </Select.Option>
              {danhSachHinhThucDaoTao?.map((item) => (
                <Select.Option key={item.id} value={item.id}>
                  {item.ten_hinh_thuc_dao_tao}
                </Select.Option>
              ))}
            </Select>
          </>
        )}
        {(access.admin || access.nhanVien) && (
          <>
            {/*Mã kỳ:{' '}*/}
            <Select
              // size={'small'}
              showSearch
              allowClear
              style={{ marginBottom: 8, width: 180, marginRight: 8 }}
              onChange={(val) => {
                // setCurrentKyHoc(val);
                setPage(1);
                if (val) {
                  setCondition({ ...condition, maKyHoc: val });
                } else {
                  delete condition.maKyHoc;
                  setCondition({ ...condition });
                }
              }}
              optionFilterProp="children"
              placeholder="Tất cả kỳ"
              filterOption={(input, option) =>
                (option!.children as unknown as string)
                  ?.toLowerCase()
                  .includes(input?.toLowerCase())
              }
              filterSort={(optionA, optionB) =>
                (optionA!.children as unknown as string)
                  ?.toLowerCase()
                  .localeCompare((optionB!.children as unknown as string)?.toLowerCase())
              }
              options={courses?.map((value) => ({
                value: value.ma_ky_nam_hoc?.toString(),
                label: `${value.ma_ky_nam_hoc?.toString()}`,
              }))}
            />
            {/*  {courses.map((value, i) => {*/}
            {/*    return (*/}
            {/*      <Select.Option value={value.ma_ky_nam_hoc} key={value.ma_ky_nam_hoc}>*/}
            {/*        {value.ma_ky_nam_hoc}*/}
            {/*      </Select.Option>*/}
            {/*    );*/}
            {/*  })}*/}
            {/*</Select>*/}
          </>
        )}
        {(access.admin || access.nhanVien) && (
          <>
            {/*Mã học phần:{' '}*/}
            <Select
              // size={'small'}
              showSearch
              allowClear
              style={{ marginBottom: 8, width: 200, marginRight: 8 }}
              onChange={(val) => {
                setPage(1);
                if (val) {
                  setCondition({ ...condition, maHocPhan: val });
                } else {
                  delete condition.maHocPhan;
                  setCondition({ ...condition });
                }
              }}
              placeholder="Mã môn"
              filterOption={(input, option) =>
                (option!.value as unknown as string)?.toLowerCase().includes(input?.toLowerCase())
              }
              filterSort={(optionA, optionB) =>
                (optionA!.value as unknown as string)
                  ?.toLowerCase()
                  .localeCompare((optionB!.value as unknown as string)?.toLowerCase())
              }
              options={listMaMon?.map((value) => ({
                value: value.ma_hoc_phan_moi?.toString(),
                label: `${value.ma_hoc_phan_moi?.toString()} - ${value?.ten_hoc_phan?.toString()}`,
              }))}
            />
            {/*  {listMaMon.map((value, i) => {*/}
            {/*    return (*/}
            {/*      <Select.Option*/}
            {/*        value={value.ma_hoc_phan_moi?.toString()}*/}
            {/*        key={i}*/}
            {/*      >*/}
            {/*        {value.ma_hoc_phan_moi?.toString()} - {value?.ten_hoc_phan?.toString()}*/}
            {/*      </Select.Option>*/}
            {/*    );*/}
            {/*  })}*/}
            {/*</Select>*/}
          </>
        )}
        {/*{itemSelect && (*/}
        {/*  <div*/}
        {/*    style={{*/}
        {/*      zIndex: 1000000,*/}
        {/*      position: 'absolute',*/}
        {/*      top: 80,*/}
        {/*      right: '10px',*/}
        {/*    }}*/}
        {/*  >*/}
        {/*    {itemSelect.ma_hoc_phan_moi?.toString()} - {itemSelect?.ten_hoc_phan?.toString()}*/}
        {/*  </div>*/}
        {/*)}*/}
        {/*Trạng thái:{' '}*/}
        <Select
          // size={'small'}
          placeholder="Lọc theo trạng thái"
          onChange={onChangeTrangThai}
          value={daTraLoi ? 'Đã trả lời' : 'Chưa trả lời'}
          style={{ width: 150, marginBottom: 8, marginRight: 8 }}
        >
          {['Đã trả lời', 'Chưa trả lời'].map((item) => (
            <Select.Option key={item} value={item}>
              {item}
            </Select.Option>
          ))}
        </Select>
      </TableBase>
      <Modal
        visible={openModalUpload}
        onOk={() => {
          setOpenModalUpload(false);
        }}
        onCancel={() => {
          setOpenModalUpload(false);
        }}
        footer={null}
        destroyOnClose
      >
        <Form onFinish={handleFinishForm}>
          <Form.Item name={'file'}>
            <UploadDocs maxCount={1} multiple={false} accept={'.xlsx, .xls'} />
          </Form.Item>
          <Form.Item>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <Button
                style={{ marginRight: '16px' }}
                icon={<UploadOutlined />}
                type={'primary'}
                htmlType={'submit'}
              >
                Tải tài liệu
              </Button>
              <Button
                icon={<DownloadOutlined />}
                onClick={() => {
                  handleGetTemplateFile();
                }}
              >
                Tài liệu mẫu
              </Button>
            </div>
          </Form.Item>
        </Form>
      </Modal>
      <Modal
        visible={openModalUploadResult}
        onOk={() => {
          setOpenModalUploadResult(false);
        }}
        onCancel={() => {
          setOpenModalUploadResult(false);
        }}
        footer={
          <>
            <Button
              onClick={() => {
                setOpenModalUploadResult(false);
              }}
            >
              Đóng
            </Button>
          </>
        }
        title={'Kết quả import'}
        destroyOnClose
        width={'60%'}
      >
        <>
          <Descriptions layout="vertical" bordered style={{ marginBottom: '16px' }}>
            <Descriptions.Item label="Tổng số bản ghi">
              <div style={{ textAlign: 'center', fontWeight: 600 }}>
                {' '}
                {dataImportResult?.total ?? 0}
              </div>
            </Descriptions.Item>
            <Descriptions.Item label="Số lượng bản ghi đã update">
              <div style={{ textAlign: 'center', fontWeight: 600 }}>
                {' '}
                {dataImportResult?.update ?? 0}
              </div>
            </Descriptions.Item>
            <Descriptions.Item label="Số lượng bản ghi lỗi">
              <div style={{ textAlign: 'center', fontWeight: 600 }}>
                {' '}
                {dataImportResult?.error?.length ?? 0}
              </div>
            </Descriptions.Item>
          </Descriptions>
          {dataImportResult?.error?.length > 0 && (
            <Card bordered={false} title={'Danh sách lỗi'}>
              <Table
                dataSource={dataImportResult?.error?.map((val: any, i: number) => {
                  return { ...val, index: i + 1 };
                })}
                columns={columnsResult}
              />
              ;
            </Card>
          )}
        </>
      </Modal>
    </>
  );
};

export default ThacMacDiemComponent;
