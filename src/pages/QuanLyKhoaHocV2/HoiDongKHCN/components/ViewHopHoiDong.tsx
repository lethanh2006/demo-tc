import { FileDoneOutlined, FormOutlined, SolutionOutlined } from '@ant-design/icons';
import { Steps } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';
import BienBanHop from './BienBanHop';
import FormCapNhatKetQuaHop from './CapNhatKetQuaHop/FormCapNhatKetQuaHop';
import DiemDanh from './DiemDanh';

const { Step } = Steps;

const ViewHopHoiDong = (props: { getData: any }) => {
  const { currentStep, setCurrentStep, setDanhSachDeTai, setDanhSachThanhVienHoiDong, record } =
    useModel('hoidongkhcn');
  const { initialState } = useModel('@@initialState');
  const isNguoiTao = record?.nguoiTao?.maDinhDanh === initialState?.currentUser?.ma_dinh_danh;
  useEffect(() => {
    return () => {
      setDanhSachDeTai([]);
      setDanhSachThanhVienHoiDong([]);
      setCurrentStep(0);
    };
  }, []);

  const arrContentComponent = [
    <div key={0}>
      <DiemDanh getData={props.getData} isNguoiTao={isNguoiTao} />
    </div>,
    <BienBanHop getData={props.getData} key={1} isNguoiTao={isNguoiTao} />,
    <FormCapNhatKetQuaHop key={2} getData={props.getData} isNguoiTao={isNguoiTao} />,
  ];
  return (
    <>
      <Steps
        size="small"
        responsive
        onChange={(current) => {
          setCurrentStep(current);
        }}
        current={currentStep}
      >
        <Step title="Điểm danh" icon={<SolutionOutlined />} />
        <Step title="Biên bản họp" icon={<FileDoneOutlined />} />
        <Step title="Cập nhật kết quả họp" icon={<FormOutlined />} />
      </Steps>
      <div style={{ marginTop: 8 }}>{arrContentComponent[currentStep]}</div>
    </>
  );
};

export default ViewHopHoiDong;
