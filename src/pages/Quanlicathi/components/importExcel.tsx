import {Button, Card, Col, Form, Input, InputNumber, message, Modal, Row, Select, Table} from 'antd';
import GuideItem from '@/components/Guide/GuideItem';
import Upload from '@/components/Upload/UploadMultiFile';
import rules from '@/utils/rules';
import type { ReactNode } from 'react';
import React, { useState } from 'react';
import XLSX from 'xlsx';
import Guide from '@/components/Guide';
import { useModel } from '@@/plugin-model/useModel';
import type { DataImportExcel } from '@/services/CaThi/cathi';
import type { DataImportNganHang } from '@/services/NganHangCauHoi/nganhangcauhoi';
import { importExcelNganHang, importWordNganHang } from '@/services/NganHangCauHoi/nganhangcauhoi';
import type { Term } from '@/models/danhsachhocphan';
import { CloudDownloadOutlined } from '@ant-design/icons';
import { EMucDoKhoCauHoiNganHang } from '@/pages/thionline/components/form/formThemNganHangCauHoi';
import {importExcelCaThi} from "@/services/CaThi/cathi";
interface IProps {
  type: 'caThi' | 'nganHang';
  handleGetData?: () => void;
  data?: Term;
  typeFile?: 'word' | 'excel';
  handleCheck?: (dataResultCheck:any) => void;
}
const ImportExcel = (props: IProps) => {
  const [form] = Form.useForm();
  const { courses } = useModel('danhsachhocphan');
  const { listKhoiKienThucTheoMon } = useModel('khoikienthuc');
  const { listMaMon, importExcelModal, getTemplateNganHang, getTemplateCaThiModel, isLoading } =
    useModel('quanlycathi');
  const [loading, setLoading] = useState<boolean>(false);
  const handleImportCaThi = async (data: any) => {
    setLoading(true);
    const res = await importExcelCaThi(data);
    if (res) {
      if (res?.data?.data?.importThanhCong){
        message.success('Nhập ca thi thành công')
        props.handleGetData && props.handleGetData();
      }else {
        message.warn('Nhập ca thi lỗi')
        props.handleCheck && props.handleCheck(res?.data?.data);
      }
    }
    setLoading(false);
  };
  const handleImportNganHangDeWord = async (data: any) => {
    setLoading(true);
    const res = await importWordNganHang(data);
    if (res) {
      props.handleCheck && props.handleCheck(res?.data?.data);
      if (res?.data?.data?.arrayCauKhongHopLe && res?.data?.data?.arrayCauKhongHopLe?.length>0){
        message.warn('Nhập có những câu không hợp lệ')
      }
      if (res?.data?.data?.arrayCauTrung && res?.data?.data?.arrayCauTrung?.length>0){
        message.warn('Nhập có những câu bị trùng')
      }
      message.success('Nhập ngân hàng thành công')
      props.handleGetData && props.handleGetData();
    }
    setLoading(false);
  };
  const handleImportNganHangDeExcel = async (data: any) => {
    setLoading(true);
    const res = await importExcelNganHang(data);
    if (res) {
      message.success('Nhập ngân hàng thành công')
      props.handleCheck && props.handleCheck(res?.data?.data);
      if (res?.data?.data?.arrayCauKhongHopLe && res?.data?.data?.arrayCauKhongHopLe?.length>0){
        message.warn('Nhập có những câu không hợp lệ')
      }
      if (res?.data?.data?.arrayCauTrung && res?.data?.data?.arrayCauTrung?.length>0){
        message.warn('Nhập có những câu bị trùng')
      }
      props.handleGetData && props.handleGetData();
    }
    setLoading(false);
  };
  const handleFile = async (file: any, valuesFinal: any) => {
    setLoading(true);
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        // const ab = e.target.result;
        // const wb = XLSX.read(ab, { type: 'array' });
        // const wsname = wb.SheetNames[0];
        // const ws = wb.Sheets[wsname];
        if (props.type === 'caThi') {
          const data: DataImportExcel = {
            file: valuesFinal.file,
            maMonHoc: valuesFinal.maMonHoc,
            maKyHoc: valuesFinal.maKyHoc,
            soPhutThi: valuesFinal.soPhutThi,
          };
          handleImportCaThi(data);
        } else {
          const data: DataImportNganHang = {
            file: valuesFinal.file,
            maMonHoc: valuesFinal.maMonHoc,
          };
          const dataWord: {
            file: any;
            maMonHoc: string;
            khoiKienThuc: string;
            doKho: string;
          } = {
            file: valuesFinal.file,
            maMonHoc: valuesFinal.maMonHoc,
            khoiKienThuc: valuesFinal.khoiKienThuc,
            doKho: valuesFinal.doKho,
          };
          if (props.typeFile === 'excel') {
            handleImportNganHangDeExcel(data);
            // importExcelNganHangModel(data).then(() => {
            //   setLoading(false);
            //   props.handleGetData && props.handleGetData();
            // });
          } else {
            handleImportNganHangDeWord(dataWord);
            // importWordNganHangModel(dataWord).then(() => {
            //   setLoading(false);
            //   props.handleGetData && props.handleGetData();
            // });
          }
        }

        setTimeout(() => {
          setLoading(false);
        }, 2000);

        // data.shift();
      };
      reader.readAsArrayBuffer(file);
    }
  };
  const endGuiding = () => {
    localStorage.setItem('guide', 'true');
  };
  const handleDownload = () => {
    if (props.type === 'nganHang') {
      // getTemplateNganHang();
    } else {
      getTemplateCaThiModel();
    }
  };
  const titleCard: ReactNode = (
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      {props.type === 'caThi' ? <p>Import ca thi</p> : <p>Import ngân hàng</p>}
      {props.type !== 'nganHang' ? (
        // <Button
        //   loading={isLoading}
        //   type={'primary'}
        //   onClick={() => handleDownload()}
        //   icon={<CloudDownloadOutlined />}
        // >
        //   Download form mẫu
        // </Button>
        <a
          className="ant-btn-primary ant-btn"
          href={
            'https://dhs.aisenote.com/odoo-user-service/file/639fd35e704804f8428e45b8/maucathi.xlsx'
          }
          target={'_blank'}
          rel="noreferrer"
        >
          Download form mẫu
        </a>
      ) : (
        <>
          {props.typeFile === 'word' ? (
            <a
              className="ant-btn-primary ant-btn"
              href={
                'https://dhs.aisenote.com/odoo-user-service/file/63970c55d280f9c6e44c7f13/maucauhoi.docx'
              }
              target={'_blank'}
              rel="noreferrer"
            >
              Download form mẫu
            </a>
          ) : (
            <a
              className="ant-btn-primary ant-btn"
              href={
                'https://dhs.aisenote.com/odoo-user-service/file/639307221305f5bd2ca766d9/mauimportexcel.xlsx'
              }
              target={'_blank'}
              rel="noreferrer"
            >
              Download form mẫu
            </a>
          )}
        </>
      )}
    </div>
  );

  return (
    <Guide
      totalStep={props.type === 'caThi' ? 4 : props.typeFile === 'word' ? 4 : 2}
      show={localStorage.getItem('guide') ? false : true}
      endGuiding={endGuiding}
    >
      <Card title={titleCard} bordered={false}>
        <Form
          scrollToFirstError
          labelCol={{ span: 24 }}
          onFinish={async (values) => {
            const file = values?.file?.fileList[0].originFileObj;
            const valuesFinal: any = {
              file: file,
              maMonHoc: values?.maMonHoc,
              maKyHoc: values?.maKyHoc,
              soPhutThi: values?.minute,
              khoiKienThuc: values?.khoiKienThuc,
              doKho: values?.doKho,
            };
            handleFile(file, valuesFinal);
          }}
          form={form}
        >
          <Row>
            <Col xs={24}>
              {props.type === 'caThi' && (
                <GuideItem stepActive={1} titleGuide={'Nhập mã kỳ học'}>
                  <Form.Item
                    name="maKyHoc"
                    label={'Mã kỳ học'}
                    initialValue={''}
                    rules={[...rules.required]}
                  >
                    <Select
                      style={{ width: '150px' }}
                      allowClear
                      showSearch
                      optionFilterProp="children"
                      placeholder="Bạn có thể nhập để tìm kiếm"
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
                      {courses.map((value, i) => {
                        return (
                          <Select.Option value={value.ma_ky_nam_hoc} key={i}>
                            {value.ma_ky_nam_hoc}
                          </Select.Option>
                        );
                      })}
                    </Select>
                  </Form.Item>
                </GuideItem>
              )}

              <GuideItem
                stepActive={props.type === 'nganHang' ? 1 : 2}
                titleGuide={'Nhập mã môn học'}
              >
                <Form.Item
                  name="maMonHoc"
                  label={'Mã môn học'}
                  initialValue={props.type === 'nganHang' ? props.data?.ma_hoc_phan_moi : ''}
                  rules={[...rules.required]}
                >
                  <Select
                    disabled={props.type === 'nganHang'}
                    style={{ width: '150px' }}
                    showSearch
                    allowClear
                    optionFilterProp="children"
                    placeholder="Bạn có thể nhập để tìm kiếm"
                    filterOption={(input, option) =>
                      (option!.children as unknown as string)
                        .toLowerCase()
                        .includes(input.toLowerCase())
                    }
                    filterSort={(optionA: any, optionB: any) =>
                      (optionA!.children as unknown as string)
                        .toLowerCase()
                        .localeCompare((optionB!.children as unknown as string)?.toLowerCase())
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
              </GuideItem>
              <GuideItem
                stepActive={props.type === 'caThi' ? 3 : 2}
                titleGuide={<div>Nhập file excel</div>}
              >
                <Form.Item rules={[...rules.fileRequired]} name="file" label={'File'}>
                  <Upload
                    otherProps={{
                      accept: `${props.typeFile === 'word' ? '.docx' : '.xlsx'}`,
                      multiple: true,
                      showUploadList: { showDownloadIcon: false },
                    }}
                    limit={1}
                  />
                </Form.Item>
              </GuideItem>
              {props.type === 'caThi' && (
                <GuideItem stepActive={4} titleGuide={'Nhập số phút thi'}>
                  <Form.Item
                    name="minute"
                    label={'Số phút'}
                    initialValue={''}
                    rules={[...rules.required]}
                  >
                    <InputNumber style={{width:'100%'}} min={5} placeholder="Số phút" />
                  </Form.Item>
                </GuideItem>
              )}
              {props.type === 'nganHang' && props.typeFile === 'word' && (
                <GuideItem stepActive={4} titleGuide={<div>Nhập khối kiến thức</div>}>
                  <Form.Item
                    rules={[...rules.required]}
                    name="khoiKienThuc"
                    label={'Chọn khối kiến thức'}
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
                </GuideItem>
              )}
              {props.type === 'nganHang' && props.typeFile === 'word' && (
                <GuideItem stepActive={5} titleGuide={<div>Nhập độ khó</div>}>
                  <Form.Item rules={[...rules.required]} name="doKho" label={'Chọn độ khó'}>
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
                </GuideItem>
              )}
            </Col>
          </Row>

          <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
            <Button loading={loading} type="primary" htmlType="submit">
              Import
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </Guide>
  );
};
export default ImportExcel;
