import { Route } from "react-router-dom";
import { ROUTES } from "../constantRoutes/routes.config";
import Home from "../../pages/public/Home";

function PublicRoutes() {

  return (
    <Route>
      <Route path={ROUTES.PUBLIC.HOME.path} element={<Home />}></Route>
    </Route>
  )
}

export default PublicRoutes;
