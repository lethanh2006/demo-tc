import { useEffect, useState } from 'react';
import { useModel } from '@@/plugin-model/useModel';

interface IProps {
  currentLevel: string;
  record?: any;
  size?: 'small' | 'big' | 'large';
}
const CardMember = (props: IProps) => {
  const { danhSach, getRankingModel } = useModel('ranking');
  const [imageUrl, setImageUrl] = useState<string>();
  const [imageUrlSau, setImageUrlSau] = useState<string>();
  useEffect(() => {
    getRankingModel();
  }, []);
  useEffect(() => {
    console.log('danhSach ', danhSach);
    danhSach.forEach((val) => {
      if (val?.hangThe === props?.currentLevel) {
        setImageUrl(val.urlAnh ?? '');
        setImageUrlSau(val.urlAnhMatSau ?? '');
      }
    });
  }, [danhSach]);
  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div style={{ display: 'flex' }}>
          <div
            style={{
              position: 'relative',
              borderRadius: '20px',
              overflow: 'hidden',
              marginRight:'16px',
              maxHeight:
                props.size === 'small' ? '280px' : props.size === 'big' ? '350px' : '400px',
              maxWidth: props.size === 'small' ? '400px' : props.size === 'big' ? '500px' : 'auto',
            }}
          >
            <img src={imageUrl} style={{ width: '100%', height: '100%' }} />
            <div style={{ position: 'absolute', top:'30%', right: 0,textAlign:'center',width:'100%'  }}>
              <span
                style={{ fontWeight: 600, fontSize: '24px', color: '#FAFAFA', marginBottom: '8px',textAlign:'center' }}
              >
                {props.record.hoTen} - {props.record.tongDiemTichLuy}điểm
              </span>
            </div>
          </div>
          <div
            style={{
              position: 'relative',
              borderRadius: '20px',
              overflow: 'hidden',
              maxHeight:
                props.size === 'small' ? '280px' : props.size === 'big' ? '350px' : '400px',
              maxWidth: props.size === 'small' ? '400px' : props.size === 'big' ? '500px' : 'auto',
            }}
          >
            <img src={imageUrlSau} style={{ width: '100%', height: '100%' }} />
            <div style={{ position: 'absolute', top:'50%', right: 'calc(50% - 110px)' }}>
              <p
                style={{ fontWeight: 600, fontSize: '24px', color: '#FAFAFA', marginBottom: '8px' }}
              >
               MEMBERSHIP CARD
              </p>
              <p
                style={{ fontWeight: 600, fontSize: '16px', color: '#FAFAFA', marginBottom: '8px',textAlign:'center' }}
              >
                {props.record.maTheCung}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default CardMember;
