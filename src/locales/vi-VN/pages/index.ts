import baocaothongke from './baocaothongke';
import danhmuc from './danhmuc';
import quanlybieuthue from './danhmuc/quanlybieuthue';
import login from './login';
import quy from './quy';
import quytrinhdong from './quytrinhdong';
import thongbao from './thongbao';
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
	...baocaothongke,
	...quy,
	...thongbao,
	...quanlybieuthue,
};
