import TagUrl from '@/components/TagUrl';
import { EPhaseDeTaiKHCN } from '@/utils/constants';
import { Descriptions } from 'antd';
import { useModel } from 'umi';

const { Item } = Descriptions;

const ViewNhanXet = () => {
  const { recordNhanXet } = useModel('hoidongkhcn');
  const { record: recordDeTai } = useModel('detaikhcn');

  return (
    <div style={{ maxWidth: 400 }}>
      {recordNhanXet?._id ? (
        <Descriptions>
          {recordDeTai?.phaseDeTaiKhcn === EPhaseDeTaiKHCN.NGHIEM_THU && (
            <Item span={3} label="Biên bản nhận xét">
              <TagUrl data={recordNhanXet?.urlBienBan ? [recordNhanXet.urlBienBan] : []} />
            </Item>
          )}
          <Item span={3} label="Nhận xét">
            <div dangerouslySetInnerHTML={{ __html: recordNhanXet?.nhanXet ?? '' }} />
          </Item>
        </Descriptions>
      ) : (
        <div>Chưa có nhận xét</div>
      )}
    </div>
  );
};

export default ViewNhanXet;
