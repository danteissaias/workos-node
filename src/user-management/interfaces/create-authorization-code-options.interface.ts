export interface CreateAuthorizationCodeOptions {
  refreshToken: string;
  codeChallenge: string;
}

export interface SerializedCreateAuthorizationCodeOptions {
  refresh_token: string;
  code_challenge: string;
}
