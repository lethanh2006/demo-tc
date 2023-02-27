import Upload from '@/components/Upload/UploadMultiFile';
import type { DeTaiKHCN } from '@/services/QuanLyKhoaHocV2/DeTai/typings';
import rules from '@/utils/rules';
import { renderFileList, uploadMultiFile } from '@/utils/utils';
import { Button, Form, Popconfirm, Tooltip } from 'antd';
import { useModel } from 'umi';
import TableDeTai from './TableDeTai';

const FormCapNhatKetQuaHop = (props: { getData: any; isNguoiTao: boolean }) => {
  const [form] = Form.useForm();
  const {
    loading,
    setVisibleFormCapNhatKetQuaHop,
    danhSachDeTai,
    updateKetQuaXetDuyetModel,
    record,
    setLoading,
    ketThucHoiDongModel,
    getByIdModel,
  } = useModel('hoidongkhcn');

  const danhSachDeTaiChuaLuu = danhSachDeTai?.filter((item) => item.xetDuyetKhcnTemp);

  return (
    <Form
      scrollToFirstError
      labelCol={{ span: 24 }}
      onFinish={async (values) => {
        setLoading(true);
        let bienBanUrl: string[] = [];
        try {
          bienBanUrl = await uploadMultiFile(values?.bienBanUrl?.fileList ?? []);
        } catch (err) {
          setLoading(false);
        }
        const xetDuyet: any = danhSachDeTai?.filter((item) => item.xetDuyetKhcnTemp);
        updateKetQuaXetDuyetModel(
          record?._id ?? '',
          {
            bienBanUrl,
            xetDuyet:
              xetDuyet.length > 0
                ? xetDuyet?.map((item: DeTaiKHCN.Record) => item.xetDuyetKhcnTemp)
                : undefined,
          },
          props.getData,
        );
      }}
      form={form}
    >
      <Form.Item
        rules={[...rules.fileRequired]}
        initialValue={renderFileList(record?.bienBanUrl ?? [])}
        label="Biên bản họp hội đồng"
        name="bienBanUrl"
      >
        <Upload
          otherProps={{
            maxCount: 5,
            multiple: true,
            showUploadList: { showDownloadIcon: false },
            accept: 'application/pdf, .doc, .docx',
          }}
          limit={5}
        />
      </Form.Item>

      <div>Danh sách đề tài</div>
      <TableDeTai mode="capnhatketquahop" fieldName="DeTai" modelName="hoidongkhcn" />
      <br />
      <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
        <Tooltip
          title={
            record?.daKetThuc
              ? 'Cuộc họp đã kết thúc hoặc bạn không phải là người tạo ra cuộc họp này'
              : ''
          }
        >
          <Button
            disabled={record?.daKetThuc || !props.isNguoiTao}
            size="small"
            loading={loading}
            style={{ marginRight: 8 }}
            htmlType="submit"
            type="primary"
          >
            Lưu
          </Button>
        </Tooltip>
        {danhSachDeTaiChuaLuu.length ? (
          <Popconfirm
            title="Các thay đổi của bạn sẽ không được lưu lại, bạn có chắc chắn muốn đóng?"
            onConfirm={() => setVisibleFormCapNhatKetQuaHop(false)}
          >
            <Button size="small">Đóng</Button>
          </Popconfirm>
        ) : (
          <Button size="small" onClick={() => setVisibleFormCapNhatKetQuaHop(false)}>
            Đóng
          </Button>
        )}
        {!record?.daKetThuc && props.isNguoiTao && (
          <Popconfirm
            title="Bạn có chắc chắn kết thúc cuộc họp?"
            onConfirm={async () => {
              await ketThucHoiDongModel(record?._id ?? '', props.getData);
              getByIdModel(record?._id ?? '');
            }}
          >
            <Button type="primary" size="small" loading={loading} style={{ marginLeft: 8 }}>
              Kết thúc cuộc họp
            </Button>
          </Popconfirm>
        )}
      </Form.Item>
    </Form>
  );
};

export default FormCapNhatKetQuaHop;
