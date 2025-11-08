import {
  CreateAuthorizationCodeOptions,
  SerializedCreateAuthorizationCodeOptions,
} from '../interfaces';

export const serializeCreateAuthorizationCodeOptions = ({
  refreshToken,
  codeChallenge,
}: CreateAuthorizationCodeOptions): SerializedCreateAuthorizationCodeOptions => ({
  refresh_token: refreshToken,
  code_challenge: codeChallenge,
});
