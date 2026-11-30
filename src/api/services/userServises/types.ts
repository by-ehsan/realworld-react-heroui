export interface IUserProfile {
  username: string
  bio: string | null
  image: string | null
  following: boolean
}

export interface IGetUserProfileResponse {
  profile: IUserProfile
}
