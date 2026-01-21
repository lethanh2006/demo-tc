import danhmuc from './danhmuc';
import login from './login';
import quytrinhdong from './quytrinhdong';
import thongtinchi from './thongtinchi';
import thongtinthu from './thongtinthu';
import trangchu from './trangchu';

export default {
	...login,
	...trangchu,
	...thongtinthu,
	...thongtinchi,
	...danhmuc,
	...quytrinhdong,
};
