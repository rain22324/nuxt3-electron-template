export const useAuth = () => {
  const isLoggedIn = useState<boolean>('isLoggedIn', () => false)
  const user = useState<{ username: string } | null>('user', () => null)

  const login = (username: string, password: string): boolean => {
    // 模拟登录验证
    if (username && password) {
      isLoggedIn.value = true
      user.value = { username }
      return true
    }
    return false
  }

  const logout = () => {
    isLoggedIn.value = false
    user.value = null
  }

  return {
    isLoggedIn,
    user,
    login,
    logout
  }
}
