import MyNavLink from "./MyNavLink";
import { Outlet } from "react-router-dom";

const Users = () => {
  return (
    <div>
      <h2>👤 users component</h2>
      <button type="button">
        <MyNavLink name="User 1" />
      </button>
      <button type="button">
        <MyNavLink name="User 2" />
      </button>
      <button type="button">
        <MyNavLink name="User 3" />
      </button>
      <button type="button">
        <MyNavLink name="User 4" />
      </button>
      <button type="button">
        <MyNavLink name="Admin" />
      </button>
      <Outlet />
    </div>
  );
};

export default Users;
