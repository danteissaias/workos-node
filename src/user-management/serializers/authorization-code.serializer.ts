import {
  AuthorizationCode,
  AuthorizationCodeResponse,
} from '../interfaces/authorization-code.interface';

export const deserializeAuthorizationCode = ({
  authorization_code,
}: AuthorizationCodeResponse): AuthorizationCode => ({
  code: authorization_code,
});
