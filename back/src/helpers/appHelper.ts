import { env, pid } from 'node:process';

export const appEnv = env.NODE_ENV || 'local';
export const appName = env.npm_package_name || 'MyTrackManager-service';
export const appLabel = env.LABEL || pid.toString();
export const appVersion = env.npm_package_version;
