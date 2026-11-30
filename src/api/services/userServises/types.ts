export interface IUserProfile {
  username: string
  bio: string | null
  image: string | null
  following: boolean
}

export interface IGetUserProfileResponse {
  profile: IUserProfile
}

export interface IUserData {
  username: string
  email: string
  token?: string
  bio: string | null
  image: string | null
}

export interface IUserResponse {
  user: IUserData
}

export interface IUpdateUserData {
  username?: string
  email?: string
  password?: string
  bio?: string | null
  image?: string | null
}

export interface IUpdateUserRequest {
  user: IUpdateUserData
}
