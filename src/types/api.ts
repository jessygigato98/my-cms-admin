export interface LoginResponse {
  access_token: string;
  id_token: string;
  token_type: string;
  expires_in: number;
  scope: string;
}

export interface CmsUser {
  id: string;
  email: string;
  displayName?: string;
  avatarUrl?: string;
  permissions: string[];
  roles: string[];
  createdAt: string;
  updatedAt: string;
}

export interface InviteRequest {
  email: string;
}

export interface InvitationResult {
  id: string;
  email: string;
  expiresAt: string;
  status:string;
}

export interface RegisterRequest {
  invitationId: string;
  email: string;
  password: string;
  displayName?: string;
}

export interface RegistrationResult {
  id: string;
  subject: string;
  email: string;
  displayName?: string;
}

// export interface Category {
//   id: string;
//   name: string;
//   slug: string;
//   description?: string;
//   parentId?: string;
//   parent?: Category;
//   children?: Category[];
//   posts?: Post[];
//   createdAt: string;
//   updatedAt: string;
// }