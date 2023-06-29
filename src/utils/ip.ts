import { AppModules, EModuleKey } from '@/services/ant-design-pro/constant';

// const ip3 = 'https://dhs.ptit.edu.vn/odoo-user-service'; // ip prod
// const ip = 'https://dhs.ptit.edu.vn'; // ip prod

const ip3 = 'https://ais.aisenote.com/tai-chinh-api'; // ip dev
const ipSinhVien = 'https://ais.aisenote.com/slink'; // ip dev
const ipCore = 'https://ais.aisenote.com/core';
const ipNhanSu = 'https://ais.aisenote.com/tcns'; // ip dev
const ipNotif = 'https://ais.aisenote.com/notification'; // ip dev
const ipGlobal = 'https://ais2.aisenote.com/qldt-internal-api'; // ip dev

const currentRole = EModuleKey.TC;

const keycloakClientID = AppModules[currentRole].clientId;
const keycloakAuthority = 'https://ais.aisenote.com/keycloak/realms/vwa';
const resourceServerClientId = 'vwa-auth';
const keycloakTokenEndpoint =
  'https://ais.aisenote.com/keycloak/realms/vwa/protocol/openid-connect/token';

export {
  ip3,
  ipSinhVien,
  ipNotif,
  ipGlobal,
  currentRole,
  keycloakClientID,
  resourceServerClientId,
  keycloakTokenEndpoint,
  keycloakAuthority,
  ipNhanSu,
  ipCore,
};
