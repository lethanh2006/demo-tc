import Guide from '@/components/Guide';
import GuideItem from '@/components/Guide/GuideItem';
import Upload from '@/components/Upload/UploadMultiFile';
import type { DanhSachLoi, DataResulFileExcel } from '@/models/nhapdiem';
import rules from '@/utils/rules';
import { useModel } from '@@/plugin-model/useModel';
import { Button, Card, Form, message, Modal, Select, Spin, Table } from 'antd';
import type { ColumnsType } from 'antd/lib/table';
import { useEffect, useState } from 'react';
import './style.less';

const ImportPoint = () => {
  const [form] = Form.useForm();
  const [file, setFile] = useState<any>();
  const {
    getProfileData,
    profile,
    getListCoursesData,
    listCourses,
    dataNeedValidate,
    handlePublishFile,
    loading,
    visibleTable,
    setVisibleTable,
  } = useModel('nhapdiem');

  const { getAllHinhThucDaoTaoModel, danhSachHinhThucDaoTao, hinhThucDaoTao, setHinhThucDaoTao } =
    useModel('lophanhchinh');

  useEffect(() => {
    getAllHinhThucDaoTaoModel();
  }, []);

  const [idCourse, setIdCourse] = useState<number>(107);
  const [templateData, setTemplateData] = useState<string>('Thường');
  const [englishType, setEnglishType] = useState<string>('');
  const columns: ColumnsType<DanhSachLoi> = [
    {
      title: 'Dòng',
      dataIndex: 'dong',
      key: 'dong',
    },
    {
      title: 'Lỗi',
      dataIndex: 'loi',
      key: 'loi',
    },
  ];
  const columnsResult: ColumnsType<DataResulFileExcel> = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 70,
      align: 'center',
    },
    {
      title: 'Mã sinh viên',
      dataIndex: 'ma_sinh_vien',
    },
    {
      title: 'Tên sinh viên',
      dataIndex: 'ten_sinh_vien',
    },
    {
      title: 'Điểm chuyên cần',
      dataIndex: 'diem_attendance',
      align: 'center',
    },
    {
      title: 'Điểm trung bình kiểm tra trên lớp',
      dataIndex: 'diem_trung_binh_kiem_tra_tren_lop',
      align: 'center',
    },
    {
      title: 'Điểm bài tập',
      dataIndex: 'diem_bai_tap',
      align: 'center',
    },
    {
      title: 'Điểm cuối kì',
      dataIndex: 'diem_cuoi_ky',
      align: 'center',
    },
    {
      title: 'Điểm tổng kết',
      dataIndex: 'diem_tong_ket',
      align: 'center',
    },
    {
      title: 'Điểm tổng kết bằng chữ',
      dataIndex: 'diem_tong_ket_dang_chu',
      align: 'center',
      fixed: 'right',
    },
  ];
  const columnsEnglish: ColumnsType<DataResulFileExcel> = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 70,
      align: 'center',
    },
    {
      title: 'Mã sinh viên',
      dataIndex: 'ma_sinh_vien',
    },
    {
      title: 'Tên sinh viên',
      dataIndex: 'ten_sinh_vien',
    },
    {
      title: 'Đọc',
      dataIndex: 'diem_doc',
      align: 'center',
    },
    {
      title: 'Viết',
      dataIndex: 'diem_viet',
      align: 'center',
    },
    {
      title: 'Nghe',
      dataIndex: 'diem_nghe',
      align: 'center',
    },
    {
      title: 'Nói',
      dataIndex: 'diem_noi',
      align: 'center',
    },
    {
      title: 'Điểm tổng kết',
      dataIndex: 'diem_tong_ket',
      align: 'center',
    },
    {
      title: 'Điểm tổng kết bằng chữ',
      dataIndex: 'diem_tong_ket_dang_chu',
      align: 'center',
      fixed: 'right',
    },
  ];

  useEffect(() => {
    getProfileData();
    getAllHinhThucDaoTaoModel();
  }, []);

  useEffect(() => {
    if (hinhThucDaoTao) {
      getListCoursesData(hinhThucDaoTao);
    }
  }, [hinhThucDaoTao]);

  useEffect(() => {
    if (dataNeedValidate && dataNeedValidate.passed) {
    }
    if (dataNeedValidate && !dataNeedValidate.passed) {
    }
  }, [dataNeedValidate]);
  const handleChoseFile = (fileData: any) => {
    setFile(fileData);
  };
  const handlePublish = (values: any, fileRes: any) => {
    handlePublishFile(values.course.toString(), values.template, fileRes).then(() => {
      form.resetFields();
    });
  };
  const { Option } = Select;
  const handleChangeCourse = (value: string) => {
    setIdCourse(+value);
  };

  const handleChangeTemplate = (value: string) => {
    setEnglishType(value);
    setTemplateData(value);
  };
  const endGuiding = () => {};
  return (
    <Guide totalStep={6} endGuiding={endGuiding} show={false}>
      <Form
        scrollToFirstError
        onFinish={async (values) => {
          if (!values?.course) {
            message.warn('Vui lòng chọn kỳ học');
            return;
          }
          if (!values?.template) {
            message.warn('Vui lòng chọn mẫu');
            return;
          }
          const fileRes = values?.file?.fileList[0].originFileObj;
          handlePublish(values, fileRes);
        }}
        form={form}
      >
        <Card title={'Nhập điểm'}>
          <div style={{ marginBottom: '20px' }}>
            <div>
              <GuideItem
                stepActive={1}
                titleGuide={'Up load file tại đây(dữ liệu trong file bắt buộc đúng với mẫu có sẵn)'}
                arrow={'right'}
              >
                <div style={{ maxWidth: '300px' }}>
                  <Form.Item rules={[...rules.fileRequired]} name="file">
                    <Upload
                      otherProps={{
                        accept: '.xlsx, .xls',
                        multiple: false,
                        showUploadList: { showDownloadIcon: false },
                      }}
                      limit={1}
                      handleChoseFile={(fileData: any) => handleChoseFile(fileData)}
                    />
                  </Form.Item>
                </div>
              </GuideItem>
              <div style={{ display: 'flex', marginTop: '20px' }}>
                <GuideItem stepActive={2} titleGuide={'Chọn mẫu'} arrow={'right'}>
                  <div style={{ display: 'flex', alignItems: 'center', marginRight: '36px' }}>
                    {/*<p style={{ marginBottom: '0', marginRight: '20px' }}>Mẫu:</p>*/}
                    <Form.Item name="template">
                      <Select
                        style={{ width: 200 }}
                        onChange={handleChangeTemplate}
                        placeholder={'Mẫu'}
                        allowClear
                      >
                        <Option value="Thường">Thường</Option>
                        <Option value="Tiếng Anh A,B">Tiếng Anh A,B</Option>
                        <Option value="Tiếng Anh Course">Tiếng Anh Course</Option>
                      </Select>
                    </Form.Item>
                  </div>
                </GuideItem>
                <GuideItem stepActive={3} titleGuide={'Chọn hình thức đào tạo'} arrow={'right'}>
                  <div style={{ display: 'flex', alignItems: 'center', marginRight: '36px' }}>
                    {/*<p style={{ marginBottom: '0', marginRight: '20px' }}>Mẫu:</p>*/}
                    <Form.Item
                      // rules={[...rules.required]}
                      name="idHinhThuc"
                    >
                      <Select
                        placeholder="Hình thức đào tạo"
                        onChange={(val: number) => {
                          form.resetFields(['course']);
                          setHinhThucDaoTao(val);
                        }}
                        style={{ width: 200 }}
                      >
                        {danhSachHinhThucDaoTao?.map((item) => (
                          <Select.Option key={item.id} value={item.id}>
                            {item.ten_hinh_thuc_dao_tao}
                          </Select.Option>
                        ))}
                      </Select>
                    </Form.Item>
                  </div>
                </GuideItem>
                {listCourses && (
                  <GuideItem stepActive={4} titleGuide={'Chọn kì học'} arrow={'right'}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      {/*<p style={{ marginBottom: '0', marginRight: '20px' }}>Kì học:</p>*/}
                      <Form.Item name="course">
                        <Select
                          style={{ width: 200 }}
                          onChange={handleChangeCourse}
                          placeholder={
                            hinhThucDaoTao ? 'Chọn kỳ học' : 'Chưa chọn hình thức đào tạo'
                          }
                          allowClear
                        >
                          {listCourses.map((value, i) => {
                            return (
                              <Option value={value.id} key={i}>
                                {value.nam_hoc_id[1]} kì {value.ten_ky_nam_hoc}
                              </Option>
                            );
                          })}
                        </Select>
                      </Form.Item>
                    </div>
                  </GuideItem>
                )}
              </div>
            </div>
          </div>
          <GuideItem
            stepActive={5}
            titleGuide={
              'Bảng thống kê các lỗi khi kiểm tra file cũng là bảng hiển thị kết quả khi kiểm tra file thành công'
            }
            arrow={'top'}
          >
            <Card
              title={`Danh sách xem trước (${
                dataNeedValidate?.result?.length ?? 0
              } bản ghi đầu tiên)`}
              bordered={false}
              bodyStyle={{ padding: 0 }}
              headStyle={{ padding: 0 }}
            >
              <Table
                columns={englishType === 'Tiếng Anh A,B' ? columnsEnglish : columnsResult}
                dataSource={dataNeedValidate.result?.map((item: any, index: any) => ({
                  ...item,
                  index: index + 1,
                }))}
                scroll={{ x: 1300 }}
              />
            </Card>
          </GuideItem>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: '20px',
            }}
          >
            <GuideItem stepActive={6} titleGuide={'Nhập điểm vào hệ thống'} arrow={'right'}>
              <div style={{ marginLeft: '20px' }}>
                <Button
                  type="primary"
                  // shape="round"
                  htmlType="submit"
                  // size={'middle'}
                  disabled={loading}
                >
                  {loading ? <Spin size={'small'} /> : 'Nhập điểm'}
                </Button>
              </div>
            </GuideItem>
          </div>
        </Card>
      </Form>
      <Modal
        width="80%"
        bodyStyle={{ padding: '24px' }}
        destroyOnClose
        footer={
          <Button
            type="primary"
            onClick={() => {
              setVisibleTable(false);
            }}
          >
            OK
          </Button>
        }
        visible={visibleTable}
        onCancel={() => setVisibleTable(false)}
        title="Danh sách lỗi"
      >
        <Table
          dataSource={dataNeedValidate.danhSachLoi?.map((item: any, index: any) => ({
            ...item,
            index: index + 1,
          }))}
          columns={columns}
        />
      </Modal>
    </Guide>
  );
};
export default ImportPoint;
