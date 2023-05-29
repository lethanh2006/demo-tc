import { exportDoiSoat } from '@/services/TaiChinh/Thu/DoiSoat';
import { type IColumn } from '@/components/Table/typing';
import { ExportOutlined } from '@ant-design/icons';
import { Button, Card } from 'antd';
import fileDownload from 'js-file-download';
import moment from 'moment';
import { useState } from 'react';
import TableStaticData from '@/components/Table/TableStaticData';

const TaiChinhNguonThu = () => {
  const [data, setData] = useState<DoiSoatThanhToan.IRecord[]>([]);
  const [loading, setLoading] = useState(false);

  const onExport = () => {
    exportDoiSoat(moment()).then((response) => {
      fileDownload(response.data, `Đối soát thanh toán ${moment().format('YYYY-MM-DD')}.xlsx`);
    });
  };

  const columns: IColumn<DoiSoatThanhToan.IRecord>[] = [
    {
      title: 'Mã',
      align: 'center',
      width: 80,
      filterType: 'string',
    },
    {
      title: 'Tên nguồn thu',
      align: 'center',
      width: 150,
      filterType: 'string',
    },
  ];

  return (
    <Card title="Đối soát thanh toán">
      <TableStaticData columns={columns} data={data} addStt hasTotal loading={loading}>
        <div style={{ display: 'inline-flex', gap: 8 }}>
          <Button icon={<ExportOutlined />} onClick={onExport} type="primary">
            Xuất dữ liệu
          </Button>
        </div>
      </TableStaticData>
    </Card>
  );
};

export default TaiChinhNguonThu;
