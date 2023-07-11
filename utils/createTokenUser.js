const createTokenUser = (user) => {
  return {
    name: user.fullName, email: user.email, id: user._id
  }
}

export default createTokenUser
