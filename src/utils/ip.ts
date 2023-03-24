// const ip3 = 'https://dhs.ptit.edu.vn/odoo-user-service'; // ip prod
// const ip = 'https://dhs.ptit.edu.vn'; // ip prod

const ip3 = 'https://ais.aisenote.com/tai-chinh-api'; // ip dev
const ipGlobal = 'https://ais2.aisenote.com/qldt-internal-api'; // ip dev

// const ip3 = 'http://localhost:3000'; // ip dev
// const ipGlobal = 'https://ais2.aisenote.com/qldt-internal-api'; // ip dev

// const keycloakLogoutEndpoint =
//   'https://slinkid.ptit.edu.vn/auth/realms/master/protocol/openid-connect/logout?redirect_uri=http%3A%2F%2Fquanlythuvien-aisoft.vercel.app%2Fuser%2Flogin';
const keycloakLogoutEndpoint =
  'https://slinkid.ptit.edu.vn/auth/realms/master/protocol/openid-connect/logout?redirect_uri=http://localhost:8000/user/login';

const ip4 = 'https://tssv3.aisenote.com/payment';
// const ip4 = 'https://apiquanlydaotao.ptit.edu.vn/payment'; // ip prod

export { ip3, ipGlobal, keycloakLogoutEndpoint, ip4 };
