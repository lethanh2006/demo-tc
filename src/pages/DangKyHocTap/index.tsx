import { syncDangKyHocTap } from '@/services/DangKyTinChi/dangkytinchi';
import { CloudDownloadOutlined, CloudUploadOutlined } from '@ant-design/icons';
import { Button, Card, message, Select } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const DangKyHocTap = () => {
  const {
    getAllDotDangKyTinChiModel,
    danhSachDotDangKyTinChi,
    recordDotDangKyTinChiOdoo,
    setRecordDotDangKyTinChiOdoo,
  } = useModel('dangkytinchi');

  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    getAllDotDangKyTinChiModel();
  }, []);

  const syncData = async (type: 'downsync' | 'upsync') => {
    if (recordDotDangKyTinChiOdoo?.id) {
      setLoading(true);
      await syncDangKyHocTap(recordDotDangKyTinChiOdoo?.id, type);
      message.success('Đồng bộ thành công');
      setLoading(false);
    }
  };

  return (
    <Card title="Đăng ký học tập">
      <Select
        value={recordDotDangKyTinChiOdoo?.id}
        onChange={(val) => {
          setRecordDotDangKyTinChiOdoo(danhSachDotDangKyTinChi?.find((item) => item.id === val));
        }}
        style={{ width: 200, marginRight: 8 }}
        options={danhSachDotDangKyTinChi?.map((item) => ({
          value: item.id,
          label: item.ten_dot_dang_ky_tin_chi,
        }))}
      />
      <Button
        onClick={() => {
          syncData('upsync');
        }}
        loading={loading}
        icon={<CloudUploadOutlined />}
        style={{ marginRight: 8 }}
        type="primary"
      >
        Upsync
      </Button>
      <Button
        onClick={() => {
          syncData('downsync');
        }}
        loading={loading}
        icon={<CloudDownloadOutlined />}
        type="primary"
      >
        Downsync
      </Button>
    </Card>
  );
};

export default DangKyHocTap;
