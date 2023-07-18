import { isTokenValid } from '../utils/index.js'

const authenticateUser = async (req, res, next) => {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(200).json({ success: false, message: "No token provided" })
  }

  const token = authHeader.split(' ')[1]

  try {
    const { name, userId, } = isTokenValid({ token })
    req.user = { name, userId, }
    next()
  } catch (error) {
    return res.status(200).json({ success: false, message: "Kindly Logout and login again!" })
  }
}


export { authenticateUser }
