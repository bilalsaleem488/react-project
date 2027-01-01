import { getUsersApi } from "./Api";

export const userValidate = async (username, password) => {
  const response = await getUsersApi();
  const users = response.data.find(
    (user) => user.username === username && user.password === password,
  );
  if (users) {
    localStorage.setItem("isLoggedIn", "true");
    return {
      users: users,
    };
  } else {
    return false;
  }
};
