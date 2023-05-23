import { Link } from 'umi';
import { Result, Button } from 'antd';

const NotFoundContent = () => (
  <Result
    status="404"
    title="404"
    style={{
      background: 'none',
    }}
    subTitle="Xin lỗi, trang bạn yêu cầu không tồn tại."
    extra={
<<<<<<< HEAD
      <Button type="link" onClick={() => history.push('/')}>
        Back Home
      </Button>
=======
      <Link to="/">
        <Button type="primary">Về trang chủ</Button>
      </Link>
>>>>>>> 9071ec3b05c105b7d610b3a7ee0eb0dd638baced
    }
  />
);

export default NotFoundContent;
