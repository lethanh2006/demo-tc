import baocaothongke from './baocaothongke';
import danhmuc from './danhmuc';
import bieuthue from './danhmuc/bieuthue';
import login from './login';
import quy from './quy';
import quytrinhdong from './quytrinhdong';
import thongbao from './thongbao';
import thongtinchi from './thongtinchi';
import thongtinthu from './thongtinthu';
import trangchu from './trangchu';

export default {
	...login,
	'pages.trangchu.title': 'TRAINING MANAGEMENT SUBSYSTEM',
	'pages.trangchu.subtitle': 'COMMAND AND CONTROL SOFTWARE SYSTEM',
	'pages.gioithieu.title': 'ABOUT',
	'pages.gioithieu.subtitle': 'COMMAND AND CONTROL SOFTWARE SYSTEM',
	...trangchu,
	...thongtinthu,
	...thongtinchi,
	...danhmuc,
	...quytrinhdong,
	...baocaothongke,
	...quy,
	...thongbao,
	...bieuthue,
};
