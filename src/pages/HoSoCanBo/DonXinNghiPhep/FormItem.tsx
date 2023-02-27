import rules from '@/utils/rules';
import { DatePicker, Form, Input, Select } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';
import { useEffect } from 'react';
import './styles.less';
import { Role } from '@/utils/constants';

const FormItem = (props: { initialState: any }) => {
  const { getAllDonViModel, danhSach } = useModel('donvi');
  useEffect(() => {
    getAllDonViModel();
  }, []);

  return (
    <div className="don-xin-nghi-phep">
      <div className="title--container">
        <h2>
          <b>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</b>
        </h2>
        <h3>
          <b>Độc lập - Tự do - Hạnh phúc</b>
        </h3>
        <p>
          <i>
            Hà Nội, ngày {moment().format('DD')} tháng {moment().format('MM')} năm{' '}
            {moment().format('YYYY')}
          </i>
        </p>
      </div>
      <div className="content--container">
        <h1 className="title--text">
          <b>ĐƠN XIN NGHỈ PHÉP NĂM {`${new Date().getFullYear()}`}</b>
        </h1>
        <div>
          <div style={{ display: 'flex' }}>
            <p style={{ marginRight: '30px' }}>Kính gửi:</p> &nbsp;
            <div>
              <p>-Lãnh đạo Học viện</p>
              <p>- Phòng Tổ chức Cán bộ - Lao động</p>
            </div>
          </div>

          <Form.Item label="Họ tên người đề nghị" name="hoTen">
            <Input placeholder={props?.initialState?.currentUser?.name ?? ''} disabled={true} />
          </Form.Item>

          <Form.Item
            label="Chức vụ:"
            name="chuc_vu"
            rules={[...rules.required, ...rules.text, ...rules.length(100)]}
          >
            <Input placeholder="Nhập chức vụ" />
          </Form.Item>

          <Form.Item
            label="Loại HĐLĐ (Nếu có)"
            name="loai_hdld"
            rules={[...rules.required, ...rules.text, ...rules.length(100)]}
          >
            <Input placeholder="Nhập loại HĐLĐ" />
          </Form.Item>

          <Form.Item label="Đơn vị công tác" name="don_vi_cong_tac" rules={[...rules.required]}>
            <Select
              showSearch
              allowClear
              placeholder="Đơn vị công tác"
              optionFilterProp="children"
              filterOption={(input, option) =>
                (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
              }
              options={danhSach?.map((item: DonVi.Record) => ({
                key: item?.id,
                value: item.ten_don_vi,
                label: item.ten_don_vi,
              }))}
            />
          </Form.Item>

          <Form.Item
            label={`Đề nghị được nghỉ phép năm ${new Date().getFullYear()}`}
            name="thoi_gian"
            rules={[...rules.required]}
          >
            <DatePicker.RangePicker
              format="DD/MM/YYYY"
              style={{ width: '100%' }}
              disabledDate={(current) => current && current < moment().startOf('day')}
            />
          </Form.Item>

          <Form.Item
            label="Lý do nghỉ phép"
            name="ghi_chu"
            rules={[...rules.required, ...rules.text, ...rules.length(5000)]}
          >
            <Input.TextArea rows={3} placeholder="Lý do nghỉ phép" />
          </Form.Item>
          <p>Rất mong Lãnh đạo phòng, ban tạo điều kiện giúp đỡ.</p>
          <p>Tôi xin chân thành cảm ơn!</p>
          <div className="space-around">
            <p>
              <b>Ý kiến của trưởng đơn vị</b>
            </p>
            <p>
              <b>Người đề nghị</b>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormItem;
