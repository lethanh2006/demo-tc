import { AppModules, EModuleKey } from '@/services/base/constant';

const ipRoot = APP_CONFIG_IP_ROOT; // ip dev

// Ip Chính => Mặc định dùng trong các useInitModel
const ip3 = ipRoot + 'tai-chinh-api-v2'; // ip dev
// const ip3 = 'http://localhost:3000';
// const ip3 = 'http://192.168.1.48:3002';

// Ip khác
const ipTaiChinh = ipRoot + 'ph-tc';
// const ipTaiChinh = 'http://192.168.1.48:3002';const ipTaiChinh = 'http://192.168.1.48:3002';
const ipDaoTao = ipRoot + 'qldt';
const ipCore = ipRoot + 'core';
const ipNhanSu = ipRoot + 'tcns'; // ip dev

const ipNotif = ipRoot + 'notification'; // ip dev
const ipSlink = ipRoot + 'slink'; // ip dev
// const ipSlink = 'http://192.168.1.54:3005'; // ip dev

const currentRole = EModuleKey.TC;
const oneSignalRole = EModuleKey.CONG_CAN_BO;

// DO NOT TOUCH
const keycloakClientID = AppModules[currentRole].clientId;
const keycloakAuthority = APP_CONFIG_KEYCLOAK_AUTHORITY;
const resourceServerClientId = `${APP_CONFIG_PREFIX_OF_KEYCLOAK_CLIENT_ID}auth`;
const keycloakAuthEndpoint = APP_CONFIG_KEYCLOAK_AUTHORITY + '/protocol/openid-connect/auth';
const keycloakTokenEndpoint = APP_CONFIG_KEYCLOAK_AUTHORITY + '/protocol/openid-connect/token';
const keycloakUserInfoEndpoint = APP_CONFIG_KEYCLOAK_AUTHORITY + '/protocol/openid-connect/userinfo';
const sentryDSN = APP_CONFIG_SENTRY_DSN;
const oneSignalClient = APP_CONFIG_ONE_SIGNAL_ID;

export {
	ip3,
	ipTaiChinh,
	ipDaoTao,
	ipNotif,
	ipSlink,
	currentRole,
	oneSignalRole,
	keycloakClientID,
	resourceServerClientId,
	keycloakAuthEndpoint,
	keycloakTokenEndpoint,
	keycloakUserInfoEndpoint,
	keycloakAuthority,
	ipNhanSu,
	ipCore,
	sentryDSN,
	oneSignalClient,
};
