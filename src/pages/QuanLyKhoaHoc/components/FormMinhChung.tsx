/* eslint-disable no-param-reassign */
/* eslint-disable no-underscore-dangle */
import Table from '@/components/Table/Table';
import type { KhaiBaoNCKH } from '@/services/KhaiBaoNCKH/typings';
import type { ELoaiCongTrinhKhoaHoc } from '@/utils/constants';
import type { IColumn } from '@/utils/interfaces';
import { checkFileSize, uploadMultiFile } from '@/utils/utils';
import { Card, Form, Spin } from 'antd';
import { useModel } from 'umi';

const FormMinhChung = (props: { type: ELoaiCongTrinhKhoaHoc; title: string }) => {
  const { record, loading, setLoading } = useModel('khaibaonckh');

  const [form] = Form.useForm();

  const columns: IColumn<KhaiBaoNCKH.MinhChung & { index: number }>[] = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: '30px',
    },
    {
      title: 'Tên minh chứng',
      align: 'center',
      dataIndex: 'url',
      width: '150px',
      render: (val, recordMinhChung: KhaiBaoNCKH.MinhChung) => (
        <a href={val} target="_blank" rel="noreferrer">
          {recordMinhChung?.tenMinhChung}
        </a>
      ),
    },
    // {
    //   title: 'Tác vụ',
    //   align: 'center',
    //   width: 30,
    //   hide: !access.giangVienVaCanBo,
    //   render: (recordMinhChung: KhaiBaoNCKH.MinhChung) => (
    //     <>
    //       <Tooltip title="Xóa">
    //         <Popconfirm
    //           onConfirm={() => {
    //             const listURLMinhChung =
    //               data?.filter((item) => item.index !== recordMinhChung?.index) ?? [];
    //             const payload: KhaiBaoNCKH.PayloadKhaiBaoNCKH = {
    //               ...record,
    //               minhChung: listURLMinhChung,
    //               khaiBaoNCKH: record?.khaiBaoNCKH?._id,
    //             } as KhaiBaoNCKH.PayloadKhaiBaoNCKH;
    //             if (record?.khaiBaoNCKH?._id)
    //               putKhaiBaoNCKHModel(record?._id ?? '', payload, props.type);
    //           }}
    //           title="Bạn có chắc chắn muốn xóa?"
    //         >
    //           <Button type="primary" size="small">
    //             <DeleteOutlined />
    //           </Button>
    //         </Popconfirm>
    //       </Tooltip>
    //     </>
    //   ),
    // },
  ];

  return (
    <>
      <div style={{ padding: '16px 35px 12px 24px', fontWeight: 'bold' }}>{props?.title ?? ''}</div>
      <Card>
        <Spin spinning={loading}>
          <Form
            labelAlign="left"
            layout="horizontal"
            labelCol={{ span: 8 }}
            onFinish={async (values: any) => {
              const checkSize = checkFileSize(values?.listURLMinhChung?.fileList ?? []);
              if (!checkSize) return;
              setLoading(true);
              const fileToUpload =
                Object.keys(values?.listURLMinhChung)?.map(
                  (key) => values?.listURLMinhChung?.[key]?.originFileObj,
                ) ?? [];
              if (fileToUpload?.length === 0) return;

              values.listURLMinhChung = await uploadMultiFile(values?.listURLMinhChung?.fileList);
              // await udpModel({
              //   id: record?._id,
              //   values: {
              //     ...record,
              //     namXuatBan: Number(record?.namXuatBan),
              //     loaiSach: record?.loaiSach?._id,
              //     capQuanLy: record?.capQuanLy?._id,
              //     tapChiThuocLoai: record?.tapChiThuocLoai?._id,
              //     listURLMinhChung: [
              //       ...record?.listURLMinhChung,
              //       ...(values?.listURLMinhChung ?? []),
              //     ],
              //   },
              // });
              form.resetFields();
            }}
            form={form}
          >
            {/* {access.giangVienVaCanBo && (
              <Row style={{ marginBottom: 8 }} gutter={[8, 0]}>
                {record && record?.minhChung?.length < 5 && (
                  <>
                    <Col span={8}>
                      <Form.Item
                        rules={[
                          ...rules.fileRequired,
                          ...rules.fileLimit(5 - record?.minhChung?.length ?? 0),
                        ]}
                        name="listURLMinhChung"
                        style={{ marginBottom: 0 }}
                      >
                        <Upload
                          otherProps={{
                            accept: '.pdf, .doc,.docx',
                            multiple: true,
                            showUploadList: { showDownloadIcon: false },
                          }}
                          // limit={5}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={8}>
                      <Button
                        htmlType="submit"
                        style={{ width: '100%', marginRight: 10 }}
                        icon={<UploadOutlined />}
                      >
                        Bổ sung
                      </Button>
                    </Col>
                  </>
                )}
                <Col span={8}>
                  <Popconfirm
                    title="Bạn có chắc chắn xóa toàn bộ minh chứng?"
                    onConfirm={() => {
                      // udpModel({
                      //   id: record?._id,
                      //   values: {
                      //     ...record,
                      //     capQuanLy: record?.capQuanLy?._id,
                      //     loaiSach: record?.loaiSach?._id,
                      //     tapChiThuocLoai: record?.tapChiThuocLoai?._id,
                      //     listURLMinhChung: [],
                      //   },
                      // });
                    }}
                  >
                    <Button
                      style={{ width: '100%', marginRight: 10 }}
                      type="primary"
                      icon={<DeleteOutlined />}
                    >
                      Xóa toàn bộ
                    </Button>
                  </Popconfirm>
                </Col>
              </Row>
            )} */}
            <Table
              otherProps={{ pagination: false }}
              data={record?.minhChung?.map((item, index) => ({ ...item, index: index + 1 })) ?? []}
              columns={columns?.filter((item) => item.hide !== true)}
            />
          </Form>
        </Spin>
      </Card>
    </>
  );
};

export default FormMinhChung;
